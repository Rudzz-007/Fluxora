"""Disposable cross-deploy recommendation cache. No account or inventory data."""

import hashlib
import json
import math
import os
import time

import redis
from redis.backoff import NoBackoff
from redis.retry import Retry


class SessionCache:
    def __init__(self, size):
        self.size = size
        self.retry_at = 0
        self.client = None
        if os.getenv("SESSION_CACHE_URL"):
            self.client = redis.Redis.from_url(
                os.environ["SESSION_CACHE_URL"],
                socket_connect_timeout=0.4,
                socket_timeout=0.35,
                retry=Retry(NoBackoff(), 0),
                max_connections=4,
                decode_responses=True,
            )

    def key(self, sid):
        return "fluxora:v1:rank:" + hashlib.sha256(sid.encode()).hexdigest()

    def call(self, fn):
        if self.client is None or time.monotonic() < self.retry_at:
            return None
        try:
            return fn(self.client)
        except (redis.RedisError, OSError, UnicodeError):
            self.retry_at = time.monotonic() + 15
            return None

    def status(self):
        if not self.client:
            return "disabled"
        return "online" if self.call(lambda c: c.ping()) else "fallback"

    def save(self, sid, sequence, interest, rank, now):
        state = dict(sequence=sequence, interest=interest, rank=rank, time=now)
        return self.call(lambda c: c.set(self.key(sid), json.dumps(state), ex=1800))

    def get(self, sid):
        raw = self.call(lambda c: c.get(self.key(sid)))
        if not raw:
            return {}
        try:
            state = json.loads(raw)
            rank, seq, interests = state["rank"], state["sequence"], state["interest"]
            if not 0 <= time.time() - state["time"] < 1800:
                return {}
            if not isinstance(seq, list) or len(seq) > 16 or not isinstance(rank, list):
                return {}
            if sorted(rank) != list(range(self.size)):
                return {}
            if any(type(i) != int or not 0 <= i < self.size for i in seq + rank):
                return {}
            if not isinstance(interests, dict) or not all(
                math.isfinite(v) and 0 <= v < 1e8 for v in interests.values()
            ):
                return {}
            return {
                k: json.dumps(state[k])
                for k in ("sequence", "interest", "rank", "time")
            }
        except (ValueError, KeyError, TypeError, OverflowError):
            return {}
