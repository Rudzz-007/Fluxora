"""Timed local workload. Only runnable on the loopback test stack created by soak_stack.py."""

import asyncio, json, math, os, random, secrets, time, uuid
from collections import Counter, defaultdict
import aiohttp, psycopg

clock = time.monotonic


def uid():
    return uuid.uuid4().hex


def stats(values):
    v = sorted(values)
    return (
        dict(
            count=len(v),
            **{
                name: v[math.ceil(len(v) * q) - 1]
                for name, q in [("p50", 0.5), ("p95", 0.95), ("p99", 0.99), ("max", 1)]
            }
        )
        if v
        else {}
    )


async def run(dsn, seconds):
    failures = Counter()
    latency = defaultdict(list)
    confirmed = {}
    updates = Counter()
    active = set()
    ready = asyncio.Event()
    retries = Counter()
    base = "/api/v1/account"
    users = []
    async with aiohttp.ClientSession(
        "http://127.0.0.1:10000",
        connector=aiohttp.TCPConnector(limit=235),
        timeout=aiohttp.ClientTimeout(total=20),
    ) as client:

        async def request(path, kind, payload=None, headers=None):
            t = clock()
            try:
                async with client.request(
                    "POST" if payload is not None else "GET",
                    path,
                    json=payload,
                    headers=headers,
                ) as r:
                    r.raise_for_status()
                    return await r.json()
            except (aiohttp.ClientError, TimeoutError, ValueError) as e:
                failures[
                    (kind + ":" + str(getattr(e, "status", type(e).__name__)))
                ] += 1
                return {}
            finally:
                latency[kind].append(round(1000 * (clock() - t), 1))

        async def watch(i):
            try:
                async with client.get(
                    "/api/v1/market/stream",
                    timeout=aiohttp.ClientTimeout(total=None, sock_read=40),
                ) as r:
                    r.raise_for_status()
                    async for line in r.content:
                        if line.startswith(b"data: "):
                            state = json.loads(line[6:])
                            assert (
                                len(state["prices"]) == 28 and min(state["stock"]) >= 0
                            )
                            active.add(i)
                            updates[i] += 1
                            if len(active) == 100:
                                ready.set()
                failures["stream_closed"] += 1
            except Exception as e:
                failures["stream:" + type(e).__name__] += 1
            finally:
                active.discard(i)

        for i in range(100):
            profile = await request(
                base + "/register",
                "register",
                dict(username="test_" + uid()[:16], password=secrets.token_urlsafe(20)),
            )
            users.append(
                (uid(), {"Authorization": "Bearer " + profile["token"]}, profile["id"])
            )
        assert not failures
        print("100 accounts ready", stats(latency["register"]), flush=True)

        async def checkout(i, step):
            sid, h, owner = users[i]
            sku = i % 20
            cart = await request(
                base + "/change", "add", dict(action="add", bag=[sku]), h
            )
            if not cart:
                return
            assert cart["bag"] == [sku]
            await request("/event", "cart", dict(sid=sid, kind="cart", items=[sku]))
            order_key = uid()
            for _ in range(4):
                data = await request("/get-price", "price")
                if not data:
                    continue
                body = dict(
                    sid=sid,
                    kind="purchase",
                    items=[sku],
                    total=data[sku],
                    revision=cart["revision"],
                    order_key=order_key,
                )
                result = await request("/event", "checkout", body, h)
                if not result:
                    continue
                if result["error"]:
                    retries["requotes"] += 1
                    continue
                confirmed["member:" + owner + ":" + order_key] = ([sku], body["total"])
                replay = await request("/event", "replay", body, h)
                if not replay.get("replayed") or replay.get("error"):
                    failures["replay"] += 1
                else:
                    retries["deduplicated"] += 1
                state = await request(base, "cart_check", headers=h)
                if state.get("bag") != []:
                    failures["bag"] += 1
                return
            failures["unconfirmed"] += 1

        async def browse(i, start, span):
            sid, h, _ = users[i]
            rng = random.Random(i)
            step = 0
            while step * 5 + i * 0.05 < span:
                await asyncio.sleep(max(0, start + step * 5 + i * 0.05 - clock()))
                if step in (3, 123, 243):
                    await checkout(i, step)
                else:
                    kind = rng.choice(["view", "hover", "view", "search"])
                    state = await request(
                        "/event",
                        kind,
                        dict(sid=sid, kind=kind, items=[rng.randrange(28)]),
                    )
                    if state and (
                        state["error"]
                        or len(state["rank"]) != 28
                        or min(state["stock"]) < 0
                    ):
                        failures["event"] += 1
                if step % 5 == 0:
                    await request(base, "profile", headers=h)
                if step % 24 == 1:
                    change = await request(
                        base + "/change",
                        "wishlist",
                        dict(
                            action="save" if step % 48 == 1 else "unsave",
                            likes=[i % 28],
                        ),
                        h,
                    )
                    if change and ((i % 28 in change["likes"]) != (step % 48 == 1)):
                        failures["wishlist"] += 1
                step += 1

        async def monitor(start, span):
            while clock() < start + span:
                await asyncio.sleep(min(60, max(0, start + span - clock())))
                health = await request("/api/v1/health", "health")
                if (
                    len(active) != 100
                    or not all(
                        health.get(k)
                        for k in ("kafka", "redis", "postgres", "journalOnline")
                    )
                    or health.get("apiWorkers") != 2
                ):
                    failures["health"] += 1
                print(
                    json.dumps(
                        dict(
                            elapsed=round(clock() - start),
                            streams=len(active),
                            requests=sum(map(len, latency.values())),
                            view=stats(latency["view"]),
                            failures=failures,
                            orders=len(confirmed),
                            pending=health.get("pendingWrites"),
                        )
                    ),
                    flush=True,
                )

        # Ramp up with read-only snapshots before opening streaming connections.
        for n in [10, 25, 50, 75, 100]:
            await asyncio.gather(
                *(
                    request("/api/v1/storefront?sid=" + sid, "ramp")
                    for sid, _, _ in users[:n]
                )
            )
            print("ramp", n, "cumulative errors", dict(failures), flush=True)
        streams = [asyncio.create_task(watch(i)) for i in range(100)]
        try:
            await asyncio.wait_for(ready.wait(), 45)
            start = clock()
            print(
                "begin timed run",
                seconds,
                time.strftime("%FT%TZ", time.gmtime()),
                flush=True,
            )
            await asyncio.gather(
                monitor(start, seconds),
                *(browse(i, start, seconds) for i in range(100))
            )
            wall = round(clock() - start, 1)
            assert len(active) == 100 and min(updates.values()) > 1
        finally:
            for t in streams:
                t.cancel()
            await asyncio.gather(*streams, return_exceptions=True)
        for _ in range(60):
            health = await request("/api/v1/health", "drain")
            if health.get("pendingWrites") == 0:
                break
            await asyncio.sleep(1)
        with psycopg.connect(dsn) as db:
            actual = {
                key: (items, total)
                for key, items, total in db.execute(
                    "SELECT event_id,items,total FROM demo_orders"
                )
            }
            levels = dict(db.execute("SELECT sku,remaining FROM flux_stock"))
            sold = Counter(i for items, _ in actual.values() for i in items)
            audit = db.execute(
                "SELECT count(*),sum(revenue) FROM experiment_results WHERE kind='purchase'"
            ).fetchone()
            assert (
                levels == {i: 20 - sold[i] for i in range(28)}
                and min(levels.values()) >= 0
            )
            assert actual == confirmed and audit == (
                len(actual),
                sum(total for _, total in actual.values()),
            )
        timed = [
            v
            for k, vv in latency.items()
            if k not in ("register", "ramp", "drain")
            for v in vv
        ]
        report = dict(
            seconds=wall,
            streams=100,
            min_updates=min(updates.values()),
            orders=len(actual),
            verified_inventory=True,
            retries=retries,
            failures=failures,
            all_timed_ms=stats(timed),
            by_route_ms={k: stats(v) for k, v in latency.items()},
            pending=health.get("pendingWrites"),
        )
        print(json.dumps(report), flush=True)
        assert (
            not failures
            and retries["deduplicated"] == len(actual)
            and report["pending"] == 0
            and stats(timed)["p95"] < 500
        )
