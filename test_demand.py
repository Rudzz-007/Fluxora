"""Migration, expiry, restart and capacity tests for the Kafka worker's exact rolling sum."""

import json, random
import fakeredis
from demand import DemandWindow


def test_window():
    db = fakeredis.FakeRedis(decode_responses=True)
    count = 28
    old = [[0.0, 4, 5], [5.0, 4, 3], [6.0, 1, 1]]
    db.hset("market", "history", json.dumps(old))
    window = DemandWindow(db, count)
    assert window.totals[4] == 8
    assert db.hget("market", "history") is None
    window = DemandWindow(db, count)
    assert window.totals[4] == 8
    rng = random.Random(5)
    now = 0.0
    for tick in range(1800):
        now += 90 if tick == 1200 else 0.04
        weight = rng.choice([0, 1, 3, 5])
        items = rng.choices(range(count), k=5)
        pipe = db.pipeline()
        totals, expiry = window.update(pipe, now, items, weight)
        pipe.execute()
        old = [h for h in old if h[0] > now - 60]
        if weight:
            old.extend([now, i, weight] for i in items)
        old = old[-2000:]
        expected = [0] * count
        for _, sku, w in old:
            expected[sku] += w
        assert totals == expected
        assert expiry == (old[0][0] + 60 if old else float("inf"))
        if tick % 83 == 0:
            window = DemandWindow(db, count)
            assert window.totals == expected and list(window.queue) == old
    pipe = db.pipeline()
    totals, expiry = window.update(pipe, now + 60, [], 0)
    pipe.execute()
    assert totals == [0] * count and expiry == float("inf")
    assert db.llen(window.key) == 0


if __name__ == "__main__":
    test_window()
    print("Demand checks passed")
