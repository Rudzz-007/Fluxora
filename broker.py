"""One ordered topic for shared stock. Commit only after the Redis transaction."""

import os, time, json, uuid, asyncio
from aiokafka import AIOKafkaConsumer, AIOKafkaProducer, TopicPartition
from aiokafka.admin import AIOKafkaAdminClient, NewTopic
from aiokafka.errors import TopicAlreadyExistsError

servers = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "127.0.0.1:9092")
topic = os.getenv("KAFKA_TOPIC", "fluxora.events.v1")
group = os.getenv("KAFKA_GROUP", "fluxora-engine-v1")
partition = TopicPartition(topic, 0)
checkpoint = f"kafka:{topic}:0:applied"


async def initialize():
    admin = AIOKafkaAdminClient(bootstrap_servers=servers)
    await admin.start()
    try:
        try:
            await admin.create_topics([NewTopic(topic, 1, 1)])
        except TopicAlreadyExistsError:
            pass
        info = (await admin.describe_topics([topic]))[0]
        if len(info["partitions"]) != 1:
            raise RuntimeError(
                "Fluxora needs one ordered partition for shared inventory"
            )
        print("Kafka topic ready:", topic, flush=True)
    finally:
        await admin.close()


def producer():
    return AIOKafkaProducer(
        bootstrap_servers=servers,
        enable_idempotence=True,
        acks="all",
        request_timeout_ms=5000,
    )


async def publish(client, event, owner=None, respond=True):
    uid = uuid.uuid4().hex
    value = json.dumps(
        {
            "id": uid,
            "event": dict(event.model_dump(), account_id=owner, respond=respond),
        }
    ).encode()
    if len(value) > 256000:
        raise ValueError("Oversized event")
    await asyncio.wait_for(
        client.send_and_wait(topic, value, key=event.sid.encode(), partition=0),
        timeout=8,
    )
    return uid


async def consume(db, process, idle):
    consumer = AIOKafkaConsumer(
        topic,
        bootstrap_servers=servers,
        group_id=group,
        enable_auto_commit=False,
        auto_offset_reset="earliest",
        max_poll_records=32,
    )
    await consumer.start()
    try:
        while True:
            batches = await consumer.getmany(timeout_ms=1000)
            for tp, records in batches.items():
                if tp != partition:
                    raise RuntimeError("Unexpected partition")
                applied = int(db.get(checkpoint) or -1)
                for rec in records:
                    if rec.offset <= applied:
                        continue
                    payload = json.loads(rec.value)
                    # A single writer updates stock, prices, the SQL outbox and the
                    # applied offset atomically. A replay skips completed records.
                    process(
                        payload["event"],
                        payload["id"],
                        rec.offset,
                        rec.timestamp,
                        max(0, (consumer.highwater(tp) or 0) - rec.offset - 1),
                    )
                if records:
                    await consumer.commit({tp: records[-1].offset + 1})
            if partition in consumer.assignment():
                idle()
                db.set("kafka:heartbeat", int(time.time()), ex=15)
    finally:
        await consumer.stop()


if __name__ == "__main__":
    asyncio.run(initialize())
