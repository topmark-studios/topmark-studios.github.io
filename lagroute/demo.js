// Demo mode for lagroute's real control page. On the portfolio nothing is
// running locally, so this replaces fetch() with a simulated lagroute: three
// relays plus the normal route, pings that wobble, a check every 10 seconds,
// route picking, the on/off button, and a game that starts once it's on. Every number here is simulated.
(() => {
  const ROUTES = [
    { name: "direct", kind: "direct", base: 112, spike: 0.18 },
    { name: "sg-relay-1", kind: "relay", base: 97, spike: 0.06 },
    { name: "sg-relay-2", kind: "relay", base: 104, spike: 0.08 },
    { name: "sg-relay-1+sg-relay-2", kind: "multipath", base: 95, spike: 0.02 },
  ];
  const RECHECK = 10; // seconds; the real app checks every minute
  const now = Date.now();
  let active = false, pinned = "", checking = false, checked = now - 3000, results = [], current = null, history = [];
  const game = { route: "sg-relay-1+sg-relay-2", since: new Date(now - 7 * 60000).toISOString() };

  const sample = r => {
    const jitter = (Math.random() - 0.5) * 10;
    const spike = Math.random() < r.spike ? 30 + Math.random() * 50 : 0;
    return Math.round(r.base + jitter + spike);
  };
  const measure = t => {
    results = ROUTES.map(r => ({ r, ms: sample(r) })).sort((a, b) => a.ms - b.ms);
    const best = results[0].r;
    if (pinned) current = ROUTES.find(r => r.name === pinned);
    else if (!current || results.find(x => x.r === best).ms + 5 < results.find(x => x.r === current).ms) current = best;
    const used = results.find(x => x.r === current), direct = results.find(x => x.r.kind === "direct");
    history.push({ t, used: used.ms, direct: direct.ms, route: current.name });
    if (history.length > 60) history.shift();
  };
  for (let i = 40; i > 0; i--) measure(now - i * 60000); // a bit of history so the chart isn't empty
  measure(checked);

  const check = () => {
    if (checking) return;
    checking = true;
    setTimeout(() => { checked = Date.now(); measure(checked); checking = false; }, 1500);
  };
  setInterval(() => active && check(), RECHECK * 1000);

  const status = () => ({
    server: "as.minemen.club:25565", address: "localhost", source: "demo (simulated)",
    active, using: current.name, checking, checked, recheck: RECHECK, pinned,
    routes: results.map(({ r, ms }) => ({ name: r.name, kind: r.kind, median: ms, best: ms - 3, ok: 5, n: 5, active: r === current })),
    history, games: active ? [game] : [],
  });

  const json = (body, code = 200) => new Response(body === null ? null : JSON.stringify(body), { status: code, headers: { "Content-Type": "application/json" } });
  window.fetch = async (url, opts = {}) => {
    const path = String(url);
    if (path.endsWith("/api/status")) return json(status());
    if (path.endsWith("/api/active")) {
      active = !!JSON.parse(opts.body || "{}").active;
      if (active) { game.since = new Date().toISOString(); check(); }
      return json(null, 204);
    }
    if (path.endsWith("/api/recheck")) { check(); return json(null, 202); }
    if (path.endsWith("/api/route")) {
      const name = JSON.parse(opts.body || "{}").route || "";
      if (name && !ROUTES.some(r => r.name === name)) return json({ error: "unknown route" }, 400);
      pinned = name;
      current = name ? ROUTES.find(r => r.name === name) : results[0].r;
      return json(null, 204);
    }
    return json({ error: "not found" }, 404);
  };

  // A ribbon so nobody mistakes this for real measurements.
  addEventListener("DOMContentLoaded", () => {
    const bar = document.createElement("div");
    bar.setAttribute("role", "note");
    bar.style.cssText = "position:sticky;top:0;z-index:10;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;padding:8px 14px;font:600 13px system-ui,'Segoe UI',sans-serif;background:#257de0;color:#fff";
    bar.innerHTML = '<span>Interactive demo · all pings are simulated · app coming soon</span>';
    document.body.prepend(bar);
  });
})();
