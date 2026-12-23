"""Small deployment check. Only run with permission on a Fluxora deployment."""

import httpx, time, sys, secrets, math
from concurrent.futures import ThreadPoolExecutor
from collections import Counter


def load(c, headers):
    sid = "check-" + secrets.token_hex(10)

    def one(path):
        start = time.perf_counter()
        try:
            if path == "event":
                response = c.post(
                    "/event",
                    json=dict(sid=sid, kind="sync", items=[]),
                )
                if response.is_success:
                    body = response.json()
                    assert "metrics" not in body and len(body["prices"]) == 28
            elif path == "account":
                response = c.get("/api/v1/account", headers=headers)
                if response.is_success:
                    assert response.json()["likes"] == [7]
            else:
                response = c.get("/get-price")
                if response.is_success:
                    assert len(response.json()) == 28
            status = response.status_code
        except Exception as exc:
            status = type(exc).__name__
        return path, status, round(1000 * (time.perf_counter() - start))

    results = []
    for concurrency in [1, 2, 4]:
        work = ["price", "event", "account"] * 4
        with ThreadPoolExecutor(concurrency) as executor:
            group = list(executor.map(one, work))
        results.extend(group)
        print(concurrency, "clients", Counter(s for _, s, _ in group), flush=True)
        if any(s != 200 for _, s, _ in group):
            break
        time.sleep(1)
    if len(results) == 36 and all(s == 200 for _, s, _ in results):
        with ThreadPoolExecutor(4) as executor:
            for batch in range(7):
                group = list(executor.map(one, ["price", "event", "account"] * 4))
                results.extend(group)
                if any(s != 200 for _, s, _ in group):
                    break
                time.sleep(0.5)
    print("All responses", Counter(s for _, s, _ in results))
    for route in ["price", "event", "account"]:
        times = sorted(
            t for path, status, t in results if path == route and status == 200
        )
        if times:
            print(
                route,
                len(times),
                "p50/p95/max ms",
                *[times[math.ceil(q * len(times)) - 1] for q in [0.5, 0.95, 1]]
            )
    assert len(results) == 120 and all(status == 200 for _, status, _ in results)


def run(c):
    base = "/api/v1/account"
    analytics = "/api/v1/analytics/overview"
    assert c.get("/api/v1/health").json()["postgres"]
    assert c.get(analytics).status_code == 401
    credentials = dict(
        username="check_" + secrets.token_hex(8), password=secrets.token_urlsafe(25)
    )

    def session(path):
        r = c.post(base + path, json=credentials)
        r.raise_for_status()
        return {"Authorization": "Bearer " + r.json()["token"]}

    a = session("/register")
    try:
        b = session("/login")
        assert c.get(analytics, headers=a).status_code == 403
        c.post(
            base + "/change", headers=a, json=dict(action="add", bag=[1, 1])
        ).raise_for_status()
        c.post(
            base + "/change", headers=b, json=dict(action="save", likes=[7])
        ).raise_for_status()
        assert c.get(base, headers=b).json()["bag"] == [1, 1]
        assert c.get(base, headers=a).json()["likes"] == [7]
        c.post(base + "/logout", headers=a, json={}).raise_for_status()
        assert c.get(base, headers=a).status_code == 401
        print("Two sessions and role checks passed", flush=True)
        load(c, b)
    finally:
        c.post(
            base + "/close", headers=session("/login"), json=credentials
        ).raise_for_status()
        print("Test account removed")


if __name__ == "__main__":
    with httpx.Client(base_url=sys.argv[1], timeout=20) as client:
        run(client)
