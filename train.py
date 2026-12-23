"""Seed repeatable demo sessions and train CPU models."""

import json, random, torch, pandas as pd, numpy as np
from sklearn.model_selection import train_test_split
from xgboost import XGBRegressor
from torch import nn

catalog = json.load(open("catalog.json"))
random.seed(12)
torch.manual_seed(12)
torch.set_num_threads(1)


class GRU4Rec(nn.Module):
    def __init__(self):
        super().__init__()
        self.embed = nn.Embedding(len(catalog), 16)
        self.gru = nn.GRU(16, 32, batch_first=True)
        self.head = nn.Linear(32, len(catalog))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.head(self.gru(self.embed(x))[0])


def simulate():
    i = random.randrange(len(catalog))
    for _ in range(8):
        yield i
        peers = [j for j, p in enumerate(catalog) if p[1] == catalog[i][1] and j != i]
        i = random.choices(
            [
                catalog[i][4],
                random.choice(peers or [catalog[i][4]]),
                random.randrange(len(catalog)),
            ],
            [5, 3, 2],
        )[0]


if __name__ == "__main__":
    pd.DataFrame([list(simulate()) for _ in range(12500)]).rename(
        columns=str
    ).to_parquet("sessions.parquet")
    train, test = train_test_split(
        torch.tensor(pd.read_parquet("sessions.parquet").values, dtype=torch.long),
        test_size=0.2,
        random_state=12,
    )
    net = GRU4Rec()
    opt = torch.optim.Adam(net.parameters(), lr=0.012)
    for epoch in range(5):
        for batch in train.split(128):
            loss = nn.functional.cross_entropy(
                net(batch[:, :-1]).transpose(1, 2), batch[:, 1:]
            )
            opt.zero_grad()
            loss.backward()
            opt.step()
    print(
        "Synthetic top-1",
        float((net(test[:, :-1]).argmax(-1) == test[:, 1:]).float().mean()),
    )
    torch.save(net.state_dict(), "next.pt")
    rng = np.random.default_rng(12)
    x = rng.integers([0, 0, -10], [40, 21, 11], (20000, 3))
    velocity, stock, delta = x.T
    target = np.clip(
        0.48 * velocity + 0.45 * np.maximum(6 - stock, 0) + 0.45 * delta, -10, 10
    )
    tree = XGBRegressor(n_jobs=1, n_estimators=55, max_depth=4)
    tree.fit(x, target)
    tree.save_model("price.json")
    # Portable weights for CPU inference in the browser.
    export = {
        k: v.detach().numpy().round(7).tolist() for k, v in net.state_dict().items()
    }
    export["trees"] = [
        json.loads(t) for t in tree.get_booster().get_dump(dump_format="json")
    ]
    export["base"] = float(
        json.loads(tree.get_booster().save_config())["learner"]["learner_model_param"][
            "base_score"
        ].strip("[]")
    )
    from sklearn.feature_extraction.text import HashingVectorizer

    texts = [(p[1] + " ") * 3 + p[3] for p in catalog]
    vectors = (
        HashingVectorizer(n_features=384, alternate_sign=False)
        .transform(texts)
        .toarray()
    )
    if __import__("os").getenv("MINILM") == "1":
        from embedder import ProductEmbedder

        vectors = np.array([ProductEmbedder().get_embedding(t) for t in texts])
    from similarity import calculate_cosine_similarity

    export["affinity"] = [
        [round(calculate_cosine_similarity(a, b), 5) for b in vectors.tolist()]
        for a in vectors.tolist()
    ]
    json.dump(export, open("weights.json", "w"), separators=(",", ":"))
