"""One instance for a public demo. Internal services bind only to loopback."""

import asyncio, os, secrets, subprocess, sys, tempfile, shutil, time, socket, signal
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
os.environ["REDIS_URL"] = "redis://127.0.0.1:6381"
os.environ["KAFKA_BOOTSTRAP_SERVERS"] = "127.0.0.1:9092"
os.environ["FLUXORA_CLOUD"] = "1"
import broker, redis

children = []
services = {}


def supervise(role, *cmd):
    proc = subprocess.Popen(cmd, env=dict(os.environ, FLUXORA_ROLE=role))
    services[role] = (proc, cmd, time.monotonic(), 0)
    children.append(proc)


def recover():
    # Restart only a failed consumer, journal, API or proxy. Bound crash loops.
    for role, (proc, cmd, since, retries) in list(services.items()):
        if proc.poll() is None:
            continue
        if time.monotonic() - since > 60:
            retries = 0
        if retries >= 4:
            raise RuntimeError(role + " repeatedly exited")
        print("Restarting", role, flush=True)
        children.remove(proc)
        supervise(role, *cmd)
        services[role] = (*services[role][:3], retries + 1)


def run(*cmd):
    p = subprocess.Popen(cmd)
    children.append(p)
    return p


def check():
    for p in children:
        if p.poll() is not None:
            raise RuntimeError(f"{p.args[0]} stopped with status {p.returncode}")


def waitport(port):
    for _ in range(300):
        check()
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=1):
                return
        except OSError:
            time.sleep(0.4)
    raise TimeoutError(port)


def stop(*args):
    raise SystemExit


signal.signal(signal.SIGTERM, stop)
java = [
    "java",
    "-Xms48m",
    "-Xmx112m",
    "-XX:ActiveProcessorCount=2",
    "-XX:+UseSerialGC",
    "-XX:TieredStopAtLevel=1",
    "-XX:MaxDirectMemorySize=32m",
    "-Xss512k",
    "-cp",
    os.environ["KAFKA_HOME"] + "/libs/*",
]


def main(tmp):
    conf = tmp + "/server.properties"
    Path(conf).write_text(
        Path("cloud/server.properties")
        .read_text()
        .replace("/tmp/fluxora-kraft", tmp + "/kafka")
    )
    run(
        "redis-server",
        "--port",
        "6381",
        "--bind",
        "127.0.0.1",
        "--save",
        "",
        "--maxmemory",
        "28mb",
        "--maxmemory-policy",
        "noeviction",
        "--dir",
        tmp,
    )
    subprocess.run(
        java
        + [
            "kafka.tools.StorageTool",
            "format",
            "--ignore-formatted",
            "-t",
            "MkU3OEVBNTcwNTJENDM2Qk",
            "-c",
            conf,
        ],
        check=True,
    )
    run(*java, "kafka.Kafka", conf)
    if not os.getenv("DATABASE_URL"):
        os.environ["LOCAL_PG"] = "1"
        secret = secrets.token_hex(24)
        pgdir = tmp + "/pg"
        pw = Path(tmp) / "pw"
        pw.write_text(secret)
        subprocess.run(
            [
                "initdb",
                "-D",
                pgdir,
                "-U",
                "fluxora",
                "--auth=scram-sha-256",
                "--pwfile",
                pw,
            ],
            check=True,
        )
        pw.unlink()
        run(
            "postgres",
            "-D",
            pgdir,
            "-k",
            "",
            "-h",
            "127.0.0.1",
            "-p",
            "55439",
            "-B",
            "1024",
            "-N",
            "12",
        )
        waitport(55439)
        os.environ["DATABASE_URL"] = (
            f"postgresql://fluxora:{secret}@127.0.0.1:55439/postgres"
        )
    waitport(6381)
    supervise("journal", sys.executable, "journal.py")
    waitport(9092)
    asyncio.run(broker.initialize())
    db = redis.Redis.from_url(os.environ["REDIS_URL"])
    for _ in range(150):
        check()
        if db.exists("sql:ready"):
            break
        time.sleep(0.5)
    else:
        raise RuntimeError("SQL journal failed to initialize")
    supervise("engine", sys.executable, "engine.py")
    os.environ.setdefault("SQL_POOL_SIZE", "3")
    for port in ("8101", "8102"):
        supervise(
            "api-" + port,
            sys.executable,
            "-m",
            "uvicorn",
            "api:app",
            "--host",
            "127.0.0.1",
            "--port",
            port,
            "--no-access-log",
            "--timeout-graceful-shutdown",
            "3",
            "--limit-concurrency",
            "256",
        )
    waitport(8101)
    waitport(8102)
    public_port = int(os.getenv("PORT", "10000"))
    nginx = Path(tmp) / "nginx.conf"
    nginx.write_text(
        Path("cloud/nginx.conf")
        .read_text()
        .replace("listen 10000;", f"listen {public_port};")
    )
    supervise("gateway", "nginx", "-e", "stderr", "-c", str(nginx))
    while True:
        time.sleep(1)
        recover()
        check()


with tempfile.TemporaryDirectory() as tmp:
    try:
        main(tmp)
    finally:
        for p in reversed(children):
            if p.poll() is None:
                p.terminate()
        for p in reversed(children):
            try:
                p.wait(timeout=4)
            except subprocess.TimeoutExpired:
                p.kill()
