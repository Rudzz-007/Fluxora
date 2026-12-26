"""Rolling demand for a single ordered consumer, persisted with its Redis checkpoint."""

from collections import deque
import json


class DemandWindow:
    key = "market:window:v2"
    limit = 2000

    def __init__(self, db, size):
        self.queue = deque()
        self.totals = [0] * size
        for raw in db.lrange(self.key, 0, -1):
            self.add(json.loads(raw))
        # One-time conversion of the old JSON blob. Never keep two authoritative copies.
        legacy = db.hget("market", "history")
        if legacy is not None:
            pipe = db.pipeline()
            if not self.queue:
                entries = json.loads(legacy)[-self.limit :]
                if entries:
                    for entry in entries:
                        self.add(entry)
                    pipe.rpush(self.key, *map(json.dumps, entries))
            pipe.hdel("market", "history")
            pipe.execute()

    def add(self, entry):
        self.queue.append(entry)
        self.totals[entry[1]] += entry[2]

    def update(self, pipe, now, items, weight):
        incoming = [[now, i, weight] for i in items] if weight else []
        for entry in incoming:
            self.add(entry)
        if incoming:
            pipe.rpush(self.key, *map(json.dumps, incoming))
        removed = 0
        while self.queue and (
            len(self.queue) > self.limit or self.queue[0][0] <= now - 60
        ):
            _, sku, count = self.queue.popleft()
            self.totals[sku] -= count
            removed += 1
        if removed:
            pipe.ltrim(self.key, removed, -1)
        return self.totals.copy(), self.queue[0][0] + 60 if self.queue else float("inf")
