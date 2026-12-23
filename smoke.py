"""Non-purchase test against the running Docker application."""

from urllib.request import urlopen, Request
import uuid, json, time

sid = "smoke-" + uuid.uuid4().hex


def call(path, data=None):
    req = Request(
        "http://127.0.0.1:8000/" + path,
        data=json.dumps(data).encode() if data else None,
        headers={"Content-Type": "application/json"},
    )
    with urlopen(req, timeout=12) as reply:
        return json.load(reply)


print(call("api/v1/health"))
before = call("api/v1/analytics/overview")
print(call("api/v1/events", dict(session_id=sid, event_type="view", sku=1)))
state = call("event", dict(sid=sid, kind="sync", items=[]))
after = call("api/v1/analytics/overview")
assert state["velocity"] == 1 and state["interest"]["Footwear"] > 0
assert after["appliedOffset"] >= before["appliedOffset"] + 2
print("PASS", after)
