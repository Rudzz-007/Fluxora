# Fluxora · Kafka edition

An interactive storefront with 28 products, seven categories, a rotatable headphone model, saved shopping activity and a live analytics workspace. Demo purchases move inventory. No money moves.

## Run the full stack

Use Docker Desktop with Linux containers or Docker Engine with Compose v2 on Linux x86-64. On Windows extract the ZIP, open PowerShell in the folder containing compose.yaml and run

```sh
docker compose up --build -d
docker compose ps -a
```

The first build installs Node packages and CPU PyTorch. Kafka uses KRaft and needs no ZooKeeper. The topic-init container should exit with code 0. When gateway is healthy, open [Fluxora](http://localhost:8000), [API docs](http://localhost:8000/docs) or [health](http://localhost:8000/api/v1/health). Only the app's loopback port is published. Use the local demo credentials only for this isolated environment. The Docker services share a single application image built by topic-init.

## Check Kafka

As an administrator, open Live insights and choose Simulate 12 views. Watch the applied offset increase as the worker processes records. The backlog can return to zero immediately. With the app running, use these commands to check a single view, inspect the broker's committed offsets and read application logs.

```sh
docker compose exec api python smoke.py
docker compose exec kafka /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server kafka:9092 --describe --group fluxora-engine-v1
docker compose logs --tail=60 kafka topic-init worker api journal
```

The smoke test records one view and can influence pricing for one minute. Run `docker compose down` to stop the stack. Named volumes retain Kafka, Redis and PostgreSQL data. This is a separate Compose project. No existing data is migrated.

## Manual startup

Use Python 3.12, CPU PyTorch, pip install -r requirements.txt, Redis on port 6381, and Apache Kafka 3.9.1 on port 9092. Set KAFKA_BOOTSTRAP_SERVERS and REDIS_URL for other addresses. Run python broker.py once. Start python engine.py and uvicorn api:app separately. Set DATABASE_URL to a PostgreSQL connection URI for the API and engine and run python journal.py with the same environment. Redis stores live state. Use one engine and one journal worker.

This demo omits shipping and payment processing. Keep the broker private. It uses plaintext and replication factor one.

## Explore

1. Open View in 3D and drag the headphones. The procedural concept model supports pause and resume.
2. Choose interests and budget under Personalize. Shop all categories, sort by demand or price, save items and compare up to three using the scales icon.
3. As an administrator, open Live insights and select Simulate 12 views. The button generates synthetic activity in this session. Watch category affinity and demand change. Inspect Stride 01 in Pricing. Wait a minute for demand to expire.
4. Switch experiment variants to compare category ranking with session ranking. The results include manual changes and synthetic views. Counts are descriptive only.
5. Place a demo order. Check My activity, inventory and experiment revenue. For a second server-side session use a separate browser profile.
6. Simulate a competitor move with `docker compose exec redis redis-cli HSET competitor_delta 0 -8`. Undo with `docker compose exec redis redis-cli HDEL competitor_delta 0`. Inputs are manually supplied percentage points.

## Architecture

The Render storefront and FastAPI root use the shared API. A standalone copy served on a different host without server mode runs a separate local simulation. Account features require the API.

React sends events to POST /event. FastAPI validates inputs, publishes to Apache Kafka and waits for the matching result. The worker updates features, applies a 60-second rolling demand window and a 60-second interest half-life, then atomically commits state, cursor, reply and optional SQL outbox. The journal projects outbox entries into PostgreSQL and removes them after commit. Price movement is capped at 10% before currency rounding. Visible tabs subscribe to a shared server-sent event stream. An HTTP snapshot fallback refreshes every 10–13 seconds during stream outages. Kafka retains events for seven days by default. The Redis ledger stream buffers SQL writes independently of Kafka.

### Ordering and recovery

The idempotent producer keys each message by session in fluxora.events.v1. One partition orders overlapping purchases across sessions. The fluxora-engine-v1 consumer group commits Kafka offsets after the Redis transaction. That transaction stores the last applied offset with the inventory and SQL outbox. Replaying an already applied offset skips its side effects. Purchases require a stable order_key. Repeat the original request with the same key after an ambiguous response. Keep Kafka and Redis volumes together. Recreating only one loses their shared checkpoint. The topic expects validated Fluxora messages only.

## Additional routes

- POST /api/v1/events and /api/v1/experiments/track accept session_id, integer sku from 0 through 27, event_type and optional variant. They return 202. Demo conversions go through the validated purchase flow.
- GET /api/v1/recommendations/personalized?session_id=example returns ranked in-stock items.
- POST /api/v1/users/onboarding accepts user_id, interests and shopping_preferences. Use the same anonymous ID for the session.
- GET /api/v1/analytics/overview reports recent worker p99, Kafka lag in records, applied offset, worker heartbeat, active sessions, changes per second and experiment counts. GET /api/v1/health checks Kafka topic metadata, Redis and the worker heartbeat.
- GET /get-price and GET /get-recommendations?sid=example expose cached results.

## Training and validation

With Node 22 and the Python dependencies installed, run npm ci, python train.py and npm run build to regenerate models and client. The compiled assets and weights are included. Training uses 12,500 synthetic sessions and 20,000 simulated market samples. Default similarity uses 384-dimensional hashed product text and cosine similarity. Set MINILM=1 after installing sentence-transformers to opt into the MiniLM download during training. This optional path was not tested.

Run npm test to compare browser and Python inference and check synthetic pricing parity. The live fairness page measures price bounds. The paired cohort audit checks identical inputs and a deliberately unequal control. These tests cannot establish real-world demographic fairness.

For disposable integration tests on Linux install pgserver, locust and redis-server in addition to the core dependencies. Set KAFKA_HOME to the extracted Apache Kafka 3.9.1 distribution with Java available, then run python integration.py. It starts isolated services on ports 19092, 19093, 6397, 55439 and 8288. Run test_api.py only with disposable state as it places a demo order.

## Local verification

The integration suite ran with Apache Kafka 3.9.1 in KRaft mode, Java 21, Redis 6.2, PostgreSQL 16, CPU PyTorch and Python 3.12. Topic creation ran twice successfully. A fresh consumer group replayed the log without changing stock or experiment counts. PostgreSQL showed one demo order. Locust recorded 1,880 requests from 12 users in 15 seconds with no failures. The event endpoint had a 70 ms p99. These results describe a local test, not production capacity.

Docker Compose v2.36.2 validated the configuration. The container build and startup require a Docker engine and remain unverified. The Compose stack uses Redis 7. Render runs a separate Docker deployment.

## Render demo service

Use cloud/Dockerfile and repository root context, with /api/v1/health as the readiness path. Only the FastAPI port is public. The single-instance Docker demo binds Apache Kafka (KRaft), Redis and any embedded PostgreSQL database to loopback. The API serves the storefront at /. The server uses portable.py to run the trained weights without loading training libraries. The local Compose layout stays available for independent services.

For durable SQL records set DATABASE_URL to a dedicated PostgreSQL database via the host's secret settings. Without it, the demo uses temporary PostgreSQL. Kafka, Redis and active sessions reset on restart. With external SQL, inventory, demo orders and purchase counters persist in PostgreSQL. Unflushed browsing events and short-lived features can be lost on interruption. Do not scale this demo horizontally. It is for simulated orders only.

## Shopper accounts and admin access

Use the profile icon to register with a username and a password of 12–128 characters. Sessions use revocable seven-day bearer tokens in sessionStorage. Closing the tab may require signing in again. The API stores Argon2id hashes and session token digests. Use HTTPS. There is no password recovery or verified email. A signed-in user can explicitly import guest items. Cart and wishlist mutations use PostgreSQL row locks and refresh on focus, on opening either panel and every 20–25 seconds while visible. Signed-in checkout clears the matching cart in the order transaction. Activity history and preferences are browser-local.

To grant access, register first, open the profile icon and copy the Account ID. Only the database owner or an authorized operator should execute the following in the Fluxora database, substituting the UUID from that profile.

```sql
UPDATE flux_accounts SET is_admin = TRUE WHERE id = 'YOUR-ACCOUNT-UUID' RETURNING username;
```

Refresh and open Live insights. Set is_admin to FALSE to revoke access. No account receives privileges on signup. The analytics endpoint checks the role on every request. Public demo events still influence the shared market.

Run python check_accounts.py with pgserver, httpx and fakeredis installed in addition to the API dependencies. It starts disposable PostgreSQL on loopback port 55439.

## Real transaction data

Daqing Chen, Online Retail, UCI Machine Learning Repository, https://doi.org/10.24432/C5BW33 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Download https://archive.ics.uci.edu/static/public/352/online+retail.zip and run python train_retail.py online+retail.zip with openpyxl installed. Only aggregate learned weights and scores ship in retail.json.

Positive-price purchases of distinct products from multi-product invoices are ordered chronologically. Fit smoothed log frequency ratios of relative price gaps within versus across invoices. A seeded split uses 14,645 earlier invoices and tests on 3,662 later ones. Pair selection accuracy is 55.52% with half credit for ties against a 50% chance baseline. This evaluates basket affinity on the source dataset. It does not measure improvement in Fluxora conversions. The server adds 0.04 times this score to recommendation ranking. GRU4Rec and XGBoost still use synthetic training data. The source lacks the inventory and competitor-price labels needed to validate pricing.

## Bounded live test

Run `python live_check.py https://YOUR-API-HOST` with httpx installed against an authorized deployment after startup. The script creates a temporary shopper, checks two sessions and admin denial, then sends 120 measured requests with up to four concurrent clients. It removes its test account on completion. Sync events affect session and latency counters. The test sends no purchases, product views or inventory changes.

On 23 December 2026 all 120 requests returned HTTP 200 and passed payload checks. End-to-end timings include network and proxy latency.

| Request | Count | Median | p95 | Maximum |
| --- | ---: | ---: | ---: | ---: |
| Prices | 40 | 240 ms | 310 ms | 2,636 ms |
| Kafka session sync | 40 | 264 ms | 930 ms | 6,744 ms |
| Account | 40 | 249 ms | 315 ms | 2,649 ms |

An earlier 36-request run also passed, with a 9,711 ms maximum for sync. These small warm-service tests exclude startup time and do not establish production capacity, checkout throughput or a sub-200 ms p99.

## Phase 1 deployment

The Render API runs one Kafka writer. Keep this service at one replica. The cloud process allows 256 concurrent tasks with a 160-stream admission threshold. These are guardrails, not capacity guarantees. Ensure the Render edge supplies the client IP. Outside Render the limiter uses the request peer. Cloud traffic has a 3,000-request IP budget per minute for writes and interactive reads, with additional session (180 events), member (120 cart changes), checkout (20 attempts per scope), and login limits. The two account pools share a total budget of six connections, alongside one order connection and the separate journal. Adjust SQL_POOL_SIZE against the database connection budget.

- GET /api/v1/storefront?sid=... loads the current market and private browser session features in one Redis pipeline. Session IDs should be random and contain no personal information.
- GET /api/v1/market/stream pushes only public prices, stock, demand and snapshot version. Updates are coalesced, with a one-element queue per listener. GET /api/v1/market provides fallback snapshots. The worker expires demand even without new events.
- POST /event purchases require a unique order_key, exact items and quoted total. Signed-in callers send the bearer token and current bag revision. PostgreSQL locks SKUs in order, validates quantities and pricing, records the order and purchase metric, and clears the matching account bag in the same transaction. Duplicate submissions scoped to the shopper or guest session return replayed=true. This is a demo checkout with no financial transaction.
- Startup seeds missing stock rows from earlier orders. Never reset the stock table on deploy. The Kafka worker publishes Redis changes after SQL commit. Browse analytics are batched in a separate PostgreSQL pipeline.

### Reproducible tests

Run only against a disposable local instance of cloud/start.py on port 10000, with fresh PostgreSQL, Kafka and Redis. Install httpx and aiohttp for the test client. Never point the inventory test at a shared store.

1. python test_phase1.py opens 100 SSE connections, runs a synchronized burst, verifies replay, stale revisions, independent throttling and a 20-way race for remaining units. It consumes test inventory.
2. python paced_load.py holds 100 streams open and sends five staggered views per shopper at five-second intervals.
3. python check_accounts.py independently tests account isolation and permissions using its own PostgreSQL instance. Stop cloud/start.py first if using its embedded PostgreSQL port.

On December 26 the local paced run delivered 500 responses with a 36 ms p95. The synchronized 300-request burst had a 2,937 ms p95. These short runs do not establish a production latency SLA or sustained 100-shopper checkout capacity.

## Phase 2 · free deployment

The Render gateway runs NGINX with least-connections balancing, no buffering on live streams, and two loopback FastAPI processes. Each process gets a three-connection SQL pool. NGINX does not opt into retrying non-idempotent requests after they have been sent upstream. The two APIs share a single ordered Kafka consumer, one PostgreSQL journal and the local no-eviction Redis instance. Process supervision can restart either API, NGINX, the journal or the consumer independently. Repeated crash loops or loss of the internal broker or Redis trigger a whole-service restart. This deployment is still a single failure domain.

SESSION_CACHE_URL points at a separate private, same-region Redis-compatible Key Value instance. It stores only disposable recommendations, recent item sequences and category affinities, using hashed session keys and a 30-minute TTL. On a local miss the API and Kafka consumer can recover this state. A cache outage triggers a 15-second local fallback before reconnecting. The managed cache contains no credentials, authorization data, stock, orders, Kafka offsets or pending journal writes. Keep those offsets local to the broker generation. Never point REDIS_URL at a shared evicting cache. PostgreSQL remains authoritative for purchases.

Use python phase2_check.py https://YOUR-API-HOST to check both upstreams, Redis, Kafka, external cache reachability, the journal, anonymous dashboard denial and SSE. The health fields apiWorkers and journalOnline are recent heartbeats. sessionCache reports online, disabled or fallback. An online cache is optional for checkout.

Docker Compose separates the gateway, two API containers, Kafka, Redis, Valkey, Postgres, journal and worker. The topic initializer exits after setup. Only the gateway publishes a loopback HTTP port. Run docker compose config --quiet before docker compose up --build -d. Use a fresh stack or drain pending legacy messages before switching. This multi-container layout has no automatic paid cloud provisioning.

A local failure drill stopped one API, the journal and the worker in succession. All 20 health checks during API recovery succeeded. Removing the disposable cache left shopping events responsive. The local 100-stream paced test completed 500 events at 20 ms p95. The synchronized burst reached 2,634 ms p95. These are short local checks only. The public service still sleeps on the Free plan.

## Phase 3 · 100-shopper performance checks

Use Python 3.12 on an isolated Linux host with Java 17, Kafka 3.9.1 (set KAFKA_HOME), PostgreSQL 15 tools, redis-server and nginx on PATH. Run as an unprivileged user. Leave DATABASE_URL unset and use a clean shell without production credentials.

```sh
python -m pip install -r cloud/requirements.txt aiohttp httpx fakeredis
python test_demand.py
python -u soak_stack.py 1800
```

The local runner creates temporary PostgreSQL, Kafka and two Redis instances. It starts the deployment gateway and both APIs. Registration and ramp-up are outside the timed window. Each of 100 signed-in shoppers holds a live stream and acts every five seconds, staggered across the group. They browse, save items, refresh their profile and check out three times. Every checkout is repeated with its original key. The test compares receipts, purchase revenue and stock against PostgreSQL and checks for pending writes. The final runner also compares the Kafka end offset with the applied checkpoint. This is a demo checkout with no payments.

For an authorized public deployment, `python -u stream_load.py https://YOUR-API-HOST 1800` opens streams in stages and reads a single market snapshot every five seconds across the group. It issues no shopping events. The four latency values are median, p95, p99 and maximum in milliseconds. Run the write workload only on disposable infrastructure.

### Results on 26 December 2026

See [aggregate measurements](performance/phase3.json). The 30-minute disposable run with the optimized engine completed 46,230 timed requests with no failures, 22.2 ms p95 overall and 55.9 ms p95 at checkout. All 300 receipts matched PostgreSQL. All 300 replay attempts were deduplicated. Inventory and revenue reconciled, and the journal finished empty.

After the startup and cache concurrency adjustments, a seven-minute local repeat completed 11,007 timed requests with 28.3 ms p95 and no failures. Kafka and the SQL journal drained. In a separate stock race only one of 20 simultaneous requests won the last unit. The synchronized 300-request burst in test_phase1.py took 938 ms at p95, above the 500 ms target. Treat high burst latency as an open constraint.

The public read test measured the preceding deployment (7deb31a). Local results exclude internet latency and Render resource limits. They cannot establish production checkout capacity or availability during a restart.

Render sustained all 100 public streams for 30 minutes. Across 360 market reads, p95 was 217 ms, p99 was 673 ms and the slowest response took 5.223 seconds.
