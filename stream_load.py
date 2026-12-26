"""Bounded read-only test for an authorized Fluxora deployment. No shopping events."""

import asyncio, time, json, sys, secrets, math
from collections import Counter
import httpx


async def main(origin, duration):
    assert 1 <= duration <= 1800 and origin.startswith("https://")
    active = set()
    issues = Counter()
    samples = []
    stop = asyncio.Event()
    heartbeats = Counter()
    async with httpx.AsyncClient(
        base_url=origin, timeout=40, limits=httpx.Limits(max_connections=105)
    ) as c:
        # Wake before timing, and do not start if any dependency is unhealthy.
        health = (await c.get("/api/v1/health", timeout=160)).raise_for_status().json()
        assert (
            health["kafka"]
            and health["postgres"]
            and health["redis"]
            and health["apiWorkers"] == 2
        )
        print("warm", time.strftime("%FT%TZ", time.gmtime()))

        async def watch(i):
            for attempt in range(3):
                try:
                    async with c.stream(
                        "GET",
                        "/api/v1/market/stream",
                        headers={"Accept": "text/event-stream"},
                    ) as r:
                        if r.status_code != 200:
                            issues[str(r.status_code)] += 1
                            stop.set()
                            return
                        async for line in r.aiter_lines():
                            if line.startswith("data: "):
                                if len(json.loads(line[6:])["stock"]) != 28:
                                    raise ValueError()
                                active.add(i)
                            if line.startswith(":") or line.startswith("data: "):
                                heartbeats[i] += 1
                        issues["closed"] += 1
                except (httpx.HTTPError, ValueError, KeyError) as e:
                    issues[type(e).__name__] += 1
                finally:
                    active.discard(i)
                if stop.is_set() or sum(issues.values()) >= 10:
                    stop.set()
                    return
                await asyncio.sleep(5 + attempt * 5)
            stop.set()

        tasks = []
        try:
            for goal in [10, 25, 50, 75, 100]:
                for i in range(len(tasks), goal):
                    if stop.is_set():
                        break
                    tasks.append(asyncio.create_task(watch(i)))
                    await asyncio.sleep(0.25)
                for _ in range(100):
                    if len(active) == goal or stop.is_set():
                        break
                    await asyncio.sleep(0.25)
                print("ramp", goal, "connected", len(active), "issues", dict(issues))
                if len(active) != goal:
                    raise RuntimeError("Stopping early at connection limit")
            start = time.monotonic()
            low = len(active)
            last = start
            print("started", time.strftime("%FT%TZ", time.gmtime()))
            while not stop.is_set() and time.monotonic() - start < duration:
                t = time.monotonic()
                try:
                    response = await c.get(
                        "/api/v1/market", params={"probe": secrets.token_hex(6)}
                    )
                    response.raise_for_status()
                    assert len(response.json()["prices"]) == 28
                    samples.append(round(1000 * (time.monotonic() - t)))
                except httpx.HTTPError as e:
                    issues[type(e).__name__] += 1
                    if (
                        isinstance(e, httpx.HTTPStatusError)
                        or sum(issues.values()) >= 10
                    ):
                        break
                low = min(low, len(active))
                if t - last >= 60:
                    print(
                        round(t - start),
                        "seconds",
                        len(active),
                        "streams",
                        len(samples),
                        "reads",
                        dict(issues),
                    )
                    last = t
                await asyncio.sleep(
                    max(
                        0,
                        min(
                            5 - (time.monotonic() - t),
                            start + duration - time.monotonic(),
                        ),
                    )
                )
            print(
                json.dumps(
                    dict(
                        seconds=round(time.monotonic() - start, 1),
                        streams=len(active),
                        low=low,
                        issues=issues,
                        reads=len(samples),
                        min_messages=min(heartbeats.values()),
                        ms=(
                            [
                                sorted(samples)[math.ceil(q * len(samples)) - 1]
                                for q in [0.5, 0.95, 0.99, 1]
                            ]
                            if samples
                            else []
                        ),
                    )
                )
            )
        finally:
            stop.set()
            for task in tasks:
                task.cancel()
            await asyncio.gather(*tasks, return_exceptions=True)


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], int(sys.argv[2])))
