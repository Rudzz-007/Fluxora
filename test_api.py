from fastapi.testclient import TestClient
from api import app
import numpy as np, time, uuid

with TestClient(app) as c:
    elapsed = []

    def send(kind, items, total=0):
        start = time.perf_counter()
        r = c.post(
            "/event",
            json=dict(
                sid="test",
                kind=kind,
                items=items,
                total=total,
                order_key=uuid.uuid4().hex,
            ),
        )
        r.raise_for_status()
        elapsed.append(1000 * (time.perf_counter() - start))
        return r.json()

    s = send("view", [1])
    assert s["velocity"] >= 1 and s["rank"][0] == 2
    assert c.get("/get-recommendations?sid=test").json() == s["rank"]
    s = send("cart", [1])
    assert c.get("/get-price").json() == s["prices"]
    assert send("purchase", [1], 0)["error"]
    s = send("sync", [])
    assert send("purchase", [1], s["prices"][1])["stock"][1] == s["stock"][1] - 1
    for _ in range(100):
        assert send("view", [1])["prices"][1] <= 7149
    print("Sequential test, p99 ms", np.percentile(elapsed, 99))
