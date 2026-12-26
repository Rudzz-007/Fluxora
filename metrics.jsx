import { authorization, leave } from "./account";
import React, { useState } from "react";
import {
  Activity,
  ChartNoAxesColumn,
  Database,
  FlaskConical,
  ShieldCheck,
  Radio,
  ShoppingBag,
  Gauge,
} from "lucide-react";
import P from "./catalog.json";
export const money = (n) => "₹" + n.toLocaleString("en-IN");
export function Chart({ data, price = false }) {
  const min = price ? Math.min(...data) : 0,
    max = Math.max(...data),
    range = max - min || 1;
  const points = data.map((v, i) => [
    (i * 600) / (data.length - 1 || 1),
    140 - (126 * (v - min)) / range,
  ]);
  const path = "M" + points.map((p) => p.join(",")).join(" L");
  return (
    <div className="chart">
      <div>
        <small>{price ? money(max) : max}</small>
        <small>{price ? money(min) : 0}</small>
      </div>
      <svg viewBox="0 0 600 155" preserveAspectRatio="none">
        <defs>
          <linearGradient id="purple" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#8956ff" stopOpacity=".42" />
            <stop offset="1" stopColor="#8956ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[14, 56, 98, 140].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "h600"}
            stroke="#e5e3ed"
            strokeDasharray="5 6"
          />
        ))}
        <path d={path + " L600,150 L0,150 Z"} fill="url(#purple)" />
        <path
          d={path}
          stroke="#7743f5"
          strokeWidth="3"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
const sections = [
    "Overview",
    "Pricing",
    "Experiments",
    "Fairness",
    "Event stream",
  ],
  icons = [ChartNoAxesColumn, Database, FlaskConical, ShieldCheck, Radio];
export default function Metrics({
  s,
  news,
  arm,
  group,
  trace,
  send,
  view,
  server,
  origin = "",
}) {
  const [tab, go] = useState(0),
    [sku, select] = useState(0),
    [term, find] = useState(""),
    [run, start] = useState(false);
  const [system, measure] = useState(null);
  React.useEffect(() => {
    if (!server) return;
    const read = () =>
      fetch(origin + "/api/v1/analytics/overview", { headers: authorization })
        .then((r) => {
          if (r.status === 401) leave();
          if (r.status === 403) location.reload();
          if (!r.ok) throw Error();
          return r.json();
        })
        .then(measure)
        .catch(() => measure(null));
    read();
    const timer = setInterval(read, 5000);
    return () => clearInterval(timer);
  }, []);
  const m = server ? system?.experiments || {} : s.metrics,
    sum = (key) => Number(m["A" + key] || 0) + Number(m["B" + key] || 0);
  const p99 = [...trace].sort((a, b) => b.ms - a.ms)[
    Math.floor(trace.length * 0.01)
  ]?.ms;
  const breaches = P.filter(
    (p, i) => Math.abs(s.prices[i] - p[2]) > p[2] * 0.1 + 0.5,
  );
  const changed = P.filter((p, i) => s.prices[i] !== p[2]).length;
  const stats = [
    [Gauge, "P99 response", p99 == null ? "—" : p99.toFixed(1) + " ms"],
    [Activity, "Repriced products", changed + " / " + P.length],
    [ShoppingBag, "Demo orders", sum("purchase")],
    [ChartNoAxesColumn, "Demo revenue", money(sum("revenue"))],
  ];
  const entries = Object.entries(s.interest).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((a, b) => a + b[1], 0);
  const history = trace
    .filter((t, i) => i && trace[i - 1].prices[sku] !== t.prices[sku])
    .reverse();
  return (
    <div className="analytics">
      <div className="dashhead">
        <div>
          <small className="live">
            <i />
            {server
              ? "Apache Kafka · Redis · FastAPI"
              : "On-device inference"}{" "}
            · GRU4Rec + XGBoost
          </small>
          <h2>Live insights</h2>
        </div>
        <button
          className="dark"
          disabled={run}
          onClick={async () => {
            start(true);
            try {
              for (let i of [1, 2, 1, 1, 0, 1, 6, 2, 1, 1, 3, 1])
                await send("view", [i]);
            } finally {
              start(false);
            }
          }}
        >
          {run ? "Simulating…" : "Simulate 12 views"}
        </button>
      </div>
      <div className="subnav">
        {sections.map((name, i) => {
          let Icon = icons[i];
          return (
            <button
              key={i}
              className={i === tab ? "on" : ""}
              onClick={() => go(i)}
            >
              <Icon size={17} />
              {name}
            </button>
          );
        })}
      </div>
      <div className="stats">
        {stats.map(([Icon, label, v]) => (
          <div key={label}>
            <Icon size={20} />
            <small>{label}</small>
            <b>{v}</b>
          </div>
        ))}
      </div>
      {system && (
        <section>
          <h3>
            Apache Kafka ·{" "}
            {system.workerOnline ? "Worker online" : "Worker offline"}
          </h3>
          <small>
            {system.kafkaTopic} · Partition 0 · Last applied offset{" "}
            {system.appliedOffset}
          </small>
          <small>
            {system.activeSessions} active sessions ·{" "}
            {system.liveStreams ?? "—"} live streams · {system.repricingRate}{" "}
            changes/s · {system.kafkaLag} pending Kafka events ·{" "}
            {system.p99Latency ?? "—"} ms worker p99
          </small>
        </section>
      )}
      {tab === 0 && (
        <>
          <div className="panes">
            <section>
              <h3>Demand velocity</h3>
              <small>
                Weighted signals across all products · rolling 60 seconds
              </small>
              <Chart data={[0, ...trace.map((t) => t.velocity)]} />
              <small>
                Last {trace.length} samples · {s.velocity} views in this
                session’s last minute
              </small>
            </section>
            <section>
              <h3>Session interests</h3>
              <small>Decays by half each minute</small>
              {entries.length ? (
                entries.map(([k, v]) => (
                  <div key={k} className="my-3">
                    {k}
                    <b className="float-right">
                      {Math.round((v / total) * 100)}%
                    </b>
                    <div className="track">
                      <div style={{ width: (v / total) * 100 + "%" }} />
                    </div>
                  </div>
                ))
              ) : (
                <p>
                  Browse products or simulate views to populate your profile.
                </p>
              )}
            </section>
          </div>
          <section>
            <h3>Recommendation queue</h3>
            <small>Next products in the session model’s ranking</small>
            <div className="queue">
              {s.rank.slice(0, 5).map((i) => (
                <button key={i} onClick={() => view(i)}>
                  <img src={i + ".webp"} />
                  {P[i][0]}
                </button>
              ))}
            </div>
          </section>
        </>
      )}
      {tab === 1 && (
        <>
          <section>
            <select value={sku} onChange={(e) => select(+e.target.value)}>
              {P.map((p, i) => (
                <option key={i} value={i}>
                  {p[0]}
                </option>
              ))}
            </select>
            <h3>
              {money(s.prices[sku])} · {history.length} changes observed
            </h3>
            <Chart
              price
              data={[P[sku][2], ...trace.map((t) => t.prices[sku])]}
            />
            <small>Base price followed by sampled prices</small>
            {history.slice(0, 6).map((t) => (
              <div className="row" key={t.at}>
                {t.time} · {money(t.prices[sku])} · Demand {t.demand[sku]} ·
                Stock {t.stock[sku]}
              </div>
            ))}
          </section>
          <section>
            <input
              placeholder="Filter inventory by name"
              value={term}
              onChange={(e) => find(e.target.value)}
            />
            <div className="table">
              <table>
                <thead>
                  <tr>
                    {[
                      "Product",
                      "Stock",
                      "Demand",
                      "Base",
                      "Current",
                      "Change",
                    ].map((t) => (
                      <th key={t}>{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {P.map(
                    (p, i) =>
                      p[0].toLowerCase().includes(term.toLowerCase()) && (
                        <tr key={i}>
                          <td>
                            <button
                              onClick={() => {
                                select(i);
                                window.scrollTo(0, 0);
                              }}
                            >
                              {p[0]}
                            </button>
                          </td>
                          <td>{s.stock[i]}</td>
                          <td>{s.demand[i]}</td>
                          <td>{money(p[2])}</td>
                          <td>{money(s.prices[i])}</td>
                          <td>
                            {Math.round((100 * s.prices[i]) / p[2] - 100)}%
                          </td>
                        </tr>
                      ),
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
      {tab === 2 && (
        <>
          <div className="panes">
            {["A", "B"].map((a) => {
              let n = (k) => Number(m[a + k] || 0);
              return (
                <section key={a}>
                  <h3>
                    {a} ·{" "}
                    {a === "A" ? "Category affinity" : "Hybrid session model"}
                  </h3>
                  {["view", "cart", "purchase", "revenue"].map((k) => (
                    <div className="row" key={k}>
                      {k}
                      <b className="ml-auto">
                        {k === "revenue" ? money(n(k)) : n(k)}
                      </b>
                    </div>
                  ))}
                  <p>
                    Orders per 100 views ·{" "}
                    {n("view")
                      ? ((n("purchase") / n("view")) * 100).toFixed(1)
                      : "—"}
                  </p>
                  <button
                    className="dark"
                    onClick={() => group(a)}
                    disabled={arm === a}
                  >
                    {arm === a ? "Active variant" : "Use this variant"}
                  </button>
                </section>
              );
            })}
          </div>
          <small>
            These counts include simulated traffic and manual changes. They
            cannot establish causal lift.
          </small>
        </>
      )}
      {tab === 3 && (
        <section>
          <h3>
            {P.length - breaches.length} of {P.length} products within limits
          </h3>
          <p>
            Every SKU has a shared price across variants. The model uses demand,
            stock and market deltas. Price movement is capped at ±10% before
            rounding.
          </p>
          <div className="track">
            <div
              style={{ width: (1 - breaches.length / P.length) * 100 + "%" }}
            />
          </div>
          <p>
            {breaches.map((p) => p[0]).join(", ") ||
              "No current price cap violations."}
          </p>
          <small>
            This live check measures price bounds. The Python audit separately
            tests synthetic cohort parity.
          </small>
        </section>
      )}
      {tab === 4 && (
        <section>
          <h3>Recent activity</h3>
          <small>
            {server
              ? "Kafka backlog · " +
                (system?.kafkaLag ?? s.backlog ?? "—") +
                " entries"
              : "Local session · inference time measured on this device"}
          </small>
          {news.length ? (
            news.map((n, i) => (
              <div key={i} className="row">
                <b>{n.kind}</b> {n.label}
                <small className="ml-auto">{n.time}</small>
              </div>
            ))
          ) : (
            <p>No events yet. Try the simulation.</p>
          )}
        </section>
      )}
    </div>
  );
}
