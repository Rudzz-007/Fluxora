import React, { useState, useEffect, useRef } from "react";
export const token = sessionStorage.getItem("flux.token");
export const authorization = token ? { Authorization: "Bearer " + token } : {};
export function leave() {
  sessionStorage.removeItem("flux.token");
  sessionStorage.removeItem("flux.uid");
  sessionStorage.removeItem("fluxsid");
  history.replaceState(null, "", location.pathname);
  location.reload();
}
export function useAccount(origin, server, cart, like) {
  const [user, set] = useState(null),
    [issue, alert] = useState(""),
    [pending, busy] = useState(false);
  const queue = useRef(Promise.resolve()),
    active = useRef(0);
  async function request(path = "", body) {
    const response = await fetch(origin + "/api/v1/account" + path, {
      headers: {
        ...authorization,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      method: body ? "POST" : "GET",
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(90000),
      cache: "no-store",
    });
    if (token && response.status === 401) {
      leave();
      throw Error("Session expired.");
    }
    if (!response.ok)
      throw Error(
        (await response.json().catch(() => ({}))).detail ||
          "Account unavailable. Try again.",
      );
    return response.json();
  }
  function apply(value) {
    set((old) => (old && old.revision > value.revision ? old : value));
  }
  useEffect(() => {
    if (!server || !token) return;
    let running = false;
    async function refresh() {
      if (running || document.hidden) return;
      running = true;
      try {
        apply(await request());
        alert((old) => (old.startsWith("Sync paused") ? "" : old));
      } catch {
        alert((old) => old || "Sync paused. Reconnecting…");
      } finally {
        running = false;
      }
    }
    refresh();
    let t = setInterval(refresh, 20000 + Math.random() * 5000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(t);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  function change(action, bag = [], likes = []) {
    if (!user) return Promise.resolve(false);
    active.current++;
    busy(true);
    alert("");
    queue.current = queue.current.then(async () => {
      try {
        apply(await request("/change", { action, bag, likes }));
        if (action === "merge") {
          cart([]);
          like([]);
        }
        return true;
      } catch (e) {
        alert("Change unconfirmed. Check your bag and wishlist. " + e.message);
        return false;
      } finally {
        if (!--active.current) busy(false);
      }
    });
    return queue.current;
  }
  async function reconcile(confirmed = false) {
    if (!token) return;
    if (confirmed)
      set((old) =>
        old ? { ...old, bag: [], revision: old.revision + 1 } : old,
      );
    try {
      apply(await request());
    } catch {
      alert("Sync paused. Reconnecting…");
    }
  }
  return { user, issue, pending, request, change, alert, reconcile };
}
export function Account({ account, guestBag, guestLikes }) {
  const [create, toggle] = useState(false),
    [working, wait] = useState(false);
  const { user, request, pending, change, alert } = account;
  if (token)
    return (
      <section className="member">
        {user ? (
          <>
            <strong>
              @{user.username} · {user.admin ? "Administrator" : "Shopper"}
            </strong>
            <small>
              Your bag and wishlist sync across devices. Activity below stays on
              this browser.
            </small>
            {!!(guestBag.length + guestLikes.length) && (
              <button
                className="outlined"
                disabled={pending}
                onClick={() => change("merge", guestBag, guestLikes)}
              >
                Import guest bag ({guestBag.length}) and wishlist (
                {guestLikes.length})
              </button>
            )}
            <details>
              <summary>Account ID</summary>
              <small style={{ overflowWrap: "anywhere" }}>{user.id}</small>
            </details>
          </>
        ) : (
          <p>Loading your account…</p>
        )}
        <button
          className="outlined"
          disabled={working || pending}
          onClick={async () => {
            wait(true);
            try {
              await request("/logout", {});
              leave();
            } catch {
              alert("Sign out failed. Please retry.");
              wait(false);
            }
          }}
        >
          Sign out
        </button>
      </section>
    );
  return (
    <form
      className="member"
      onSubmit={async (e) => {
        e.preventDefault();
        wait(true);
        alert("");
        try {
          const data = await request(
            create ? "/register" : "/login",
            Object.fromEntries(new FormData(e.currentTarget)),
          );
          sessionStorage.setItem("flux.token", data.token);
          sessionStorage.setItem("flux.uid", data.id);
          location.reload();
        } catch (e) {
          alert(e.message);
          wait(false);
        }
      }}
    >
      <strong>{create ? "Create your account" : "Sign in to Fluxora"}</strong>
      <small>Keep your bag and wishlist in sync on every device.</small>
      <label>
        Username
        <input
          name="username"
          autoComplete="username"
          required
          pattern="[A-Za-z0-9_]{3,32}"
          title="3–32 letters, digits or underscores"
          placeholder="3–32 letters, digits or underscores"
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete={create ? "new-password" : "current-password"}
          required
          minLength={12}
          maxLength={128}
          placeholder="At least 12 characters"
        />
      </label>
      <button className="dark" disabled={working}>
        {working ? "Please wait…" : create ? "Register" : "Sign in"}
      </button>
      <button
        type="button"
        disabled={working}
        onClick={() => {
          toggle(!create);
          alert("");
        }}
      >
        {create ? "Already registered? Sign in" : "Create an account"}
      </button>
    </form>
  );
}
