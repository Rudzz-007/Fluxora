"""Launch a throwaway KRaft broker for integration.py. Requires KAFKA_HOME and Java."""

import os, subprocess, time, socket
from pathlib import Path


def launch(tmp, procs):
    home = Path(os.environ["KAFKA_HOME"])
    config = Path(tmp) / "kraft.properties"
    props = (home / "config/kraft/server.properties").read_text()
    replacements = {
        "node.id": "1",
        "controller.quorum.voters": "1@127.0.0.1:19093",
        "listeners": "PLAINTEXT://127.0.0.1:19092,CONTROLLER://127.0.0.1:19093",
        "advertised.listeners": "PLAINTEXT://127.0.0.1:19092",
        "log.dirs": str(Path(tmp) / "kafka-data"),
        "group.initial.rebalance.delay.ms": "0",
        "auto.create.topics.enable": "false",
        "num.partitions": "1",
        "offsets.topic.replication.factor": "1",
        "transaction.state.log.replication.factor": "1",
        "transaction.state.log.min.isr": "1",
    }
    config.write_text(
        props + "\n" + "\n".join(k + "=" + v for k, v in replacements.items()) + "\n"
    )
    env = dict(os.environ, KAFKA_HEAP_OPTS="-Xms256m -Xmx512m", LOG_DIR=tmp)
    os.environ.update(
        KAFKA_BOOTSTRAP_SERVERS="127.0.0.1:19092",
        KAFKA_TOPIC="fluxora.test.v1",
        KAFKA_GROUP="integration",
    )
    subprocess.run(
        [
            home / "bin/kafka-storage.sh",
            "format",
            "-t",
            "MkU3OEVBNTcwNTJENDM2Qk",
            "-c",
            config,
        ],
        check=True,
        env=env,
    )
    p = subprocess.Popen([home / "bin/kafka-server-start.sh", config], env=env)
    procs.append(p)
    for _ in range(120):
        if p.poll() is not None:
            raise RuntimeError("Kafka exited")
        try:
            with socket.create_connection(("127.0.0.1", 19092), timeout=1):
                return
        except OSError:
            time.sleep(0.5)
    raise TimeoutError("Kafka failed to start")
