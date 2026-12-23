"""Paired synthetic audit. Both cohorts face identical market conditions."""

import numpy as np, pandas as pd
from xgboost import XGBRegressor

tree = XGBRegressor(n_jobs=1)
tree.load_model("price.json")
rows = np.random.default_rng(34).integers([0, 0, -10], [40, 21, 11], size=(5000, 3))
frame = pd.DataFrame(np.repeat(rows, 2, axis=0), columns=["velocity", "stock", "delta"])
frame["cohort"] = np.tile([0, 1], len(rows))
frame["change"] = (
    tree.predict(frame[["velocity", "stock", "delta"]].values).clip(-10, 10).round()
)
print(frame.corr().round(4))
assert frame.change.abs().max() <= 10
assert not np.diff(frame.change.to_numpy().reshape(-1, 2)).any()
from fairness import FairnessAuditor

auditor = FairnessAuditor()
for i, (a, b) in enumerate(frame.change.to_numpy().reshape(-1, 2)):
    assert not auditor.analyze_pricing_parity(i, {"A": 100 + a, "B": 100 + b})[
        "bias_detected"
    ]
assert auditor.analyze_pricing_parity("control", {"A": 100, "B": 125})["bias_detected"]
