import uuid, random
from locust import HttpUser, task, between


class Shopper(HttpUser):
    wait_time = between(0.15, 0.35)

    def on_start(self):
        self.sid = str(uuid.uuid4())

    @task
    def browse(self):
        self.client.post(
            "/event",
            json={"kind": "view", "sid": self.sid, "items": [random.randrange(28)]},
        )
        self.client.get("/get-price")
        self.client.get(
            "/get-recommendations",
            params={"sid": self.sid},
            name="/get-recommendations",
        )
