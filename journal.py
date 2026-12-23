"""Idempotent Redis outbox consumer for PostgreSQL."""

import os, json
import psycopg
from engine import redis, url, catalog
from fairness import FairnessAuditor

schema = [
    "CREATE TABLE IF NOT EXISTS products(sku int PRIMARY KEY, name text, category text, base_price int)",
    "CREATE TABLE IF NOT EXISTS onboarding_preferences(session_id text PRIMARY KEY, preferences jsonb, updated_at timestamptz DEFAULT now())",
    "CREATE TABLE IF NOT EXISTS pricing_history(event_id text,sku int REFERENCES products,old_price int,new_price int,reason text,created_at timestamptz DEFAULT now(),PRIMARY KEY(event_id,sku))",
    "CREATE TABLE IF NOT EXISTS fairness_logs(event_id text,sku int REFERENCES products,within_cap boolean,created_at timestamptz DEFAULT now(),PRIMARY KEY(event_id,sku))",
    "CREATE TABLE IF NOT EXISTS experiment_results(event_id text PRIMARY KEY,variant text,kind text,revenue int,created_at timestamptz DEFAULT now())",
    "CREATE TABLE IF NOT EXISTS demo_orders(event_id text PRIMARY KEY,session_id text,items jsonb,total int,created_at timestamptz DEFAULT now())",
]


def consume():
    r = redis.Redis.from_url(url, decode_responses=True)
    with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
        for q in schema:
            conn.execute(q)
        for i, p in enumerate(catalog):
            conn.execute(
                "INSERT INTO products VALUES(%s,%s,%s,%s) ON CONFLICT DO NOTHING",
                (i, *p[:3]),
            )
        while True:
            for _, batch in r.xread({"ledger": "0-0"}, count=100, block=1000):
                for mid, entry in batch:
                    e = json.loads(entry["data"])
                    with conn.transaction():
                        for i, old, new, reason in e["changes"]:
                            conn.execute(
                                "INSERT INTO pricing_history(event_id,sku,old_price,new_price,reason) VALUES(%s,%s,%s,%s,%s) ON CONFLICT DO NOTHING",
                                (mid, i, old, new, reason),
                            )
                            conn.execute(
                                "INSERT INTO fairness_logs(event_id,sku,within_cap) VALUES(%s,%s,%s) ON CONFLICT DO NOTHING",
                                (
                                    mid,
                                    i,
                                    abs(new - catalog[i][2])
                                    <= 0.1 * catalog[i][2] + 0.5,
                                ),
                            )
                        if e["kind"] == "prefer":
                            conn.execute(
                                "INSERT INTO onboarding_preferences VALUES(%s,%s,now()) ON CONFLICT(session_id) DO UPDATE SET preferences=excluded.preferences,updated_at=now()",
                                (e["sid"], json.dumps(e["preferences"])),
                            )
                        if e["kind"] in ("view", "cart", "purchase"):
                            revenue = e["total"] if e["kind"] == "purchase" else 0
                            conn.execute(
                                "INSERT INTO experiment_results(event_id,variant,kind,revenue) VALUES(%s,%s,%s,%s) ON CONFLICT DO NOTHING",
                                (mid, e["arm"], e["kind"], revenue),
                            )
                            if e["kind"] == "purchase":
                                conn.execute(
                                    "INSERT INTO demo_orders(event_id,session_id,items,total) VALUES(%s,%s,%s,%s) ON CONFLICT DO NOTHING",
                                    (mid, e["sid"], json.dumps(e["items"]), revenue),
                                )
                    r.xdel("ledger", mid)


if __name__ == "__main__":
    consume()
