"""Short-lived bootstrap process so the supervisor doesn't retain client libraries."""

import asyncio
import os
import time
import redis
import broker


def main():
    asyncio.run(broker.initialize())
    with redis.Redis.from_url(os.environ["REDIS_URL"]) as db:
        for _ in range(150):
            if db.exists("sql:ready"):
                return
            time.sleep(0.5)
    raise RuntimeError("SQL journal failed to initialize")


if __name__ == "__main__":
    main()
