"""Revocable sessions and serialized per-shopper changes in PostgreSQL."""

import hashlib, os, secrets, threading, uuid, time
from typing import Annotated, Literal
from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field, SecretStr, ConfigDict
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from psycopg.types.json import Jsonb
from psycopg_pool import ConnectionPool
from engine import url, redis, catalog

router = APIRouter(prefix="/api/v1/account")
pool = ConnectionPool(
    os.getenv("DATABASE_URL", ""),
    open=False,
    min_size=0,
    max_size=int(os.getenv("SQL_POOL_SIZE", "6")),
    timeout=10,
    check=ConnectionPool.check_connection,
)
limits = redis.Redis.from_url(url)
hasher = PasswordHasher(memory_cost=19456, time_cost=2, parallelism=1)
dummy = hasher.hash(secrets.token_urlsafe())
slots = threading.BoundedSemaphore(2)
bearer = HTTPBearer(auto_error=False)


def initialize():
    if not os.getenv("DATABASE_URL"):
        raise RuntimeError("DATABASE_URL required for accounts")
    pool.open()
    with pool.connection() as c:
        c.execute("SELECT pg_advisory_xact_lock(78024561)")
        c.execute("""CREATE TABLE IF NOT EXISTS flux_accounts(
            id uuid PRIMARY KEY, username text UNIQUE NOT NULL, password_hash text NOT NULL,
            is_admin boolean NOT NULL DEFAULT FALSE, bag jsonb NOT NULL DEFAULT '[]',
            likes jsonb NOT NULL DEFAULT '[]', revision bigint NOT NULL DEFAULT 0)""")
        c.execute("""CREATE TABLE IF NOT EXISTS flux_sessions(
            digest text PRIMARY KEY, owner uuid REFERENCES flux_accounts ON DELETE CASCADE,
            expires timestamptz NOT NULL DEFAULT now()+interval '7 days')""")
        c.execute("CREATE INDEX IF NOT EXISTS flux_expiry ON flux_sessions(expires)")
        c.execute(
            "CREATE INDEX IF NOT EXISTS flux_session_owner ON flux_sessions(owner)"
        )


class Credentials(BaseModel):
    model_config = ConfigDict(extra="forbid")
    username: str = Field(pattern=r"^[A-Za-z0-9_]{3,32}$")
    password: SecretStr = Field(min_length=12, max_length=128)


def digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


def throttle(key, n):
    key = "account-rate:" + str(int(time.time() // 60)) + ":" + key
    if limits.pipeline().incr(key).expire(key, 120).execute()[0] > n:
        raise HTTPException(429, "Too many attempts. Try again in a minute.")


def snapshot(row):
    uid, name, admin, bag, likes, revision = row
    return dict(
        id=str(uid), username=name, admin=admin, bag=bag, likes=likes, revision=revision
    )


fields = "id,username,is_admin,bag,likes,revision"


def start(body, request, register):
    name = body.username.lower()
    throttle("user:" + name, 10)
    throttle("host:" + getattr(request.state, "client_ip", request.client.host), 150)
    password = body.password.get_secret_value()
    with slots, pool.connection() as c:
        if register:
            uid = uuid.uuid4()
            if not c.execute(
                "INSERT INTO flux_accounts(id,username,password_hash) VALUES(%s,%s,%s) ON CONFLICT DO NOTHING",
                (uid, name, hasher.hash(password)),
            ).rowcount:
                raise HTTPException(409, "Username unavailable.")
        else:
            row = c.execute(
                "SELECT id,password_hash FROM flux_accounts WHERE username=%s", (name,)
            ).fetchone()
            try:
                hasher.verify(row[1] if row else dummy, password)
            except VerifyMismatchError:
                raise HTTPException(401, "Incorrect username or password.")
            if not row:
                raise HTTPException(401, "Incorrect username or password.")
            uid = row[0]
        token = secrets.token_urlsafe(32)
        c.execute("DELETE FROM flux_sessions WHERE expires<=now()")
        c.execute(
            "INSERT INTO flux_sessions(digest,owner) VALUES(%s,%s)",
            (digest(token), uid),
        )
        return dict(
            token=token,
            **snapshot(
                c.execute(
                    "SELECT " + fields + " FROM flux_accounts WHERE id=%s", (uid,)
                ).fetchone()
            )
        )


@router.post("/register", status_code=201)
def register(body: Credentials, request: Request):
    return start(body, request, True)


@router.post("/login")
def login(body: Credentials, request: Request):
    return start(body, request, False)


def session(auth: HTTPAuthorizationCredentials | None = Depends(bearer)):
    if not auth:
        raise HTTPException(401, "Please sign in.")
    return digest(auth.credentials)


def lookup(c, key, lock=False):
    row = c.execute(
        "SELECT "
        + fields
        + " FROM flux_accounts JOIN flux_sessions ON owner=id WHERE digest=%s AND expires>now()"
        + (" FOR UPDATE OF flux_accounts" if lock else ""),
        (key,),
    ).fetchone()
    if not row:
        raise HTTPException(401, "Session expired. Please sign in.")
    return snapshot(row)


@router.get("")
def profile(key=Depends(session)):
    with pool.connection() as c:
        return lookup(c, key)


def admin(user=Depends(profile)):
    if not user["admin"]:
        raise HTTPException(403, "Administrator access required.")
    return user


@router.post("/logout")
def logout(key=Depends(session)):
    with pool.connection() as c:
        c.execute("DELETE FROM flux_sessions WHERE digest=%s", (key,))
    return {"ok": True}


Sku = Annotated[int, Field(strict=True, ge=0, lt=len(catalog))]


class Mutation(BaseModel):
    model_config = ConfigDict(extra="forbid")
    action: Literal["add", "remove", "save", "unsave", "checkout", "merge"]
    bag: list[Sku] = Field(default_factory=list, max_length=200)
    likes: list[Sku] = Field(default_factory=list, max_length=len(catalog))


@router.post("/change")
def change(body: Mutation, key=Depends(session)):
    with pool.connection() as c:
        user = lookup(c, key, True)
        throttle("member:" + user["id"], 120)
        bag, likes = user["bag"], user["likes"]
        if body.action in ("add", "merge"):
            bag.extend(body.bag)
        if body.action in ("remove", "checkout"):
            for i in body.bag:
                if i in bag:
                    bag.remove(i)
        if body.action in ("save", "merge"):
            likes.extend(i for i in body.likes if i not in likes)
        if body.action == "unsave":
            likes[:] = [i for i in likes if i not in body.likes]
        if len(bag) > 200 or any(bag.count(i) > 20 for i in set(bag)):
            raise HTTPException(409, "Bag limit reached. Remove items first.")
        return snapshot(
            c.execute(
                "UPDATE flux_accounts SET bag=%s,likes=%s,revision=revision+1 WHERE id=%s RETURNING "
                + fields,
                (Jsonb(bag), Jsonb(likes), user["id"]),
            ).fetchone()
        )


@router.post("/close")
def close(body: Credentials, request: Request, key=Depends(session)):
    """Allow shoppers to remove their own account after re-authentication."""
    throttle("close:" + getattr(request.state, "client_ip", request.client.host), 10)
    with slots, pool.connection() as c:
        user = lookup(c, key, True)
        throttle("member:" + user["id"], 120)
        if user["admin"] or user["username"] != body.username.lower():
            raise HTTPException(403, "Cannot close this account.")
        password = c.execute(
            "SELECT password_hash FROM flux_accounts WHERE id=%s", (user["id"],)
        ).fetchone()[0]
        try:
            hasher.verify(password, body.password.get_secret_value())
        except VerifyMismatchError:
            raise HTTPException(403, "Incorrect password.")
        c.execute("DELETE FROM flux_accounts WHERE id=%s", (user["id"],))
        return {"ok": True}
