import torch, numpy as np, json, subprocess, tempfile
from train import GRU4Rec
from xgboost import XGBRegressor

model = GRU4Rec().eval()
model.load_state_dict(torch.load("next.pt", weights_only=True))
tree = XGBRegressor(n_jobs=1)
tree.load_model("price.json")
with tempfile.TemporaryDirectory() as tmp:
    js = tmp + "/models.cjs"
    subprocess.check_call(
        [
            "node_modules/.bin/esbuild",
            "models.js",
            "--bundle",
            "--platform=node",
            "--outfile=" + js,
        ]
    )
    rng = np.random.default_rng(7)
    seq = rng.integers(0, 28, (100, 16))
    market = rng.integers([0, 0, -10], [40, 21, 11], (1000, 3))
    cmd = (
        "const m=require('"
        + js
        + "');let [seq,rows]=JSON.parse(require('fs').readFileSync(0));console.log(JSON.stringify([seq.map(m.predict),rows.map(x=>m.priceChange(...x))]))"
    )
    rec, price = json.loads(
        subprocess.check_output(
            ["node", "-e", cmd],
            input=json.dumps([seq.tolist(), market.tolist()]).encode(),
        )
    )
    reference = model(torch.tensor(seq))[0:, -1].softmax(-1).detach().numpy()
    print("max probability difference", np.max(np.abs(rec - reference)))
    print(
        "price mismatches", sum(np.round(tree.predict(market).clip(-10, 10)) != price)
    )
    assert np.allclose(rec, reference, atol=1e-5)
    assert np.array_equal(np.round(tree.predict(market).clip(-10, 10)), price)

import portable

assert np.allclose([portable.scores(tuple(row)) for row in seq], reference, atol=1e-5)
assert np.array_equal([portable.change(*row) for row in market], price)
print("Portable model parity passed")
