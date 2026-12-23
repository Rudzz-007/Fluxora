import { predict, similar, priceChange } from "./models";
let seq = [],
  saved = JSON.parse(localStorage.getItem("flux.market") || "{}");
import P from "./catalog.json";
let history = saved.history || [],
  interest = saved.interest || {},
  stock = saved.stock || P.map(() => 20),
  metrics = saved.metrics || {},
  last = saved.last || Date.now(),
  prices = saved.prices || P.map((p) => p[2]),
  previous = saved.previous;
seq = saved.seq || [];
export default function simulate({ kind, items, total, arm }) {
  const now = Date.now();
  let error = "";
  if (kind === "purchase") {
    if (items.some((i) => items.filter((j) => j === i).length > stock[i]))
      error = "Please check your quantities.";
    else if (total !== items.reduce((a, i) => a + prices[i], 0))
      error = "Review the updated total.";
    else {
      items.forEach((i) => stock[i]--);
      metrics[arm + "revenue"] = (metrics[arm + "revenue"] || 0) + total;
    }
  }
  for (let c in interest) interest[c] *= 2 ** ((last - now) / 60000);
  last = now;
  if (kind !== "sync" && !error) {
    history.push({ now, kind, items });
    items.forEach((i) => {
      let c = P[i][1];
      interest[c] =
        (interest[c] || 0) * 0.9 +
        { cart: 3, view: 1, hover: 0.2, prefer: 2, purchase: 4, search: 2 }[
          kind
        ];
      if (kind !== "prefer" && kind !== "search") {
        previous = i;
        seq = [...seq, i].slice(-16);
      }
    });
    if (["view", "cart", "purchase"].includes(kind))
      metrics[arm + kind] = (metrics[arm + kind] || 0) + 1;
  }
  history = history.filter((h) => now - h.now < 60000);
  let demand = P.map((_, i) =>
    history.reduce(
      (a, h) =>
        a +
        h.items.filter((j) => i === j).length *
          ({ view: 1, cart: 3, purchase: 5 }[h.kind] || 0),
      0,
    ),
  );

  prices = P.map((p, i) =>
    Math.round(p[2] * (1 + priceChange(demand[i], stock[i], 0) / 100)),
  );
  localStorage.setItem(
    "flux.market",
    JSON.stringify({
      seq,
      history,
      interest,
      stock,
      metrics,
      last,
      prices,
      previous,
    }),
  );
  let prob = predict(seq);
  const score = (i) =>
    prob[i] +
    0.15 * (interest[P[i][1]] || 0) +
    0.08 * similar(previous, i) -
    (i === previous ? 100 : 0);
  return {
    prices,
    stock,
    metrics: { ...metrics },
    interest: { ...interest },
    error,
    demand,
    rank: P.map((_, i) => i).sort((i, j) => score(j) - score(i)),
    velocity: history.filter((h) => h.kind === "view").length,
  };
}
