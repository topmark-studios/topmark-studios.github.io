// Demo mode for lagroute's real control page. On the portfolio nothing is
// running locally, so this replaces fetch() with a simulated lagroute, in
// either of its two modes (switch in the ribbon, ?mode=minecraft):
//  - other games: pick a game, turn it on, routes get measured;
//  - Minecraft: add "localhost" in Minecraft, with multipath as a route.
// Two relays and the normal route are re-measured every 10 seconds. Every
// number here is simulated.
(() => {
  const MC = new URLSearchParams(location.search).get("mode") === "minecraft";
  const PROFILES = [
    { id: "valve", name: "Valve", games: "Counter-Strike 2, Dota 2, Deadlock" },
    { id: "blizzard", name: "Blizzard", games: "Overwatch 2, World of Warcraft, Diablo IV, Hearthstone" },
    { id: "roblox", name: "Roblox", games: "Roblox" },
  ];
  // Simulated typical ping per route for each game.
  const BASES = {
    valve: { direct: 118, "sg-relay-1": 96, "sg-relay-2": 104 },
    blizzard: { direct: 142, "sg-relay-1": 128, "sg-relay-2": 121 },
    roblox: { direct: 165, "sg-relay-1": 149, "sg-relay-2": 157 },
    minecraft: { direct: 112, "sg-relay-1": 97, "sg-relay-2": 104, "sg-relay-1+sg-relay-2": 95 },
  };
  const ROUTES = [
    { name: "direct", kind: "direct", spike: 0.18 },
    { name: "sg-relay-1", kind: "relay", spike: 0.06 },
    { name: "sg-relay-2", kind: "relay", spike: 0.08 },
  ];
  if (MC) ROUTES.push({ name: "sg-relay-1+sg-relay-2", kind: "multipath", spike: 0.02 }); // multipath is Minecraft-only in the app
  const RECHECK = 10; // seconds; the real app checks every minute
  let game = "", active = false, problem = "", pinned = "", checking = false, checked = 0;
  let results = [], current = null, history = [], since = null;

  const sample = r => {
    const jitter = (Math.random() - 0.5) * 10;
    const spike = Math.random() < r.spike ? 30 + Math.random() * 50 : 0;
    return Math.round(BASES[game][r.name] + jitter + spike);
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
  // Picking a game: start its chart with some past checks so it isn't empty.
  const startGame = id => {
    game = id; results = []; current = null; history = [];
    if (!id) return;
    const now = Date.now();
    for (let i = 30; i > 0; i--) measure(now - i * 60000);
    checked = now; measure(now);
  };

  const check = () => {
    if (checking || !game) return;
    checking = true;
    setTimeout(() => { checked = Date.now(); measure(checked); checking = false; }, 1500);
  };
  setInterval(() => active && check(), RECHECK * 1000);
  if (MC) startGame("minecraft");

  const status = () => {
    const prof = PROFILES.find(p => p.id === game);
    const view = MC
      ? { server: "as.minemen.club:25565", address: "localhost", mode: "minecraft" }
      : { server: prof ? prof.name : "No game picked", address: "", mode: "capture", game, profiles: PROFILES };
    return {
      ...view,
      problem, source: "demo (simulated)", active, using: current ? current.name : "", checking,
      checked: game ? checked : 0, recheck: RECHECK, pinned,
      routes: results.length
        ? results.map(({ r, ms }) => ({ name: r.name, kind: r.kind, median: ms, best: ms - 3, ok: 5, n: 5, active: r === current }))
        : ROUTES.map(r => ({ name: r.name, kind: r.kind, median: -1, best: -1, ok: 0, n: 0, active: false })),
      history, games: active && since ? [{ route: current.name, since }] : [],
    };
  };

  const json = (body, code = 200) => new Response(body === null ? null : JSON.stringify(body), { status: code, headers: { "Content-Type": "application/json" } });
  const body = opts => JSON.parse(opts.body || "{}");
  window.fetch = async (url, opts = {}) => {
    const path = String(url);
    if (path.endsWith("/api/status")) return json(status());
    if (path.endsWith("/api/active")) {
      const on = !!body(opts).active;
      if (on && !game) { problem = "pick your game first"; active = false; return json(null, 204); }
      active = on; problem = "";
      since = on ? new Date().toISOString() : null;
      if (on) check();
      return json(null, 204);
    }
    if (path.endsWith("/api/game") && !MC) {
      const id = body(opts).game || "";
      if (id && !BASES[id]) return json({ error: "unknown game" }, 400);
      pinned = ""; problem = "";
      startGame(id);
      if (active) { since = id ? new Date().toISOString() : null; if (!id) active = false; }
      return json(null, 204);
    }
    if (path.endsWith("/api/recheck")) { check(); return json(null, 202); }
    if (path.endsWith("/api/route")) {
      const name = body(opts).route || "";
      if (name && !ROUTES.some(r => r.name === name)) return json({ error: "unknown route" }, 400);
      pinned = name;
      if (results.length) current = name ? ROUTES.find(r => r.name === name) : results[0].r;
      return json(null, 204);
    }
    return json({ error: "not found" }, 404);
  };

  // A ribbon so nobody mistakes this for real measurements.
  addEventListener("DOMContentLoaded", () => {
    const bar = document.createElement("div");
    bar.setAttribute("role", "note");
    bar.style.cssText = "position:sticky;top:0;z-index:10;display:flex;align-items:center;gap:10px;justify-content:center;flex-wrap:wrap;padding:8px 14px;font:600 13px system-ui,'Segoe UI',sans-serif;background:#257de0;color:#fff";
    const btn = (label, mc) => `<a href="?${mc ? "mode=minecraft" : ""}" aria-current="${MC === mc}" style="color:#fff;padding:2px 10px;border-radius:999px;text-decoration:none;border:1px solid rgba(255,255,255,.6);${MC === mc ? "background:#fff;color:#257de0" : ""}">${label}</a>`;
    bar.innerHTML = '<span>Interactive demo · all pings are simulated · app coming soon</span>' +
      `<span role="group" aria-label="Demo view" style="display:inline-flex;gap:6px">${btn("Other games", false)}${btn("Minecraft", true)}</span>`;
    document.body.prepend(bar);
  });
})();
