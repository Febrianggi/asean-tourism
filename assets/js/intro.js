"use strict";
// Opening: a sheet of paper folds into a plane, flies past the name and lands in the logo. No images, about 3.6 seconds.
window.playIntro = () => {
  const el = document.getElementById("intro"), root = document.documentElement, cv = el.querySelector("canvas"), g = cv.getContext("2d"), word = el.querySelector("p");
  const spot = [...document.querySelectorAll(".brand svg")].find((s) => s.getClientRects().length), dpr = Math.min(devicePixelRatio || 1, 2);
  root.classList.add("intro"); el.classList.remove("out"); window.introOn = true; // from here finish() ends it
  const W = innerWidth, H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const clamp = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; }, part = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
  // turns p around the line through the origin with direction (x, y, z)
  const turn = ([px, py, pz], [x, y, z], a) => { const c = Math.cos(a), s = Math.sin(a), d = (px * x + py * y + pz * z) * (1 - c); return [px * c + (y * pz - z * py) * s + x * d, py * c + (z * px - x * pz) * s + y * d, pz * c + (x * py - y * px) * s + z * d]; };
  const L = 2.8, K = 0.42, c = K / L, diag = [-Math.SQRT1_2, Math.SQRT1_2, 0], n = Math.hypot(K, L), crease = [-K / n, L / n, 0];
  const keel = [[0, 0, 0], [0, L, 0], [-K, L, 0]], wing = [[0, 0, 0], [-K, L, 0], [-1, L, 0], [-1, 1, 0]], inner = [[0, 0, 0], [-1, 0, 0], [-1, c, 0]], outer = [[0, 0, 0], [-1, c, 0], [-1, 1, 0]];
  const light = [0.35, -0.5, 0.8];
  function plane(x, y, size, corner, fold, heading, tilt, roll, alpha) {
    const a = corner * Math.PI * 0.995, b = fold * 1.36, faces = [];
    for (const side of [1, -1]) for (const [pts, flap, up] of [[keel, 0, 0], [wing, 0, 1], [inner, 1, 0], [outer, 1, 1]])
      faces.push(pts.map((p) => {
        let q = flap ? turn(p, diag, -a) : p; if (flap && corner > 0.5) q = [q[0], q[1], q[2] + 0.012];
        if (up) q = turn(q, crease, b * 0.96);
        q = turn(q, [0, 1, 0], -b); q = [q[0] * side, q[1] - L / 2, q[2]];
        q = turn(q, [0, 1, 0], roll); q = turn(q, [0, 0, 1], heading); return turn(q, [1, 0, 0], tilt);
      }));
    g.globalAlpha = alpha;
    faces.map((f) => [f, f.reduce((s, p) => s + p[2], 0) / f.length]).sort((p, q) => p[1] - q[1]).forEach(([f]) => {
      const [p, q, r] = f, u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], d = Math.hypot(...m) || 1;
      const lit = Math.abs((m[0] * light[0] + m[1] * light[1] + m[2] * light[2]) / d), k = clamp(lit * 1.05);
      g.fillStyle = g.strokeStyle = `rgb(${mix(150, 255, k)},${mix(176, 252, k)},${mix(214, 250, k)})`; g.lineWidth = 0.8; g.lineJoin = "round";
      g.beginPath(); f.forEach((p, i) => { const z = 1 + p[2] * 0.06; g[i ? "lineTo" : "moveTo"](x + p[0] * size * z, y + p[1] * size * z); }); g.closePath(); g.fill(); g.stroke();
    });
    g.globalAlpha = 1;
  }
  const S = Math.min(W, H) * 0.15, cx = W / 2, cy = H * 0.44, r = word.getBoundingClientRect(), goal = spot ? spot.getBoundingClientRect() : { left: 24, top: 24, width: 28, height: 28 };
  // flight: loops from the middle to the left of the name, passes under it, then up to the logo
  const A = [cx, cy], B = [r.left - S * 1.1, H * 0.66], C = [r.right + S * 0.9, r.top + r.height * 0.3], D = [goal.left + goal.width / 2, goal.top + goal.height / 2];
  const curve = (p, q, s, e, k) => { const i = 1 - k; return [0, 1].map((j) => i ** 3 * p[j] + 3 * i * i * k * q[j] + 3 * i * k * k * s[j] + k ** 3 * e[j]); };
  const path = [[A, [cx + S * 2.4, cy - S * 2.2], [r.left - S * 2.2, cy - S * 2], B], [B, [r.left + r.width * 0.2, r.bottom + S * 0.9], [r.right - r.width * 0.15, r.bottom + S * 0.5], C], [C, [r.right + S * 3, C[1] - S * 3], [cx, D[1] - S], D]];
  const at = (u) => { const i = Math.min(2, Math.floor(u)); return curve(...path[i], u - i); };
  const END = 3600; let start = null, raf = 0, done = false;
  function finish() {
    if (done) return; done = true; cancelAnimationFrame(raf); el.classList.add("out"); setTimeout(() => { root.classList.remove("intro"); window.introOn = false; }, 380);
    removeEventListener("keydown", finish); removeEventListener("wheel", finish); el.removeEventListener("click", finish);
  }
  function frame(now) {
    start ??= now; const t = now - start; g.clearRect(0, 0, W, H);
    const corner = part(t, 350, 850), fold = part(t, 800, 1350), up = part(t, 1000, 1500), u = t < 1600 ? 0 : t < 2100 ? part(t, 1600, 2150) * 0.98 : t < 2800 ? 1 + clamp((t - 2100) / 700) * 0.999 : 2 + part(t, 2850, END) * 0.999;
    const [x, y] = at(u), [x2, y2] = at(Math.min(2.999, u + 0.02)), moving = u > 0.01, want = moving ? Math.atan2(x2 - x, -(y2 - y)) : 1.05;
    dir = dir === null ? want : dir + Math.atan2(Math.sin(want - dir), Math.cos(want - dir)) * 0.22;
    if (u > 0.05) trail.push([x, y, now]); while (trail.length && now - trail[0][2] > 900) trail.shift();
    g.setLineDash([2, 12]); g.lineCap = "round"; g.lineWidth = 3; for (let i = 1; i < trail.length; i++) { g.strokeStyle = `rgba(255,255,255,${0.7 * (1 - (now - trail[i][2]) / 900)})`; g.lineDashOffset = -i * 4; g.beginPath(); g.moveTo(...trail[i - 1]); g.lineTo(...trail[i]); g.stroke(); }
    g.setLineDash([]);
    const size = S * mix(1, 0.62, part(t, 1500, 2000)) * mix(1, 0.06, part(t, 3000, END)), bob = Math.sin(t / 170) * 5 * up * (moving ? 0.3 : 1);
    plane(x, y + bob + (1 - part(t, 0, 350)) * -H * 0.25, size, corner, fold, moving ? dir : mix(0, 1.05, up), mix(0.15, 0.95, up), mix(0, -0.35, up) + Math.sin(t / 300) * 0.06, clamp(t / 250));
    word.style.visibility = u >= 1 ? "visible" : "hidden";
    word.style.clipPath = `inset(-20% ${100 - (u >= 2 ? 1 : u >= 1 ? clamp((x + S * 0.2 - r.left) / r.width) : 0) * 100}% -30% -5%)`;
    t < END ? (raf = requestAnimationFrame(frame)) : finish();
  }
  let dir = null; const trail = [];
  word.style.visibility = "hidden"; raf = requestAnimationFrame(frame);
  addEventListener("keydown", finish); addEventListener("wheel", finish, { passive: true }); el.addEventListener("click", finish);
};
if (document.documentElement.classList.contains("intro")) Promise.race([document.fonts.ready, new Promise((ok) => setTimeout(ok, 1200))]).then(() => { if (document.documentElement.classList.contains("intro")) playIntro(); });
document.querySelector(".top .brand").addEventListener("click", () => { if (!matchMedia("(prefers-reduced-motion:reduce)").matches) playIntro(); });
