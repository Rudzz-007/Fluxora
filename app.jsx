import React, {
  useState as state,
  useEffect,
  useRef,
  createContext,
  useContext,
} from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Activity,
  X,
  Plus,
  Minus,
  SlidersHorizontal,
  AudioLines,
  Camera,
  Footprints,
  Check,
  LayoutGrid,
  Info,
  ChartNoAxesColumn,
} from "lucide-react";
import P from "./catalog.json";
import Metrics, { Chart } from "./metrics";
import Viewer from "./viewer";
import {
  Box,
  UserRound,
  Scale,
  TrendingUp,
  Headphones,
  RefreshCcw,
  Layers3,
  History,
  Package,
  ChevronDown,
} from "lucide-react";
import { Account, useAccount, token, authorization, leave } from "./account";
function saved(key, base) {
  if (token && !["bag", "likes"].includes(key))
    key = sessionStorage.getItem("flux.uid") + "." + key;
  const [v, change] = state(
    () => JSON.parse(localStorage.getItem("flux." + key) || "null") ?? base,
  );
  useEffect(() => {
    localStorage.setItem("flux." + key, JSON.stringify(v));
  }, [v]);
  return [v, change];
}
import simulate from "./local";
const money = (n) => "₹" + n.toLocaleString("en-IN"),
  cats = [...new Set(P.map((p) => p[1]))],
  ids = [1, 2, 3, 4, ...P.map((_, i) => i).filter((i) => i < 1 || i > 4)],
  sid = token
    ? (sessionStorage.fluxsid ||= crypto.randomUUID())
    : localStorage.fluxsid || (localStorage.fluxsid = crypto.randomUUID()),
  origin =
    location.hostname === "fluxora-709g.onrender.com"
      ? "https://fluxora-api-g2ej.onrender.com"
      : "",
  server = Boolean(window.serverMode || origin),
  Context = createContext();
const slides = [0, 10, 3],
  titles = ["Sonic Pro", "Stride 01", "Frame S"],
  descriptions = [
    "Immersive sound. Zero distractions.",
    "Light on your feet. Built for distance.",
    "Capture every detail in motion.",
  ];
let queue = Promise.resolve();
function tilt(e) {
  const el = e.currentTarget,
    r = el.getBoundingClientRect();
  el.style.setProperty(
    "--x",
    ((e.clientX - r.left) / r.width - 0.5) * 24 + "deg",
  );
  el.style.setProperty(
    "--y",
    (0.5 - (e.clientY - r.top) / r.height) * 22 + "deg",
  );
}
function reset(e) {
  e.currentTarget.style.cssText = "";
}
function App() {
  const [online, connect] = state(!server),
    syncing = useRef(false),
    placing = useRef(false);
  const [s, set] = state(() =>
      server
        ? {
            prices: P.map((p) => p[2]),
            stock: P.map(() => 20),
            rank: ids,
            metrics: {},
            interest: {},
            demand: P.map(() => 0),
            velocity: 0,
          }
        : simulate({ kind: "sync", items: [] }),
    ),
    [slide, show] = state(0),
    [query, search] = state(""),
    [cat, filter] = state("All"),
    [panel, open] = state(""),
    [guestBag, updateBag] = saved("bag", []),
    [guestLikes, like] = saved("likes", []),
    [choice, choose] = saved("choice", []),
    [arm, group] = saved("arm", sid[0] < "8" ? "A" : "B"),
    [news, log] = saved("news", []),
    [error, warn] = state(""),
    [busy, lock] = state(false),
    [budget, limit] = saved("budget", 70000);
  const [frozen, freeze] = state(null),
    hover = useRef(),
    dialog = useRef();
  const [trace, record] = saved("trace", []),
    [orders, saveOrders] = saved("orders", []),
    [compare, pair] = saved("compare", []),
    [recent, seen] = saved("recent", []),
    [sort, sortBy] = state("Recommended"),
    [page, route] = state(location.hash.slice(1) || "store"),
    [step, next] = state(1),
    [available, toggle] = state(false);
  // All guest tabs use one reference for a given bag, including during retries.
  const guestKey = "flux.guestOrder";
  const guestRef = useRef(localStorage.getItem(guestKey));
  if (!guestRef.current) {
    guestRef.current = crypto.randomUUID();
    localStorage.setItem(guestKey, guestRef.current);
  }
  function cart(next) {
    guestRef.current = crypto.randomUUID();
    localStorage.setItem(guestKey, guestRef.current);
    localStorage.setItem("flux.bag", JSON.stringify(next));
    updateBag(next);
  }
  useEffect(() => {
    function onStorage(e) {
      if (e.key === guestKey) guestRef.current = e.newValue;
      if (e.key === "flux.bag" && JSON.stringify(guestBag) !== e.newValue)
        updateBag(JSON.parse(e.newValue || "[]"));
    }
    addEventListener("storage", onStorage);
    return () => removeEventListener("storage", onStorage);
  }, [guestBag]);
  const account = useAccount(origin, server, cart, like);
  const bag = token ? account.user?.bag || [] : guestBag,
    likes = token ? account.user?.likes || [] : guestLikes;
  const blocked = !!token && (!account.user || account.pending || busy);
  useEffect(() => {
    const navigate = () => {
      route(location.hash.slice(1) || "store");
      open("");
      freeze(null);
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", navigate);
    return () => removeEventListener("hashchange", navigate);
  }, []);
  function send(kind, items = [], total = 0) {
    const purchase = kind === "purchase";
    const guestOrder = guestRef.current;
    const pendingKey = "flux.order." + (account.user?.id || sid);
    const data = {
      sid,
      kind,
      items,
      arm,
      total,
      preferences:
        kind === "prefer"
          ? { interests: items.map((i) => P[i][1]), budget }
          : {},
    };
    queue = queue
      .then(async () => {
        let result;
        const start = performance.now();
        if (server) {
          if (purchase) {
            const prev = JSON.parse(localStorage.getItem(pendingKey) || "null");
            const revision = account.user?.revision;
            if (!token && guestOrder !== localStorage.getItem(guestKey)) {
              warn(
                "Your bag changed in another tab. Review it before ordering.",
              );
              return false;
            }
            const same =
              prev &&
              (token || prev.order_key === guestOrder) &&
              prev.revision === revision &&
              JSON.stringify(prev.items) === JSON.stringify(items);
            data.order_key = same
              ? prev.order_key
              : token
                ? crypto.randomUUID()
                : guestOrder;
            data.revision = revision;
            if (same) data.total = prev.total;
            localStorage.setItem(pendingKey, JSON.stringify(data));
          }
          const execute = () =>
            kind === "sync"
              ? fetch(
                  origin + "/api/v1/storefront?sid=" + encodeURIComponent(sid),
                  { cache: "no-store", signal: AbortSignal.timeout(90000) },
                )
              : fetch(origin + "/event", {
                  signal: AbortSignal.timeout(90000),
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    ...(purchase ? authorization : {}),
                  },
                  body: JSON.stringify(data),
                });
          let r;
          try {
            r = await execute();
          } catch (e) {
            if (!purchase) throw e;
          }
          if (purchase && (!r || [502, 503, 504].includes(r.status))) {
            await new Promise((resolve) => setTimeout(resolve, 900));
            r = await execute();
          }
          if (r.status === 401 && token) {
            leave();
            return false;
          }
          if (r.status === 429) {
            warn(
              "Too many requests. Try again in " +
                (r.headers.get("Retry-After") || 60) +
                " seconds.",
            );
            return false;
          }
          if (!r.ok) throw Error();
          result = await r.json();
          connect(true);
          if (purchase) {
            localStorage.removeItem(pendingKey);
            if (
              !token &&
              !result.error &&
              localStorage.getItem(guestKey) === guestOrder
            )
              cart([]);
            await account.reconcile(!result.error);
          }
          if (kind !== "sync") warn("");
        } else result = simulate(data);
        set((old) =>
          old.version > result.version
            ? {
                ...result,
                prices: old.prices,
                stock: old.stock,
                demand: old.demand,
                version: old.version,
              }
            : result,
        );
        const at = Date.now();
        record((old) =>
          [
            ...old,
            {
              at,
              time: new Date(at).toLocaleTimeString(),
              ms: performance.now() - start,
              velocity: result.demand.reduce((a, b) => a + b, 0),
              prices: result.prices,
              stock: [...result.stock],
              demand: result.demand,
            },
          ].slice(-100),
        );
        if (result.error) {
          warn(result.error);
          return false;
        }
        if (kind !== "sync") {
          log((n) =>
            [
              {
                kind,
                label: items.map((i) => P[i][0]).join(", ") || "No matches",
                time: new Date().toLocaleTimeString(),
              },
              ...n,
            ].slice(0, 60),
          );
          warn("");
        }
        return purchase ? { paid: data.total } : true;
      })
      .catch(() => {
        if (!purchase) connect(false);
        warn(
          kind === "purchase"
            ? "Order unconfirmed. Retry with the same bag to check the order safely."
            : "Connecting to the live store…",
        );
        return false;
      });
    return queue;
  }
  useEffect(() => {
    async function sync() {
      if (syncing.current) return;
      syncing.current = true;
      try {
        await send("sync");
      } finally {
        syncing.current = false;
      }
    }
    if (!server) {
      sync();
      const timer = setInterval(() => {
        if (!document.hidden) sync();
      }, 5000);
      return () => clearInterval(timer);
    }
    let stream,
      fallback,
      stopped = false,
      connected = false;
    function update(m) {
      if (stopped) return;
      if (m.offline) {
        connect(false);
        return;
      }
      connect(true);
      warn((old) => (old === "Connecting to the live store…" ? "" : old));
      set((old) => (old.version >= m.version ? old : { ...old, ...m }));
    }
    function begin() {
      if (document.hidden || stopped) return;
      sync();
      if (stream || !window.EventSource) return;
      stream = new EventSource(origin + "/api/v1/market/stream");
      stream.onmessage = (e) => {
        connected = true;
        update(JSON.parse(e.data));
      };
      stream.onerror = () => {
        connected = false;
        if (stream?.readyState === 2) {
          stream.close();
          stream = null;
        }
      };
    }
    function visibility() {
      if (document.hidden) {
        stream?.close();
        stream = null;
        connected = false;
      } else begin();
    }
    begin();
    let fetching = false;
    fallback = setInterval(
      async () => {
        if (document.hidden || fetching || connected) return;
        if (!stream && window.EventSource) begin();
        fetching = true;
        try {
          const r = await fetch(origin + "/api/v1/market", {
            cache: "no-store",
            signal: AbortSignal.timeout(15000),
          });
          if (!r.ok) throw Error();
          update(await r.json());
        } catch {
          connect(false);
        } finally {
          fetching = false;
        }
      },
      10000 + Math.random() * 3000,
    );
    document.addEventListener("visibilitychange", visibility);
    return () => {
      stopped = true;
      clearInterval(fallback);
      stream?.close();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (token && ["Wishlist", "Your bag"].includes(panel)) account.reconcile();
  }, [panel]);
  useEffect(() => {
    if (panel !== "") {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    } else dialog.current.close();
    clearTimeout(hover.current);
  }, [panel]);
  const matches = ids.filter((i) =>
    P[i]
      .slice(0, 4)
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  useEffect(() => {
    freeze(null);
    if (query.trim()) {
      const t = setTimeout(() => send("search", matches.slice(0, 1)), 400);
      return () => clearTimeout(t);
    }
  }, [query]);
  function view(i) {
    freeze(null);
    seen([i, ...recent.filter((x) => x !== i)].slice(0, 8));
    send("view", [i]);
    open(i);
  }
  function add(i) {
    if (bag.filter((j) => i === j).length < s.stock[i]) {
      if (token) {
        if (blocked) return;
        account.change("add", [i]).then((ok) => ok && send("cart", [i]));
        return;
      }
      cart([...bag, i]);
      send("cart", [i]);
    }
  }
  function remove(i) {
    if (token) return !blocked && account.change("remove", [i]);
    cart(bag.filter((_, j) => j !== bag.indexOf(i)));
  }
  function fav(i) {
    if (token)
      return (
        !blocked &&
        account.change(likes.includes(i) ? "unsave" : "save", [], [i])
      );
    like(likes.includes(i) ? likes.filter((j) => i !== j) : [...likes, i]);
  }
  const picked = Object.keys(s.interest).length > 0;
  let order = (
    !picked
      ? ids
      : arm === "A"
        ? [...ids].sort(
            (a, b) => (s.interest[P[b][1]] || 0) - (s.interest[P[a][1]] || 0),
          )
        : s.rank
  ).filter(
    (i) =>
      matches.includes(i) &&
      (cat === "All" || P[i][1] === cat) &&
      s.prices[i] <= budget &&
      (!available || s.stock[i] > 0),
  );
  if (sort !== "Recommended")
    order.sort((a, b) =>
      sort === "Lowest price"
        ? s.prices[a] - s.prices[b]
        : sort === "Highest price"
          ? s.prices[b] - s.prices[a]
          : s.demand[b] - s.demand[a],
    );
  function browse(c = "All") {
    freeze(null);
    filter(c);
    search("");
    location.hash = "catalog";
    open("");
    window.scrollTo(0, 0);
    if (c !== "All") send("prefer", [P.findIndex((p) => p[1] === c)]);
  }
  const featured = slides[slide],
    Icon = [AudioLines, Footprints, Camera][slide],
    total = bag.reduce((a, i) => a + s.prices[i], 0);
  function home() {
    freeze(null);
    open("");
    filter("All");
    search("");
    location.hash = "store";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const heart = (i) => (
    <button
      className="round"
      disabled={blocked}
      aria-pressed={likes.includes(i)}
      aria-label={"Save " + P[i][0]}
      onClick={() => fav(i)}
    >
      <Heart size={19} fill={likes.includes(i) ? "#ff6550" : "none"} />
    </button>
  );
  return (
    <Context.Provider value={{ s, news, arm, group }}>
      <header>
        <nav>
          <button className="brand" onClick={home}>
            <svg width="38" height="36" viewBox="0 0 38 36">
              <path d="M12 2H38L33 10H8ZM7 14H30L25 22H3ZM2 26H14L9 34H0Z" />
            </svg>
            Fluxora
          </button>

          <button className={page === "store" ? "navon" : ""} onClick={home}>
            Home
          </button>
          <button
            className={page === "catalog" ? "navon" : ""}
            onClick={() => browse()}
          >
            Shop
          </button>
          <button
            className={page === "insights" ? "navon" : ""}
            onClick={() => (location.hash = "insights")}
          >
            <Activity size={17} />
            Live insights
          </button>
          <label>
            <Search size={19} />
            <input
              placeholder="Search products..."
              value={query}
              onChange={(e) => {
                search(e.target.value);
                filter("All");
                if (page === "insights") location.hash = "catalog";
              }}
            />
            {query && (
              <button aria-label="Clear" onClick={() => search("")}>
                <X size={17} />
              </button>
            )}
          </label>
          <button
            className="action"
            aria-label="Wishlist"
            onClick={() => open("Wishlist")}
          >
            <Heart />
            {likes.length > 0 && <b>{likes.length}</b>}
          </button>
          <button
            className="action"
            aria-label="Shopping bag"
            onClick={() => open("Your bag")}
          >
            <ShoppingBag />
            <b>{bag.length}</b>
          </button>
          <button
            className="action"
            aria-label="My account and activity"
            title={account.user?.username || "Sign in or register"}
            onClick={() => open("My activity")}
          >
            <UserRound />
            {account.user && <b>{account.user.username[0].toUpperCase()}</b>}
          </button>
        </nav>
      </header>
      <main>
        {!online && !error && (
          <small role="status" style={{ marginBottom: 10 }}>
            Connecting to live prices and inventory…
          </small>
        )}
        {!panel && account.issue && <p role="alert">{account.issue}</p>}
        {error && panel === "" && <p role="alert">{error}</p>}

        {page === "insights" ? (
          server && !account.user?.admin ? (
            <section className="member">
              <h2>Administrator access required</h2>
              <p>
                {account.user
                  ? "Your account does not have access to analytics."
                  : "Sign in with an administrator account to see live insights."}
              </p>
              <button className="dark" onClick={() => open("My activity")}>
                {account.user ? "My account" : "Sign in"}
              </button>
            </section>
          ) : (
            <Metrics
              {...{ s, news, arm, group, trace, send, view, server, origin }}
            />
          )
        ) : (
          <>
            {!query && page === "store" && (
              <>
                <section
                  className={"showcase show" + slide}
                  onPointerMove={tilt}
                  onPointerLeave={reset}
                >
                  {slide === 0 ? (
                    <div className="backdrop" />
                  ) : (
                    <div className="art">
                      <div />
                      <img key={slide} src={featured + ".webp"} />
                    </div>
                  )}
                  <div className="dust">
                    {Array.from({ length: 30 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          left: 42 + ((i * 17) % 57) + "%",
                          top: ((i * 33) % 100) + "%",
                          animationDelay: -i * 0.6 + "s",
                        }}
                      />
                    ))}
                  </div>
                  <div className="message" key={slide}>
                    <div className="eyebrow">
                      <Icon size={17} />
                      {["Sonic Pro", "Aero Violet", "Frame S"][slide]} ·{" "}
                      {
                        [
                          "Wireless audio",
                          "Running shoes",
                          "Mirrorless camera",
                        ][slide]
                      }
                    </div>
                    <h1>
                      {["Sound in", "Find your", "Every shot"][slide]}
                      <br />
                      <em>{["motion.", "stride.", "counts."][slide]}</em>
                    </h1>
                    <p>{descriptions[slide]}</p>
                    <div className="ctas">
                      <button onClick={() => view(featured)}>
                        Shop now <span />
                        {money(s.prices[featured])}
                      </button>
                      {slide === 0 && (
                        <button onClick={() => open("3D studio")}>
                          <Box size={19} />
                          View in 3D
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="pips">
                    {slides.map((v, i) => (
                      <button
                        key={i}
                        aria-label={P[v][0]}
                        className={slide === i ? "current" : ""}
                        onClick={() => show(i)}
                      />
                    ))}
                  </div>
                  <div className="switch">
                    {[-1, 1].map((n) => (
                      <button
                        className="round"
                        key={n}
                        aria-label={n < 0 ? "Previous" : "Next"}
                        onClick={() => show((slide + 3 + n) % 3)}
                      >
                        {n < 0 ? <ChevronLeft /> : <ChevronRight />}
                      </button>
                    ))}
                  </div>
                </section>
                <div className="categories">
                  {[0, 1, 2, 3, 5, 9, 16].map((i) => (
                    <button key={i} onClick={() => browse(P[i][1])}>
                      <img src={i + ".webp"} />
                      {P[i][1]}
                    </button>
                  ))}
                </div>
              </>
            )}
            <div className="sectiontitle">
              <h2>
                {query
                  ? "Search results"
                  : page === "catalog"
                    ? cat === "All"
                      ? "All products"
                      : cat
                    : "Picked for you"}
                {page === "store" && !query && (
                  <Sparkles size={25} color="#7a44ee" fill="#956dff" />
                )}
              </h2>
              <div className="flex gap-3">
                <button
                  className="outlined"
                  onClick={() => {
                    next(1);
                    open("Personalize");
                  }}
                >
                  <SlidersHorizontal size={16} />
                  Personalize
                </button>
                {page === "store" && !query && (
                  <button className="see" onClick={() => browse()}>
                    View all
                  </button>
                )}
              </div>
            </div>
            {(page === "catalog" || query) && (
              <>
                <div className="tabs">
                  {["All", ...cats].map((c) => (
                    <button
                      key={c}
                      className={cat === c ? "selected" : ""}
                      onClick={() => {
                        freeze(null);
                        filter(c);
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="tools">
                  <span>{order.length} products</span>
                  <button onClick={() => toggle(!available)}>
                    {available && <Check size={15} />}In stock
                  </button>
                  <select value={sort} onChange={(e) => sortBy(e.target.value)}>
                    {[
                      "Recommended",
                      "Lowest price",
                      "Highest price",
                      "Trending",
                    ].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </>
            )}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {(frozen || order)
                .slice(0, page === "store" && !query ? 8 : 28)
                .map((i) => (
                  <article key={i}>
                    <div
                      className="photo"
                      onPointerMove={tilt}
                      onPointerLeave={(e) => {
                        reset(e);
                        clearTimeout(hover.current);
                        freeze(null);
                      }}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") freeze(order);
                        if (e.pointerType === "mouse")
                          hover.current = setTimeout(
                            () => send("hover", [i]),
                            1300,
                          );
                      }}
                    >
                      <button aria-label={P[i][0]} onClick={() => view(i)}>
                        <img src={i + ".webp"} alt={P[i][3]} />
                      </button>
                      {heart(i)}
                      <button
                        className={
                          "compare " + (compare.includes(i) ? "chosen" : "")
                        }
                        aria-label={"Compare " + P[i][0]}
                        onClick={() => {
                          if (compare.includes(i))
                            pair(compare.filter((x) => x !== i));
                          else if (compare.length < 3) pair([...compare, i]);
                          else open("Compare products");
                        }}
                      >
                        <Scale size={18} />
                      </button>
                    </div>
                    <div className="flex justify-between items-center pt-3">
                      <button className="text-left" onClick={() => view(i)}>
                        <strong>{P[i][0]}</strong>
                        <small>{P[i][1]}</small>
                      </button>
                      <button
                        className="round border"
                        disabled={
                          blocked ||
                          bag.filter((x) => x === i).length >= s.stock[i]
                        }
                        onClick={() => add(i)}
                        aria-label={"Add " + P[i][0]}
                      >
                        {bag.includes(i) ? <Check /> : <Plus />}
                      </button>
                    </div>
                    <b>{s.stock[i] ? money(s.prices[i]) : "Sold out"}</b>
                  </article>
                ))}
            </div>
            {!order.length && (
              <div className="empty">
                No products match these filters.
                <button
                  className="outlined"
                  onClick={() => {
                    limit(70000);
                    toggle(false);
                    browse();
                  }}
                >
                  Show everything
                </button>
              </div>
            )}

            {page === "store" && !query && (
              <>
                <div className="duo">
                  {[16, 11].map((i) => (
                    <button key={i} onClick={() => browse(P[i][1])}>
                      <span>
                        {i === 16 ? "Game night" : "Instant memories"}
                        <small>Explore {P[i][1]}</small>
                      </span>
                      <img src={i + ".webp"} />
                    </button>
                  ))}
                </div>
                <h2>
                  {recent.length ? "Recently viewed" : "More to discover"}
                </h2>
                <div className="queue">
                  {(recent.length ? recent : [23, 24, 17, 13, 11]).map((i) => (
                    <button key={i} onClick={() => view(i)}>
                      <img src={i + ".webp"} />
                      {P[i][0]}
                      <small>{money(s.prices[i])}</small>
                    </button>
                  ))}
                </div>
              </>
            )}
            {compare.length > 0 && (
              <button
                className="dark floatcompare"
                onClick={() => open("Compare products")}
              >
                <Scale size={17} />
                Compare ({compare.length}/3)
              </button>
            )}
          </>
        )}
        <footer>
          <b>Fluxora</b>
          <button onClick={() => browse()}>Shop all</button>
          <button onClick={() => open("My activity")}>
            {token ? "My account" : "Sign in / Register"}
          </button>
          <button onClick={() => (location.hash = "insights")}>
            Live insights
          </button>
        </footer>
      </main>
      <dialog
        className={
          panel === "3D studio" || panel === "Compare products" ? "wide" : ""
        }
        ref={dialog}
        onCancel={() => open("")}
        onClick={(e) => {
          if (e.target === dialog.current) open("");
        }}
      >
        <div className="inside" key={panel}>
          <div className="flex items-center justify-between mb-5">
            <h2>{typeof panel === "number" ? P[panel][0] : panel}</h2>
            <button
              className="round border"
              aria-label="Close"
              onClick={() => open("")}
            >
              <X />
            </button>
          </div>
          {account.issue && <p role="alert">{account.issue}</p>}
          {error && <p role="alert">{error}</p>}
          {typeof panel === "number" && (
            <>
              <div
                className="detail"
                onPointerMove={tilt}
                onPointerLeave={reset}
              >
                <img src={panel + ".webp"} />
                {heart(panel)}
              </div>
              <p>{P[panel][3]}</p>
              {panel === 0 && (
                <button className="outlined" onClick={() => open("3D studio")}>
                  <Box size={17} />
                  View in 3D
                </button>
              )}
              <h2>{money(s.prices[panel])}</h2>
              <details>
                <summary>How is this priced?</summary>
                <p>
                  {s.prices[panel] === P[panel][2]
                    ? "Currently at the base price."
                    : (s.prices[panel] > P[panel][2] ? "Above" : "Below") +
                      " base by " +
                      money(Math.abs(s.prices[panel] - P[panel][2])) +
                      "."}{" "}
                  Demand score · {s.demand[panel]}
                </p>
                Base price {money(P[panel][2])}. Demand over the last minute and
                available stock {server ? "plus market price changes " : ""}can
                adjust this by up to 10%. Your profile never affects pricing.{" "}
                {s.stock[panel]} in stock.
                <Chart
                  price
                  data={[P[panel][2], ...trace.map((t) => t.prices[panel])]}
                />
                <small>Base price and recent samples</small>
              </details>
              <button
                className="dark"
                disabled={
                  !s.stock[panel] ||
                  blocked ||
                  bag.filter((i) => i === panel).length >= s.stock[panel]
                }
                onClick={() => add(panel)}
              >
                <ShoppingBag size={18} />
                {s.stock[panel] ? "Add to bag" : "Sold out"}{" "}
                {bag.includes(panel) &&
                  " · " + bag.filter((i) => i === panel).length + " in bag"}
              </button>
              {bag.length > 0 && (
                <button
                  className="outlined mt-3"
                  onClick={() => open("Your bag")}
                >
                  View bag
                </button>
              )}
              <h3>Pairs well with</h3>
              {[...new Set([P[panel][4], ...s.rank])]
                .filter((i) => i !== panel)
                .slice(0, 3)
                .map((i) => (
                  <button className="row" key={i} onClick={() => view(i)}>
                    <img src={i + ".webp"} />
                    {P[i][0]} · {money(s.prices[i])}
                  </button>
                ))}
            </>
          )}
          {["Wishlist", "Your bag"].includes(panel) && (
            <>
              {[...new Set(panel === "Wishlist" ? likes : bag)].map((i) => (
                <div className="row" key={i}>
                  <img src={i + ".webp"} />
                  <button className="text-left flex-1" onClick={() => view(i)}>
                    {P[i][0]}
                    <small>{money(s.prices[i])}</small>
                  </button>
                  {panel === "Wishlist" ? (
                    heart(i)
                  ) : (
                    <>
                      <button disabled={blocked} onClick={() => remove(i)}>
                        <Minus size={16} />
                      </button>
                      {bag.filter((j) => j === i).length}
                      <button disabled={blocked} onClick={() => add(i)}>
                        <Plus size={16} />
                      </button>
                    </>
                  )}
                </div>
              ))}
              {panel === "Your bag" && bag.length > 0 ? (
                <>
                  <p>
                    Total <b className="float-right">{money(total)}</b>
                  </p>
                  <button
                    className="dark"
                    disabled={
                      busy ||
                      !online ||
                      blocked ||
                      bag.some(
                        (i) => bag.filter((x) => x === i).length > s.stock[i],
                      )
                    }
                    onClick={async () => {
                      if (placing.current) return;
                      placing.current = true;
                      lock(true);
                      const receipt = await send("purchase", bag, total);
                      if (receipt) {
                        saveOrders([
                          {
                            date: new Date().toLocaleString(),
                            total: receipt.paid,
                            bag,
                          },
                          ...orders,
                        ]);
                        if (!server) cart([]);
                        open("Order confirmed");
                      }
                      placing.current = false;
                      lock(false);
                    }}
                  >
                    {busy
                      ? "Confirming order…"
                      : bag.some(
                            (i) =>
                              bag.filter((x) => x === i).length > s.stock[i],
                          )
                        ? "Reduce unavailable quantities"
                        : "Place demo order"}
                  </button>
                  <small>No payment will be taken.</small>
                </>
              ) : null}
              {!(panel === "Wishlist" ? likes : bag).length && (
                <p>Nothing here yet.</p>
              )}
            </>
          )}
          {panel === "Order confirmed" && (
            <>
              <p>Your demo purchase updated inventory and recommendations.</p>
              <button className="dark" onClick={home}>
                Continue shopping
              </button>
            </>
          )}
          {panel === "Personalize" && (
            <>
              <small>Step {step} of 2</small>
              {step === 1 ? (
                <>
                  <p>What are you shopping for?</p>
                  <div className="flex flex-wrap gap-2">
                    {cats.map((c) => (
                      <button
                        key={c}
                        className={choice.includes(c) ? "dark" : "outlined"}
                        onClick={() =>
                          choose(
                            choice.includes(c)
                              ? choice.filter((x) => x !== c)
                              : [...choice, c],
                          )
                        }
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <button className="dark mt-5" onClick={() => next(2)}>
                    Next
                  </button>
                </>
              ) : (
                <>
                  <p>Maximum current price · {money(budget)}</p>
                  <input
                    type="range"
                    min="2500"
                    max="70000"
                    step="500"
                    value={budget}
                    onChange={(e) => limit(+e.target.value)}
                  />
                  <button
                    className="dark mt-5"
                    onClick={() => {
                      if (choice.length)
                        send(
                          "prefer",
                          choice.map((c) => P.findIndex((p) => p[1] === c)),
                        );
                      filter("All");
                      open("");
                    }}
                  >
                    Show my picks
                  </button>
                  <button className="mt-3" onClick={() => next(1)}>
                    Back
                  </button>
                </>
              )}
            </>
          )}

          {panel === "3D studio" && (
            <>
              <Viewer />
              <button className="dark mt-3" onClick={() => view(0)}>
                Shop Sonic Pro
              </button>
            </>
          )}
          {panel === "My activity" && (
            <>
              {server && <Account {...{ account, guestBag, guestLikes }} />}
              <button
                className="outlined"
                onClick={() => {
                  next(1);
                  open("Personalize");
                }}
              >
                Edit preferences
              </button>
              <h3>Order history</h3>
              {!orders.length && <p>No demo orders yet.</p>}
              {orders.map((o, j) => (
                <div key={j}>
                  <small>
                    {o.date} · {money(o.total)}
                  </small>
                  <p>{o.bag.map((i) => P[i][0]).join(", ")}</p>
                </div>
              ))}
              <h3>Recently viewed</h3>
              {!recent.length && <p>Open a product to add it here.</p>}
              {recent.map((i) => (
                <button key={i} className="row" onClick={() => view(i)}>
                  <img src={i + ".webp"} />
                  {P[i][0]}
                </button>
              ))}
            </>
          )}
          {panel === "Compare products" && (
            <>
              {compare.map((i) => (
                <div className="row" key={i}>
                  <img src={i + ".webp"} />
                  <button onClick={() => view(i)}>{P[i][0]}</button>
                  <span>
                    {money(s.prices[i])}
                    <small>{s.stock[i]} left</small>
                  </span>
                  <small className="flex-1">{P[i][3]}</small>
                  <button onClick={() => pair(compare.filter((x) => x !== i))}>
                    <X size={16} />
                  </button>
                </div>
              ))}
              <p>Select up to three products using the scales on each card.</p>
              <button
                className="outlined"
                onClick={() => {
                  pair([]);
                  open("");
                }}
              >
                Clear comparison
              </button>
            </>
          )}
        </div>
      </dialog>
    </Context.Provider>
  );
}

createRoot(document.getElementById("root")).render(<App />);
