import w from "./weights.json";
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
function linear(name, x) {
  const b = w[name === "head" ? "head.bias" : "gru.bias_" + name + "_l0"];
  return w[name === "head" ? "head.weight" : "gru.weight_" + name + "_l0"].map(
    (row, i) => row.reduce((v, a, j) => v + a * x[j], b[i]),
  );
}
export function predict(seq) {
  let h = Array(32).fill(0);
  for (let index of seq) {
    const x = linear("ih", w["embed.weight"][index]),
      p = linear("hh", h);
    h = h.map((old, j) => {
      const r = sigmoid(x[j] + p[j]),
        z = sigmoid(x[j + 32] + p[j + 32]);
      return z * old + (1 - z) * Math.tanh(x[j + 64] + r * p[j + 64]);
    });
  }
  const e = linear("head", h).map(Math.exp),
    sum = e.reduce((a, b) => a + b);
  return e.map((v) => (seq.length ? v / sum : 0));
}
export function priceChange(demand, stock, delta) {
  const x = [demand, stock, delta];
  let price = w.base;
  for (let n of w.trees) {
    while (n.children)
      n = n.children[x[+n.split.slice(1)] < n.split_condition ? 0 : 1];
    price += n.leaf;
  }
  return Math.min(10, Math.max(-10, Math.round(price)));
}
export const similar = (i, j) => w.affinity[i]?.[j] || 0;
