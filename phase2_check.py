"""Read-only gateway checks. Pass the URL of an authorized Fluxora instance."""

import asyncio, sys, secrets
import httpx


async def main(origin):
    async with httpx.AsyncClient(base_url=origin, timeout=35) as client:

        async def health():
            r = await client.get(
                "/api/v1/health", params={"check": secrets.token_hex(6)}
            )
            body = r.raise_for_status().json()
            assert all(body[k] for k in ("kafka", "redis", "journalOnline", "postgres"))
            assert body["apiWorkers"] == 2, body
            assert body["sessionCache"] == "online", body
            return body["servedBy"]

        roles = set(await asyncio.gather(*(health() for _ in range(6))))
        print("Healthy upstreams:", sorted(roles))
        assert len(roles) == 2
        async with client.stream("GET", "/api/v1/market/stream") as response:
            response.raise_for_status()
            assert response.headers["content-type"].startswith("text/event-stream")
            async for line in response.aiter_lines():
                if line.startswith("data: "):
                    import json

                    state = json.loads(line[6:])
                    assert len(state["stock"]) == len(state["prices"]) == 28
                    print("Live inventory stream OK")
                    break
            else:
                raise AssertionError("No market snapshot")
        assert (await client.get("/api/v1/analytics/overview")).status_code == 401
        print("Anonymous analytics blocked")


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1]))
