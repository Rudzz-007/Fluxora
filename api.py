from fastapi.responses import StreamingResponse
import ipaddress
from contextlib import suppress
from psycopg_pool import PoolTimeout
import psycopg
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
from shared_cache import SessionCache

warm = SessionCache(len(catalog))
# Leave one of four cache connections available for health probes. A flood of
# cold sessions must not trip the cache outage fallback or exhaust the executor.
cache_reads = asyncio.Semaphore(3)


async def cached_session(sid):
    async with cache_reads:
        return await asyncio.to_thread(warm.get, sid)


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
    task = asyncio.create_task(broadcast())
    stats = asyncio.create_task(report())
    try:
        yield
    finally:
        stats.cancel()
        with suppress(asyncio.CancelledError):
            await stats
        task.cancel()
        with suppress(asyncio.CancelledError):
            await task
        await client.stop()
        await db.aclose()
        accounts.pool.close()


app = FastAPI(title="Fluxora Kafka API", lifespan=lifespan)
app.include_router(accounts.router)


@app.exception_handler(RequestValidationError)
async def invalid(request: Request, exc):
    return JSONResponse({"detail": "Invalid request fields."}, status_code=422)


@app.exception_handler(PoolTimeout)
@app.exception_handler(psycopg.OperationalError)
@app.exception_handler(redis.RedisError)
async def unavailable(request, exc):
    return JSONResponse(
        {"detail": "Store temporarily unavailable."},
        status_code=503,
        headers={"Retry-After": "3"},
    )


async def quota(key, cap):
    key = "quota:" + str(int(time.time() // 60)) + ":" + key
    count, _ = await db.pipeline().incr(key).expire(key, 120).execute()
    if count > cap:
        raise HTTPException(
            429,
            "Please slow down.",
            headers={"Retry-After": str(60 - int(time.time()) % 60)},
        )


async def enqueue(event, owner=None, respond=True):
    await quota("session:" + event.sid, 180)
    try:
        return await broker.publish(app.state.publisher, event, owner, respond)
    except ValueError as exc:
        raise HTTPException(413, str(exc))
    except (KafkaError, asyncio.TimeoutError) as exc:
        raise HTTPException(503, "Kafka delivery unconfirmed") from exc


class Event(BaseModel):
    sid: str = Field(pattern=r"^[a-zA-Z0-9-]{1,64}$")
    arm: Literal["A", "B"] = "B"
    kind: Literal["view", "hover", "cart", "purchase", "search", "prefer", "sync"]
    items: list[Annotated[int, Field(ge=0, lt=len(catalog))]] = Field(max_length=200)
    total: int = Field(default=0, ge=0, le=2147483647)
    order_key: str | None = Field(default=None, pattern=r"^[a-zA-Z0-9-]{16,64}$")
    revision: int | None = Field(default=None, ge=0, le=9223372036854775807)
    preferences: dict = Field(default_factory=dict)


@app.post("/event")
async def ingest(event: Event, request: Request):
    if not event.items and event.kind not in ("search", "sync"):
        raise HTTPException(422, "Missing item")
    owner = None
    if event.kind == "purchase":
        if not event.order_key:
            raise HTTPException(422, "Refresh the store before placing an order.")
        if "authorization" in request.headers or event.revision is not None:
            key = accounts.session(await accounts.bearer(request))
            user = await asyncio.to_thread(accounts.profile, key)
            owner = user["id"]
            await quota("checkout:" + owner, 20)
            if event.revision is None:
                raise HTTPException(422, "Missing bag revision.")
        else:
            await quota("guest-checkout:" + event.sid, 20)
    return await process(event, owner)


async def process(event, owner=None):
    mid = await enqueue(event, owner)
    reply = await db.blpop("reply:" + mid, timeout=12)
    if reply:
        result = json.loads(reply[1])
        if not result.get("retry"):
            result.pop("metrics", None)
            return result
    raise HTTPException(503, "Worker confirmation unavailable")


listeners = set()


role = os.environ.get("FLUXORA_ROLE", "api")


async def report():
    while True:
        try:
            await db.set("api:alive:" + role, len(listeners), ex=12)
        except redis.RedisError:
            pass
        await asyncio.sleep(3)


async def replicas():
    return [
        v
        for v in await db.mget(
            "api:alive:api-8101", "api:alive:api-8102", "api:alive:api"
        )
        if v is not None
    ]


async def broadcast():
    previous = None
    while True:
        await asyncio.sleep(0.4)
        if not listeners:
            previous = None
            continue
        try:
            raw, online = (
                await db.pipeline(transaction=False)
                .get("market:snapshot")
                .exists("kafka:heartbeat")
                .execute()
            )
        except redis.RedisError:
            raw, online = None, False
        data = json.loads(raw) if online and raw else {"offline": True}
        visible = {k: v for k, v in data.items() if k != "version"}
        if visible == previous:
            continue
        previous = visible
        for channel in tuple(listeners):
            if channel.full():
                channel.get_nowait()
            channel.put_nowait(data)


@app.get("/api/v1/storefront")
async def storefront(sid: str = Query(pattern=r"^[a-zA-Z0-9-]{1,64}$")):
    now = time.time()
    raw, online, session, _ = (
        await db.pipeline(transaction=False)
        .get("market:snapshot")
        .exists("kafka:heartbeat")
        .hgetall("session:" + sid)
        .zadd("sessions", {sid: now})
        .execute()
    )
    if not online or not raw:
        raise HTTPException(503, "Store warming up")
    if not session and warm.client:
        session = await cached_session(sid)
    decay = 0.5 ** (max(0, now - float(session.get("time", now))) / 60)
    return JSONResponse(
        dict(
            json.loads(raw),
            rank=(
                json.loads(session["rank"])
                if "rank" in session
                else list(range(len(catalog)))
            ),
            velocity=sum(
                t >= now - 60 for t in json.loads(session.get("activity", "[]"))
            ),
            interest={
                k: v * decay
                for k, v in json.loads(session.get("interest", "{}")).items()
            },
            error="",
        ),
        headers={"Cache-Control": "no-store"},
    )


@app.get("/api/v1/market")
async def market():
    raw, online = (
        await db.pipeline(transaction=False)
        .get("market:snapshot")
        .exists("kafka:heartbeat")
        .execute()
    )
    if not online or not raw:
        raise HTTPException(503, "Market warming up")
    return JSONResponse(json.loads(raw), headers={"Cache-Control": "no-store"})


@app.get("/api/v1/market/stream")
async def updates():
    if len(listeners) >= 160:
        raise HTTPException(503, "Use snapshot fallback")

    async def events():
        q = asyncio.Queue(maxsize=1)
        listeners.add(q)
        try:
            yield "retry: 5000\n\n"
            raw = await db.get("market:snapshot")
            if raw and await db.exists("kafka:heartbeat"):
                yield "data: " + raw + "\n\n"
            while True:
                try:
                    data = await asyncio.wait_for(q.get(), timeout=15)
                    yield "data: " + json.dumps(data) + "\n\n"
                except asyncio.TimeoutError:
                    yield ": keepalive\n\n"
        finally:
            listeners.discard(q)

    return StreamingResponse(
        events(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no"},
    )


@app.get("/get-price")
async def price():
    return json.loads(
        await db.hget("market", "prices") or json.dumps([p[2] for p in catalog])
    )


@app.get("/get-recommendations")
async def recommendations(sid: str = Query(pattern=r"^[a-zA-Z0-9-]{1,64}$")):
    rank = await db.hget("session:" + sid, "rank")
    if not rank and warm.client:
        rank = (await cached_session(sid)).get("rank")
    return json.loads(rank or "[]")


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
        event_id=await enqueue(event, respond=False),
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
    return await process(
        Event(
            sid=str(profile.user_id),
            kind="prefer",
            items=ids,
            preferences=profile.model_dump(),
        )
    )


@app.get("/api/v1/recommendations/personalized")
async def personalized(session_id: str = Query(pattern=r"^[a-zA-Z0-9-]{1,64}$")):
    state = await process(Event(sid=session_id, kind="sync", items=[]))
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
                apiWorkers=len(await replicas()),
                servedBy=role,
                sessionCache=await asyncio.to_thread(warm.status),
                journalOnline=bool(await db.exists("journal:alive")),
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
        liveStreams=sum(map(int, await replicas())),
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
        ip = request.client.host if request.client else "unknown"
        if os.getenv("RENDER") == "true":
            with suppress(ValueError):
                ip = str(
                    ipaddress.ip_address(request.headers.get("cf-connecting-ip", ""))
                )
        request.state.client_ip = ip
        if request.method == "POST" or request.url.path in (
            "/api/v1/market/stream",
            "/api/v1/storefront",
            "/api/v1/recommendations/personalized",
            "/api/v1/account",
            "/api/v1/market",
        ):
            try:
                await quota("ip:" + ip, 3000)
            except HTTPException as e:
                return JSONResponse(
                    {"detail": e.detail}, status_code=e.status_code, headers=e.headers
                )
            except redis.RedisError:
                return JSONResponse({"detail": "Store unavailable"}, status_code=503)
        if request.method == "POST":
            size = request.headers.get("content-length", "")
            if not size.isdigit() or int(size) > 8192:
                return JSONResponse({"detail": "Invalid body size"}, status_code=413)
            if (
                request.headers.get("content-type", "").split(";")[0]
                != "application/json"
            ):
                return JSONResponse({"detail": "JSON required"}, status_code=415)
        response = await call_next(request)
        if (
            request.url.path.startswith("/api/")
            and "Cache-Control" not in response.headers
        ):
            response.headers["Cache-Control"] = "no-store"
        return response

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["https://fluxora-709g.onrender.com"],
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type", "Authorization"],
        expose_headers=["Retry-After"],
    )

app.mount("/", StaticFiles(directory="dist", html=True))
