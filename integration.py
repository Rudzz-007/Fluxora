"""Run in a disposable local environment with redis-server, pgserver and locust."""

import time, os, pgserver, psycopg, tempfile, subprocess, sys, shutil
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    bin_dir = Path(pgserver.__file__).parent / "pginstall/bin"
    pgdir = Path(tmp) / "pg"
    import secrets

    secret = secrets.token_hex(20)
    pw = Path(tmp) / "pw"
    pw.write_text(secret)
    subprocess.run(
        [
            bin_dir / "initdb",
            "-D",
            pgdir,
            "-U",
            "tester",
            "--auth=scram-sha-256",
            "--pwfile",
            pw,
        ],
        check=True,
    )
    uri = f"postgresql://tester:{secret}@127.0.0.1:55439/postgres"
    os.environ.update(DATABASE_URL=uri, REDIS_URL="redis://127.0.0.1:6397")
    procs = []

    def start(*args):
        procs.append(subprocess.Popen(args))

    try:
        start(
            bin_dir / "postgres",
            "-D",
            pgdir,
            "-k",
            "",
            "-h",
            "127.0.0.1",
            "-p",
            "55439",
        )
        start(
            shutil.which("redis-server")
            or str(Path.home() / ".local/bin/redis-server"),
            "--port",
            "6397",
            "--dir",
            tmp,
        )
        import test_broker

        test_broker.launch(tmp, procs)
        subprocess.run([sys.executable, "broker.py"], check=True)
        subprocess.run([sys.executable, "broker.py"], check=True)
        start(sys.executable, "engine.py")
        start(sys.executable, "journal.py")
        start(
            sys.executable,
            "-m",
            "uvicorn",
            "api:app",
            "--port",
            "8288",
            "--no-access-log",
        )
        import redis

        live = redis.Redis.from_url(os.environ["REDIS_URL"], decode_responses=True)
        for _ in range(100):
            if live.exists("kafka:heartbeat"):
                break
            time.sleep(0.4)
        assert live.exists("kafka:heartbeat"), "Worker did not join Kafka"
        subprocess.run([sys.executable, "test_api.py"], check=True)
        import httpx

        c = httpx.Client(trust_env=False, base_url="http://127.0.0.1:8288/api/v1/")
        assert (
            c.post(
                "events", json=dict(session_id="usr", sku=26, event_type="view")
            ).status_code
            == 202
        )
        assert (
            c.post(
                "users/onboarding", json=dict(user_id="usr", interests=["Gaming"])
            ).status_code
            == 200
        )
        assert (
            len(c.get("recommendations/personalized?session_id=usr").json()["products"])
            == 28
        )
        assert c.get("analytics/overview").status_code == 401
        login = c.post(
            "account/register", json=dict(username="tester", password=secret)
        ).json()
        c.headers["Authorization"] = "Bearer " + login["token"]
        assert c.get("analytics/overview").status_code == 403
        with psycopg.connect(uri) as conn:
            conn.execute(
                "UPDATE flux_accounts SET is_admin=true WHERE id=%s", (login["id"],)
            )
        overview = c.get("analytics/overview").json()
        print(overview)
        assert overview["kafkaLag"] == 0 and overview["appliedOffset"] >= 100
        assert c.get("health").json()["kafka"]
        # Force full redelivery using a second fresh group against the same Redis.
        worker = procs[3]
        worker.terminate()
        worker.wait()
        before = live.hget("market", "stock"), live.hgetall("metrics")
        live.delete("kafka:heartbeat")
        os.environ["KAFKA_GROUP"] = "replay"
        start(sys.executable, "engine.py")
        for _ in range(100):
            if live.exists("kafka:heartbeat"):
                break
            time.sleep(0.4)
        assert live.exists("kafka:heartbeat")
        assert c.get("recommendations/personalized?session_id=usr").status_code == 200
        assert before == (live.hget("market", "stock"), live.hgetall("metrics"))
        print("Kafka replay passed: stock and metrics unchanged")
        time.sleep(0.6)
        with psycopg.connect(uri) as db:
            for table in [
                "products",
                "demo_orders",
                "pricing_history",
                "onboarding_preferences",
                "experiment_results",
                "fairness_logs",
            ]:
                count = db.execute("SELECT count(*) FROM " + table).fetchone()[0]
                print(table, count)
                assert count > 0
        subprocess.run(
            [
                sys.executable,
                "-m",
                "locust",
                "--host=http://127.0.0.1:8288",
                "--headless",
                "-u",
                "12",
                "-r",
                "6",
                "-t",
                "15s",
            ],
            check=True,
        )
    finally:
        for p in reversed(procs):
            p.terminate()
            p.wait()
