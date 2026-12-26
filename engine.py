import math
import os, json, time
import redis

catalog = json.load(open("catalog.json"))
url = os.getenv("REDIS_URL", "redis://127.0.0.1:6381")
categories = list(dict.fromkeys(p[1] for p in catalog))


def worker():
    from portable import scores as predict, change, weights

    affinity = weights["affinity"]
    lift = json.load(open("retail.json"))["log_lift"]
    retail = [
        [0.04 * lift[min(5, int(abs(math.log2(a[2] / b[2])) * 2))] for b in catalog]
        for a in catalog
    ]
    db = redis.Redis.from_url(url, decode_responses=True)
    import asyncio, broker, inventory, psycopg, psycopg_pool

    from shared_cache import SessionCache

    cache = SessionCache(len(catalog))
    pool = inventory.worker_pool()
    next_expiry = 0

    def process(event, cursor, offset, created_ms, backlog):
        nonlocal next_expiry
        sid = event["sid"]
        key = "session:" + sid
        pipe = db.pipeline()
        read = db.pipeline(transaction=False)
        read.hgetall(key).hgetall("market").hgetall("metrics").hmget(
            "competitor_delta", list(range(len(catalog)))
        )
        session, market, metrics, deltas = read.execute()
        if offset is not None and not session:
            session = cache.get(sid)
        seq = json.loads(session.get("sequence", "[]"))
        activity = json.loads(session.get("activity", "[]"))
        interest = json.loads(session.get("interest", "{}"))
        history = json.loads(market.get("history", "[]"))
        stock = json.loads(market.get("stock", "[20,20,20,20,20,20,20,20,20,20]"))
        stock = (stock + [20] * len(catalog))[: len(catalog)]
        prices = json.loads(market.get("prices", json.dumps([p[2] for p in catalog])))
        prices = prices + [p[2] for p in catalog[len(prices) :]]
        previous = prices[:]
        now = time.time()
        decay = 0.5 ** ((now - float(session.get("time", now))) / 60)
        interest = {k: v * decay for k, v in interest.items()}
        kind = event["kind"]
        items = event["items"]
        arm = event["arm"]
        error = ""
        duplicate = False
        if kind == "purchase":
            # Pre-migration Kafka messages have no client-generated reference.
            if not event.get("order_key"):
                event["order_key"] = cursor
            try:
                with pool.connection() as conn:
                    error, duplicate = inventory.checkout(conn, event, prices)
                    stock = inventory.levels(conn)
                    if not error:
                        count, total = conn.execute(
                            "SELECT count(*),coalesce(sum(revenue),0) FROM experiment_results WHERE variant=%s AND kind='purchase'",
                            (arm,),
                        ).fetchone()
                        metrics[arm + "purchase"] = count
                        metrics[arm + "revenue"] = total
            except (psycopg.Error, psycopg_pool.PoolTimeout):
                # Never acknowledge an uncertain commit. Retrying the same key is safe.
                if event.get("respond", True):
                    pipe.rpush("reply:" + cursor, json.dumps({"retry": True}))
                    pipe.expire("reply:" + cursor, 30)
                pipe.set(broker.checkpoint, offset)
                pipe.execute()
                return
        history = [h for h in history if now - h[0] < 60]
        activity = [t for t in activity if now - t < 60]
        if not error and not duplicate and kind != "sync":
            if kind == "view":
                activity.append(now)
            for i in items:
                category = catalog[i][1]
                interest[category] = (
                    interest.get(category, 0) * 0.9
                    + dict(
                        hover=0.2,
                        view=1,
                        cart=3,
                        search=2,
                        purchase=4,
                        prefer=2,
                    )[kind]
                )
                if kind not in ("prefer", "search"):
                    seq = (seq + [i])[-16:]
                if kind in ("view", "cart", "purchase"):
                    history.append([now, i, dict(view=1, cart=3, purchase=5)[kind]])
            if kind in ("view", "cart"):
                field = arm + kind
                metrics[field] = int(metrics.get(field, 0)) + 1
        history = history[-2000:]
        demand = [0] * len(stock)
        for _, j, w in history:
            demand[j] += w
        next_expiry = history[0][0] + 60 if history else float("inf")
        delta = [int(v or 0) for v in deltas]
        changes = [change(*args) for args in zip(demand, stock, delta)]
        prices = [round(p[2] * (1 + changes[i] / 100)) for i, p in enumerate(catalog)]
        scores = predict(tuple(seq))
        rank = sorted(
            range(len(stock)),
            key=lambda i: (
                i == seq[-1] if seq else False,
                -scores[i]
                - (retail[seq[-1]][i] if seq else 0)
                - (0.08 * affinity[seq[-1]][i] if seq else 0)
                - interest.get(catalog[i][1], 0) * 0.15,
            ),
            reverse=False,
        )
        changes = [
            [
                i,
                a,
                b,
                f"demand {demand[i]}, stock {stock[i]}, market delta {delta[i]}",
            ]
            for i, (a, b) in enumerate(zip(previous, prices))
            if a != b
        ]
        if os.getenv("DATABASE_URL") and (
            changes or (not error and kind in ("prefer", "view", "cart"))
        ):
            pipe.xadd(
                "ledger",
                {
                    "data": json.dumps(
                        dict(
                            event,
                            event_id=cursor,
                            kind=(
                                "rejected"
                                if error
                                else "settled" if kind == "purchase" else kind
                            ),
                            changes=changes,
                        )
                    )
                },
            )
        if kind == "prefer":
            pipe.hset(key, "preferences", json.dumps(event.get("preferences", {})))
        if offset is not None:
            pipe.zadd("sessions", {sid: now})
        pipe.zremrangebyscore("sessions", 0, now - 1800)
        (
            pipe.zadd("repriced", {cursor + "-" + str(i): now for i, *_ in changes})
            if changes
            else None
        )
        pipe.zremrangebyscore("repriced", 0, now - 60)
        if offset is not None:
            pipe.lpush(
                "latency",
                max(0, int(time.time() * 1000) - created_ms),
            )
        pipe.ltrim("latency", 0, 999)
        state = dict(
            backlog=backlog,
            prices=prices,
            stock=stock,
            interest=interest,
            velocity=len(activity),
            demand=demand,
            rank=rank,
            version=int(now * 1000000),
            replayed=duplicate,
            error=error,
        )
        pipe.hset(
            key,
            mapping=dict(
                sequence=json.dumps(seq),
                activity=json.dumps(activity),
                time=now,
                interest=json.dumps(interest),
                rank=json.dumps(rank),
            ),
        )
        pipe.expire(key, 1800)
        pipe.hset(
            "market",
            mapping=dict(
                stock=json.dumps(stock),
                history=json.dumps(history),
                prices=json.dumps(prices),
            ),
        )
        if metrics:
            pipe.hset("metrics", mapping=metrics)
        snapshot = {k: state[k] for k in ("prices", "stock", "demand", "version")}
        pipe.set("market:snapshot", json.dumps(snapshot))
        if offset is not None:
            pipe.set(broker.checkpoint, offset)
            pipe.set("cursor", cursor)
            if event.get("respond", True):
                pipe.rpush("reply:" + cursor, json.dumps(state))
                pipe.expire("reply:" + cursor, 30)
        pipe.execute()
        if offset is not None and not error and kind != "sync":
            cache.save(sid, seq, interest, rank, now)

    def idle():
        if time.time() >= next_expiry:
            process(
                dict(sid="_timer", kind="sync", arm="B", items=[]),
                "tick-" + str(time.time_ns()),
                None,
                0,
                0,
            )

    asyncio.run(broker.consume(db, process, idle))


if __name__ == "__main__":
    worker()
