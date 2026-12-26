"""Local-only load harness. Run on the disposable Phase 1 stack with aiohttp."""

import asyncio, math, time, uuid
from collections import Counter
import aiohttp


async def main():
    n = 100
    opened = set()
    updates = Counter()
    samples = []
    ready = asyncio.Event()
    async with aiohttp.ClientSession(
        "http://127.0.0.1:10000",
        connector=aiohttp.TCPConnector(limit=210),
        timeout=aiohttp.ClientTimeout(total=100),
    ) as c:

        async def watch(i):
            async with c.get("/api/v1/market/stream") as r:
                r.raise_for_status()
                async for line in r.content:
                    if line.startswith(b"data: "):
                        assert b'"prices"' in line
                        opened.add(i)
                        updates[i] += 1
                        if len(opened) == n:
                            ready.set()

        async def shop(i):
            sid = uuid.uuid4().hex
            await asyncio.sleep(i * 0.05)
            for step in range(5):
                start = time.monotonic()
                async with c.post(
                    "/event", json=dict(sid=sid, kind="view", items=[(i + step) % 28])
                ) as r:
                    r.raise_for_status()
                    assert len((await r.json())["rank"]) == 28
                duration = time.monotonic() - start
                samples.append(round(duration * 1000))
                if step < 4:
                    await asyncio.sleep(max(0, 5 - duration))

        listeners = [asyncio.create_task(watch(i)) for i in range(n)]
        try:
            await asyncio.wait_for(ready.wait(), 30)
            await asyncio.gather(*(shop(i) for i in range(n)))
            print(
                "Paced events",
                len(samples),
                "p50/p95/p99/max ms",
                *[
                    sorted(samples)[math.ceil(len(samples) * p) - 1]
                    for p in [0.5, 0.95, 0.99, 1]
                ]
            )
            print(
                "Concurrent streams", len(opened), "min updates", min(updates.values())
            )
            assert all(not t.done() for t in listeners) and min(updates.values()) > 1
            async with c.get("/api/v1/health") as r:
                print("Pending journal writes", (await r.json())["pendingWrites"])
        finally:
            for t in listeners:
                t.cancel()
            await asyncio.gather(*listeners, return_exceptions=True)


if __name__ == "__main__":
    asyncio.run(main())
