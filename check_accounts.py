"""Disposable account integration checks. Requires pgserver, httpx and fakeredis."""

import os, tempfile, pgserver, fakeredis, secrets
from concurrent.futures import ThreadPoolExecutor
from fastapi.testclient import TestClient

import subprocess
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    bin_dir = Path(pgserver.__file__).parent / "pginstall/bin"
    pgdir = Path(tmp) / "pg"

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
        import accounts, api

        accounts.initialize()
        accounts.limits = fakeredis.FakeRedis()
        c = TestClient(api.app)
        base = "/api/v1/account"
        analytics = "/api/v1/analytics/overview"
        creds = dict(username="buyer", password=secrets.token_urlsafe(25))

        def auth(r):
            r.raise_for_status()
            return {"Authorization": "Bearer " + r.json()["token"]}

        a = auth(c.post(base + "/register", json=creds))
        assert c.post(base + "/register", json=creds).status_code == 409
        assert (
            c.post(
                base + "/login", json=creds | dict(password="wrongpassword123")
            ).status_code
            == 401
        )
        b = auth(c.post(base + "/login", json=creds))
        d = auth(c.post(base + "/register", json=creds | dict(username="other")))
        assert c.get(analytics).status_code == 401
        assert c.get(analytics, headers=a).status_code == 403
        assert (
            c.post(base + "/change", json=dict(action="add", bag=[0])).status_code
            == 401
        )

        def edit(n):
            return c.post(
                base + "/change",
                headers=[a, b][n % 2],
                json=dict(action="add", bag=[n]),
            ).raise_for_status()

        with ThreadPoolExecutor(4) as executor:
            list(executor.map(edit, range(10)))
        c.post(
            base + "/change", headers=a, json=dict(action="save", likes=[7])
        ).raise_for_status()
        state = c.get(base, headers=b).json()
        assert sorted(state["bag"]) == list(range(10)) and state["likes"] == [7]
        assert not c.get(base, headers=d).json()["bag"]
        with accounts.pool.connection() as db:
            db.execute("UPDATE flux_accounts SET is_admin=true WHERE username='buyer'")
        assert c.get(base, headers=b).json()["admin"]
        with accounts.pool.connection() as db:
            db.execute("UPDATE flux_accounts SET is_admin=false WHERE username='buyer'")
        assert c.get(analytics, headers=b).status_code == 403
        for body in [
            dict(action="unsave", likes=[7]),
            dict(action="remove", bag=[0]),
            dict(action="merge", likes=[1], bag=[10]),
            dict(action="checkout", bag=[1, 2]),
        ]:
            c.post(base + "/change", headers=a, json=body).raise_for_status()
        state = c.get(base, headers=b).json()
        assert state["likes"] == [1] and sorted(state["bag"]) == list(range(3, 11))
        assert (
            c.post(
                base + "/change", headers=b, json=dict(action="save", likes=[28])
            ).status_code
            == 422
        )
        assert (
            c.post(
                base + "/change", headers=b, json=dict(action="save", is_admin=True)
            ).status_code
            == 422
        )
        c.post(base + "/logout", headers=a, json={}).raise_for_status()
        assert c.get(base, headers=a).status_code == 401
        assert c.get(base, headers=b).status_code == 200
        assert (
            c.post(
                base + "/close", headers=d, json=creds | dict(username="other")
            ).status_code
            == 200
        )
        assert c.get(base, headers=d).status_code == 401

        print("Account checks passed")
    finally:
        if "accounts" in globals():
            accounts.pool.close()
        for proc in procs:
            proc.terminate()
            proc.wait()
