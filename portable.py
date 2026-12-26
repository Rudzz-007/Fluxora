"""Run the exported PyTorch GRU and XGBoost trees with the standard library."""

import json, math
from functools import lru_cache

with open("weights.json") as f:
    weights = json.load(f)


def linear(name, x):
    matrix, bias = (
        ("head.weight", "head.bias")
        if name == "head"
        else (f"gru.weight_{name}_l0", f"gru.bias_{name}_l0")
    )
    return [
        b + sum(a * y for a, y in zip(row, x))
        for b, row in zip(weights[bias], weights[matrix])
    ]


def sigmoid(x):
    return 1 / (1 + math.exp(-x))


@lru_cache(maxsize=32)
def item_input(i):
    return linear("ih", weights["embed.weight"][i])


@lru_cache(maxsize=1024)
def hidden(seq):
    if not seq:
        return (0.0,) * 32
    h = list(hidden(seq[:-1]))
    x = item_input(seq[-1])
    p = linear("hh", h)
    for j, old in enumerate(h):
        r = sigmoid(x[j] + p[j])
        z = sigmoid(x[j + 32] + p[j + 32])
        h[j] = z * old + (1 - z) * math.tanh(x[j + 64] + r * p[j + 64])
    return tuple(h)


@lru_cache(maxsize=512)
def scores(seq):
    if not seq:
        return [0] * len(weights["embed.weight"])
    h = hidden(seq)
    out = [math.exp(v) for v in linear("head", h)]
    total = sum(out)
    return [v / total for v in out]


@lru_cache(maxsize=1024)
def change(demand, stock, delta):
    values = [demand, stock, delta]
    result = weights["base"]
    for node in weights["trees"]:
        while "children" in node:
            node = node["children"][
                int(values[int(node["split"][1:])] >= node["split_condition"])
            ]
        result += node["leaf"]
    return min(10, max(-10, round(result)))
