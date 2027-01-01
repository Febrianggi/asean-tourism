// Draws Southeast Asia as SVG paths for the dashboard map. Needs: npm i world-atlas@2 topojson-client@3
// Run from the repo root: node analysis/map.mjs
import fs from "node:fs";
import { createRequire } from "node:module";
const need = createRequire(process.env.MODULES || import.meta.url);
const topo = need("world-atlas/countries-50m.json");
const { feature } = need("topojson-client");
const ids = { "096": "BN", 116: "KH", 360: "ID", 418: "LA", 458: "MY", 104: "MM", 608: "PH", 702: "SG", 764: "TH", 626: "TL", 704: "VN" };
const [W0, E0, S0, N0, K] = [91, 142, -12, 29, 20];
const pt = ([x, y]) => [(x - W0) * K, (N0 - y) * K];
const out = { w: (E0 - W0) * K, h: (N0 - S0) * K, hosts: {}, land: "" };
for (const f of feature(topo, topo.objects.countries).features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  let d = "";
  for (const poly of polys) for (const ring of poly) {
    const p = ring.map(pt), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
    const [a, b, c, e] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    if (b < -40 || a > out.w + 40 || e < -40 || c > out.h + 40 || b - a > 4000) continue;
    if ((b - a) * (e - c) < 4 && ids[f.id] !== "SG") continue;
    let last = null;
    const keep = p.filter((q) => !last || Math.hypot(q[0] - last[0], q[1] - last[1]) > 1.2 ? ((last = q), true) : false);
    if (keep.length > 2) d += "M" + keep.map((q) => q.map((v) => v.toFixed(0)).join(" ")).join("L") + "Z";
  }
  if (ids[f.id]) out.hosts[ids[f.id]] = d;
  else out.land += d;
}
fs.writeFileSync("assets/data/map.js", "window.MAP=" + JSON.stringify(out) + ";\n");
