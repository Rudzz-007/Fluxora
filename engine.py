import os, json, time
import redis

catalog = json.load(open("catalog.json"))
url = os.getenv("REDIS_URL", "redis://127.0.0.1:6381")
categories = list(dict.fromkeys(p[1] for p in catalog))


def worker():
    affinity = json.load(open("weights.json"))["affinity"]
    import torch, numpy as np
    from xgboost import XGBRegressor

    torch.set_num_threads(1)
    from train import GRU4Rec

    net = GRU4Rec().eval()
    net.load_state_dict(torch.load("next.pt", weights_only=True))
    tree = XGBRegressor(n_jobs=1)
    tree.load_model("price.json")
    db = redis.Redis.from_url(url, decode_responses=True)
    import asyncio, broker

    def process(event, cursor, offset, created_ms, backlog):
        sid = event["sid"]
        key = "session:" + sid
        pipe = db.pipeline()
        session, market, metrics = (
            db.hgetall(key),
            db.hgetall("market"),
            db.hgetall("metrics"),
        )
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
        if kind == "purchase":
            if any(items.count(i) > stock[i] for i in items):
                error = "Stock changed. Please check your bag."
            elif sum(prices[i] for i in items) != event["total"]:
                error = "Prices changed. Review your total and try again."
            else:
                for i in items:
                    stock[i] -= 1
                metrics[arm + "revenue"] = (
                    int(metrics.get(arm + "revenue", 0)) + event["total"]
                )
        history = [h for h in history if now - h[0] < 60]
        activity = [t for t in activity if now - t < 60]
        if not error and kind != "sync":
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
            if kind in ("view", "cart", "purchase"):
                field = arm + kind
                metrics[field] = int(metrics.get(field, 0)) + 1
        demand = [sum(w for _, j, w in history if j == i) for i in range(len(stock))]
        delta = [
            int(v or 0) for v in db.hmget("competitor_delta", list(range(len(stock))))
        ]
        changes = tree.predict(np.array([demand, stock, delta]).T).clip(-10, 10)
        prices = [
            round(p[2] * (1 + round(float(changes[i])) / 100))
            for i, p in enumerate(catalog)
        ]
        with torch.no_grad():
            scores = (
                net(torch.tensor([seq]))[0, -1].softmax(0).tolist()
                if seq
                else [0] * len(stock)
            )
        rank = sorted(
            range(len(stock)),
            key=lambda i: (
                i == seq[-1] if seq else False,
                -scores[i]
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
            changes or (not error and kind in ("prefer", "purchase", "view", "cart"))
        ):
            pipe.xadd(
                "ledger",
                {
                    "data": json.dumps(
                        dict(
                            event,
                            kind="rejected" if error else kind,
                            changes=changes,
                        )
                    )
                },
            )
        if kind == "prefer":
            pipe.hset(key, "preferences", json.dumps(event.get("preferences", {})))
        pipe.zadd("sessions", {sid: now})
        pipe.zremrangebyscore("sessions", 0, now - 1800)
        (
            pipe.zadd("repriced", {cursor + "-" + str(i): now for i, *_ in changes})
            if changes
            else None
        )
        pipe.zremrangebyscore("repriced", 0, now - 60)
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
            metrics=metrics,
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
        pipe.set(broker.checkpoint, offset)
        pipe.set("cursor", cursor)
        pipe.set("reply:" + cursor, json.dumps(state), ex=30)
        pipe.execute()

    asyncio.run(broker.consume(db, process))


if __name__ == "__main__":
    worker()
