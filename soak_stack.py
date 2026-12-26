"""Owns an isolated temporary stack. Use Python 3.12 and cloud runtime binaries."""

import asyncio, os, secrets, tempfile, time, subprocess, sys, socket
from pathlib import Path
import httpx, redis
from aiokafka import AIOKafkaConsumer, TopicPartition
from soak import run


async def verify_drain():
    """Compare the broker high-water mark with the worker checkpoint on this stack only."""
    client = AIOKafkaConsumer(
        bootstrap_servers="127.0.0.1:9092", enable_auto_commit=False
    )
    topic = os.getenv("KAFKA_TOPIC", "fluxora.events.v1")
    partition = TopicPartition(topic, 0)
    await client.start()
    try:
        with redis.Redis(host="127.0.0.1", port=6381) as db:
            for _ in range(20):
                offset = int(db.get(f"kafka:{topic}:0:applied") or -1)
                end = (await client.end_offsets([partition]))[partition]
                if offset + 1 == end and db.xlen("ledger") == 0:
                    print(
                        "Broker and database journal drained at offset",
                        offset,
                        flush=True,
                    )
                    return
                await asyncio.sleep(0.5)
            raise AssertionError("Outstanding records after shoppers stopped")
    finally:
        await client.stop()


def main(seconds):
    assert seconds >= 25
    if os.environ.get("DATABASE_URL"):
        raise SystemExit("Run in an isolated environment without DATABASE_URL")
    for port in (55439, 9092, 9093, 6381, 6390, 8101, 8102, 10000):
        with socket.socket() as check:
            check.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            check.bind(("127.0.0.1", port))
    with tempfile.TemporaryDirectory() as tmp:
        password = secrets.token_hex(20)
        pw = Path(tmp) / "pw"
        pw.write_text(password)
        pg = Path(tmp) / "pg"
        subprocess.run(
            [
                "initdb",
                "-D",
                pg,
                "-U",
                "tester",
                "--auth=scram-sha-256",
                "--pwfile",
                pw,
            ],
            check=True,
            stdout=sys.stderr,
        )
        pw.unlink()
        dsn = f"postgresql://tester:{password}@127.0.0.1:55439/postgres"
        procs = []

        def start(cmd, **env):
            procs.append(
                subprocess.Popen(cmd, env=dict(os.environ, **env), stdout=sys.stderr)
            )

        try:
            start(["postgres", "-D", pg, "-k", "", "-h", "127.0.0.1", "-p", "55439"])
            start(
                [
                    "redis-server",
                    "--bind",
                    "127.0.0.1",
                    "--port",
                    "6390",
                    "--save",
                    "",
                    "--dir",
                    tmp,
                ]
            )
            start(
                [sys.executable, "cloud/start.py"],
                DATABASE_URL=dsn,
                SESSION_CACHE_URL="redis://127.0.0.1:6390",
                PORT="10000",
            )
            with httpx.Client(trust_env=False) as client:
                for _ in range(120):
                    assert all(p.poll() is None for p in procs)
                    try:
                        r = client.get("http://127.0.0.1:10000/api/v1/health")
                        if (
                            r.status_code == 200
                            and r.json().get("apiWorkers") == 2
                            and r.json().get("sessionCache") == "online"
                        ):
                            break
                    except httpx.HTTPError:
                        pass
                    time.sleep(1)
                else:
                    raise TimeoutError("Startup")
            asyncio.run(run(dsn, seconds))
            asyncio.run(verify_drain())
        finally:
            for p in reversed(procs):
                p.terminate()
                try:
                    p.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    p.kill()
                    p.wait()


if __name__ == "__main__":
    main(int(sys.argv[1]) if len(sys.argv) > 1 else 1800)
