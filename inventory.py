"""Postgres is authoritative for checkout. Redis is a recoverable projection."""

import os
from collections import Counter
from psycopg.types.json import Jsonb
from psycopg_pool import ConnectionPool
from engine import catalog


def initialize(conn):
    # Migrate the original append-only demo orders once, before the worker starts.
    with conn.transaction():
        conn.execute(
            "CREATE TABLE IF NOT EXISTS flux_stock (sku int PRIMARY KEY, remaining int NOT NULL CHECK(remaining>=0))"
        )
        conn.execute("""INSERT INTO flux_stock
            SELECT sku, greatest(0,20-coalesce(sold,0)) FROM products LEFT JOIN
            (SELECT item::int AS sku,count(*) AS sold FROM demo_orders,
            LATERAL jsonb_array_elements_text(items) AS item GROUP BY 1) sales USING(sku)
            ON CONFLICT DO NOTHING""")
        conn.execute(
            "CREATE INDEX IF NOT EXISTS flux_orders_session ON demo_orders(session_id,created_at DESC)"
        )
        conn.execute(
            "CREATE INDEX IF NOT EXISTS flux_pricing_sku ON pricing_history(sku,created_at DESC)"
        )
        conn.execute(
            "CREATE INDEX IF NOT EXISTS flux_experiments_kind ON experiment_results(variant,kind)"
        )
        return levels(conn)


def levels(conn):
    return [
        v
        for v, in conn.execute(
            "SELECT remaining FROM flux_stock ORDER BY sku LIMIT %s", (len(catalog),)
        )
    ]


def worker_pool():
    return ConnectionPool(
        os.environ["DATABASE_URL"],
        min_size=0,
        max_size=1,
        timeout=5,
        kwargs=(
            {"connect_timeout": 5, "options": "-c statement_timeout=5000"}
            if os.getenv("LOCAL_PG")
            else {"connect_timeout": 5}
        ),
        check=ConnectionPool.check_connection,
    )


def checkout(conn, event, prices):
    items = event["items"]
    total = event["total"]
    owner = event.get("account_id")
    scope = owner or event["sid"]
    oid = ("member:" if owner else "guest:") + scope + ":" + event["order_key"]
    # Lock rows in a consistent order. Check for a replay *after* waiting.
    conn.execute("SET LOCAL statement_timeout='5s'")
    needed = Counter(items)
    held = dict(
        conn.execute(
            "SELECT sku,remaining FROM flux_stock WHERE sku=ANY(%s) ORDER BY sku FOR UPDATE",
            (list(needed),),
        )
    )
    old = conn.execute(
        "SELECT items,total FROM demo_orders WHERE event_id=%s", (oid,)
    ).fetchone()
    if old:
        if old != (items, total):
            return "Order reference already used.", False
        return "", True
    if any(held.get(i, 0) < n for i, n in needed.items()):
        return "Stock changed. Please check your bag.", False
    if sum(prices[i] for i in items) != total:
        return "Prices changed. Review your total and try again.", False
    if owner:
        changed = conn.execute(
            """UPDATE flux_accounts SET bag='[]',revision=revision+1
            WHERE id=%s AND revision=%s AND bag=%s""",
            (owner, event["revision"], Jsonb(items)),
        )
        if not changed.rowcount:
            return (
                "Your bag changed on another device. Review it before ordering.",
                False,
            )
    conn.execute(
        """UPDATE flux_stock AS s SET remaining=s.remaining-n
        FROM unnest(%s::int[],%s::int[]) AS x(sku,n) WHERE s.sku=x.sku""",
        (list(needed), list(needed.values())),
    )
    conn.execute(
        "INSERT INTO demo_orders(event_id,session_id,items,total) VALUES(%s,%s,%s,%s)",
        (oid, event["sid"], Jsonb(items), total),
    )
    conn.execute(
        "INSERT INTO experiment_results(event_id,variant,kind,revenue) VALUES(%s,%s,'purchase',%s)",
        (oid, event["arm"], total),
    )
    return "", False
