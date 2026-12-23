"""Fit a relative price affinity from D. Chen, Online Retail (UCI, CC BY 4.0).
https://doi.org/10.24432/C5BW33. Run with the UCI online+retail.zip path.
"""

import sys, json, math, zipfile
from statistics import median
from collections import defaultdict, Counter
from random import Random
from openpyxl import load_workbook


def bucket(a, b):
    return min(5, int(abs(math.log2(a / b)) * 2))


if __name__ == "__main__":
    invoices = defaultdict(dict)
    with zipfile.ZipFile(sys.argv[1]).open("Online Retail.xlsx") as f:
        for inv, sku, desc, qty, date, price, *_ in load_workbook(
            f, read_only=True, data_only=True
        ).active.iter_rows(min_row=2, values_only=True):
            if (
                str(inv).isdigit()
                and str(sku)[:5].isdigit()
                and price
                and price > 0
                and qty > 0
            ):
                invoices[date, str(inv)][sku] = price
    baskets = [list(b.values()) for _, b in sorted(invoices.items()) if len(b) > 1]
    rng = Random(147)
    split = int(0.8 * len(baskets))

    def pairs(data):
        for idx, basket in enumerate(data):
            a, b = rng.sample(basket, 2)
            c = rng.choice(data[(idx + rng.randrange(1, len(data))) % len(data)])
            yield bucket(a, b), bucket(a, c)

    pos, neg = map(Counter, zip(*pairs(baskets[:split])))
    lift = [round(math.log((pos[i] + 10) / (neg[i] + 10)), 6) for i in range(6)]
    test = list(pairs(baskets[split:]))
    accuracy = sum(
        (lift[i] > lift[j]) + 0.5 * (lift[i] == lift[j]) for i, j in test
    ) / len(test)
    result = dict(
        log_lift=lift, train=split, test=len(test), pair_accuracy=round(accuracy, 5)
    )
    print(result)
    if accuracy <= 0.5:
        raise ValueError("No gain over chance")
    with open("retail.json", "w") as out:
        print(json.dumps(result), file=out)
