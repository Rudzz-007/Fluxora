"""Run only on a disposable local cloud/start.py stack. Consumes demo stock."""

import asyncio, json, math, time, uuid
import httpx


def uid():
    return uuid.uuid4().hex


async def test():
    async with httpx.AsyncClient(
        base_url="http://127.0.0.1:10000",
        trust_env=False,
        limits=httpx.Limits(max_connections=230, max_keepalive_connections=110),
        timeout=25,
    ) as c:

        async def event(kind, sid, items, headers=None, **extra):
            r = await c.post(
                "/event",
                json=dict(kind=kind, sid=sid, items=items, **extra),
                headers=headers,
            )
            return r.raise_for_status().json()

        ready = asyncio.Event()
        opened = set()

        async def watch(n):
            async with c.stream("GET", "/api/v1/market/stream") as r:
                r.raise_for_status()
                async for line in r.aiter_lines():
                    if line.startswith("data: "):
                        v = json.loads(line[6:])
                        if "prices" not in v:
                            continue
                        if n not in opened:
                            initial = v["version"]
                            opened.add(n)
                            if len(opened) == 100:
                                ready.set()
                        elif v["version"] > initial:
                            return v

        viewers = [asyncio.create_task(watch(i)) for i in range(100)]
        await asyncio.wait_for(ready.wait(), 20)
        samples = []

        async def browse(n):
            sid = uid()
            for kind in ("sync", "view", "cart"):
                now = time.perf_counter()
                s = (
                    (await c.get("/api/v1/storefront", params=dict(sid=sid)))
                    .raise_for_status()
                    .json()
                    if kind == "sync"
                    else await event(kind, sid, [n % 10])
                )
                assert len(s["rank"]) == 28 and not s["error"]
                samples.append(round((time.perf_counter() - now) * 1000))
                await asyncio.sleep(0.3)

        await asyncio.gather(*(browse(n) for n in range(100)))
        delivered = await asyncio.wait_for(asyncio.gather(*viewers), 20)
        print(
            len(delivered),
            "streams updated,",
            len(samples),
            "events; p50/p95/p99 ms",
            *[
                sorted(samples)[math.ceil(len(samples) * q) - 1]
                for q in [0.5, 0.95, 0.99]
            ]
        )
        creds = dict(username="check_" + uid()[:15], password=uid())

        async def session(path):
            return {
                "Authorization": "Bearer "
                + (await c.post("/api/v1/account/" + path, json=creds))
                .raise_for_status()
                .json()["token"]
            }

        a, b = await session("register"), await session("login")
        member = "/api/v1/account"

        async def add(i):
            return (
                (
                    await c.post(
                        member + "/change", headers=a, json=dict(action="add", bag=[i])
                    )
                )
                .raise_for_status()
                .json()
            )

        async def snapshot():
            return await event("sync", uid(), [])

        before = await snapshot()
        item = 15
        data = await add(item)
        order = dict(
            kind="purchase",
            sid=uid(),
            items=[item],
            total=before["prices"][item],
            revision=data["revision"],
            order_key=uid(),
        )
        confirm = await asyncio.gather(
            *(event(**order, headers=h) for h in [a, b, a, b])
        )
        assert (
            all(not r["error"] for r in confirm)
            and sum(r["replayed"] for r in confirm) == 3
        )
        assert (await snapshot())["stock"][item] == before["stock"][item] - 1
        assert not (await c.get(member, headers=b)).json()["bag"]
        await add(item)
        assert (await event(**(order | dict(order_key=uid())), headers=b))["error"]
        assert (await c.get(member, headers=a)).json()["bag"] == [item]
        print("Two sessions, one durable order, three safe replays, stale bag rejected")
        sku = 22
        initial = await snapshot()

        async def race():
            return await event(
                "purchase",
                uid(),
                [sku] * initial["stock"][sku],
                total=initial["stock"][sku] * initial["prices"][sku],
                order_key=uid(),
            )

        results = await asyncio.gather(*(race() for _ in range(20)))
        assert (
            sum(not x["error"] for x in results) == 1
            and (await snapshot())["stock"][sku] == 0
        )
        print("20 simultaneous attempts on last stock, 1 winner")
        assert (
            await c.post("/event", json=dict(sid=uid(), kind="purchase", items=[1]))
        ).status_code == 422
        probe = uid()
        for n in range(362):
            r = await c.post(
                "/api/v1/events", json=dict(session_id=probe, event_type="hover", sku=1)
            )
            if r.status_code == 429:
                break
        assert r.status_code == 429 and (await snapshot())["prices"]
        print("Session throttled independently")


if __name__ == "__main__":
    asyncio.run(test())
