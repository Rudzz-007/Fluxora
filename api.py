import accounts
from fastapi import Depends, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
import asyncio, json
from typing import Literal, Annotated
from fastapi import FastAPI, HTTPException, Query
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from engine import url, catalog, redis

db = redis.asyncio.Redis.from_url(url, decode_responses=True)
import os
from contextlib import asynccontextmanager
import broker
from aiokafka.errors import KafkaError


@asynccontextmanager
async def lifespan(app):
    await asyncio.to_thread(accounts.initialize)
    client = broker.producer()
    await client.start()
    app.state.publisher = client
    try:
        yield
    finally:
        await client.stop()
        await db.aclose()
        accounts.pool.close()


app = FastAPI(title="Fluxora Kafka API", lifespan=lifespan)
app.include_router(accounts.router)


@app.exception_handler(RequestValidationError)
async def invalid(request: Request, exc):
    return JSONResponse({"detail": "Invalid request fields."}, status_code=422)


async def enqueue(event):
    try:
        return await broker.publish(app.state.publisher, event)
    except ValueError as exc:
        raise HTTPException(413, str(exc))
    except (KafkaError, asyncio.TimeoutError) as exc:
        raise HTTPException(503, "Kafka delivery unconfirmed") from exc


class Event(BaseModel):
    sid: str = Field(pattern=r"^[a-zA-Z0-9-]{1,64}$")
    arm: Literal["A", "B"] = "B"
    kind: Literal["view", "hover", "cart", "purchase", "search", "prefer", "sync"]
    items: list[Annotated[int, Field(ge=0, lt=len(catalog))]] = Field(max_length=200)
    total: int = 0
    preferences: dict = Field(default_factory=dict)


@app.post("/event")
async def ingest(event: Event):
    if not event.items and event.kind not in ("search", "sync"):
        raise HTTPException(422, "Missing item")
    mid = await enqueue(event)
    for _ in range(500):
        reply = await db.get("reply:" + mid)
        if reply:
            result = json.loads(reply)
            result.pop("metrics", None)
            return result
        await asyncio.sleep(0.004)
    raise HTTPException(503, "Worker timeout")


@app.get("/get-price")
async def price():
    return json.loads(
        await db.hget("market", "prices") or json.dumps([p[2] for p in catalog])
    )


@app.get("/get-recommendations")
async def recommendations(sid: str = Query(pattern=r"^[a-zA-Z0-9-]{1,64}$")):
    return json.loads(await db.hget("session:" + sid, "rank") or "[]")


@app.get("/")
async def home():
    from fastapi.responses import HTMLResponse
    from pathlib import Path

    return HTMLResponse(
        Path("dist/index.html")
        .read_text()
        .replace("<script src=", "<script>window.serverMode=true</script><script src=")
    )


from assignment import assign_experiment_variant
import time, math


class Signal(BaseModel):
    session_id: str = Field(pattern=r"^[a-zA-Z0-9-]{1,64}$")
    event_type: Literal["view", "cart", "hover", "search"]
    sku: int = Field(ge=0, lt=len(catalog))
    variant: Literal["A", "B"] | None = None


@app.post("/api/v1/events", status_code=202)
@app.post("/api/v1/experiments/track", status_code=202)
async def signal(payload: Signal):
    event = Event(
        sid=payload.session_id,
        kind=payload.event_type,
        items=[payload.sku],
        arm=payload.variant or assign_experiment_variant(payload.session_id, "fluxora"),
    )
    return dict(
        event_id=await enqueue(event),
        variant=event.arm,
    )


class Preferences(BaseModel):
    user_id: str | int
    interests: list[str] = Field(min_length=1, max_length=7)
    shopping_preferences: dict = Field(default_factory=dict)


@app.post("/api/v1/users/onboarding")
async def onboarding(profile: Preferences):
    ids = [
        next((i for i, p in enumerate(catalog) if p[1] == c), None)
        for c in profile.interests
    ]
    if None in ids or not __import__("re").fullmatch(
        "[a-zA-Z0-9-]{1,64}", str(profile.user_id)
    ):
        raise HTTPException(422, "Invalid identifier or category")
    return await ingest(
        Event(
            sid=str(profile.user_id),
            kind="prefer",
            items=ids,
            preferences=profile.model_dump(),
        )
    )


@app.get("/api/v1/recommendations/personalized")
async def personalized(session_id: str = Query(pattern=r"^[a-zA-Z0-9-]{1,64}$")):
    state = await ingest(Event(sid=session_id, kind="sync", items=[]))
    return dict(
        recommender="session_hybrid",
        products=[
            dict(
                id=i,
                name=catalog[i][0],
                category=catalog[i][1],
                current_price=state["prices"][i],
            )
            for i in state["rank"]
            if state["stock"][i]
        ],
    )


@app.get("/api/v1/health")
async def health():
    try:
        ok = await db.ping() and await db.exists("kafka:heartbeat")
        partitions = await asyncio.wait_for(
            app.state.publisher.partitions_for(broker.topic), 3
        )
        if ok and partitions == {0}:
            return dict(
                postgres=bool(await db.exists("sql:ready")),
                storage="temporary" if os.getenv("LOCAL_PG") else "external",
                journaled=int(await db.get("sql:written") or 0),
                pendingWrites=await db.xlen("ledger"),
                redis=True,
                kafka=True,
                topic=broker.topic,
                worker_cursor=await db.get("cursor"),
            )
    except (KafkaError, asyncio.TimeoutError, redis.RedisError):
        pass
    raise HTTPException(503, "Waiting for Kafka, Redis or the worker")


@app.get("/api/v1/analytics/overview")
async def analytics(user=Depends(accounts.admin)):
    times = sorted(map(int, await db.lrange("latency", 0, 999)))
    now = time.time()
    offset = int(await db.get(broker.checkpoint) or -1)
    observer = broker.AIOKafkaConsumer(
        bootstrap_servers=broker.servers, enable_auto_commit=False
    )
    try:
        await observer.start()
        end = (await observer.end_offsets([broker.partition]))[broker.partition]
    finally:
        await observer.stop()
    return dict(
        p99Latency=times[math.ceil(len(times) * 0.99) - 1] if times else None,
        activeSkus=len(catalog),
        activeSessions=await db.zcount("sessions", now - 1800, "+inf"),
        repricingRate=round(await db.zcount("repriced", now - 60, "+inf") / 60, 3),
        kafkaLag=max(0, end - offset - 1),
        kafkaTopic=broker.topic,
        appliedOffset=offset,
        workerOnline=bool(await db.exists("kafka:heartbeat")),
        experiments=await db.hgetall("metrics"),
    )


if os.getenv("FLUXORA_CLOUD"):
    from fastapi.middleware.cors import CORSMiddleware
    from fastapi.responses import JSONResponse

    @app.middleware("http")
    async def limit(request, call_next):
        if request.method == "POST":
            size = request.headers.get("content-length", "")
            if not size.isdigit() or int(size) > 8192:
                return JSONResponse({"detail": "Invalid body size"}, status_code=413)
            key = "rate:" + str(int(time.time() // 60))
            count = await db.incr(key)
            if count == 1:
                await db.expire(key, 120)
            if count > 600:
                return JSONResponse(
                    {"detail": "Demo capacity reached"}, status_code=429
                )
            if (
                request.headers.get("content-type", "").split(";")[0]
                != "application/json"
            ):
                return JSONResponse({"detail": "JSON required"}, status_code=415)
        response = await call_next(request)
        if request.url.path.startswith("/api/"):
            response.headers["Cache-Control"] = "no-store"
        return response

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["https://fluxora-709g.onrender.com"],
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type", "Authorization"],
    )

app.mount("/", StaticFiles(directory="dist", html=True))
