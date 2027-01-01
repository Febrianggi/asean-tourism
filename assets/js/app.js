"use strict";
const D = window.DATA, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const S = Object.assign({ c: "ID", metric: "arrivals", ben: "gdpShare", pass: "ID", city: 0, costc: "ID", days: 5, level: 60, rate: "", price: "food", theme: "all", pc: "all", more: false, xt: "all", xc: "all", xp: "all", gh: "ID", gc: "Bali", lh: "ID", lc: "Jakarta", lt: "all", still: false, saved: [], seen: [], rs: "most", rmore: false, rp: "", likes: ["heritage", "food"], w: { budget: 3, visa: 3, interest: 3, distance: 3 } }, JSON.parse(store.get("arrivals") || "{}"));
let lang = store.get("lang") || "id";
const L = (id, en) => (lang === "id" ? id : en);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const nf = (x, d = 0) => x.toLocaleString(lang === "id" ? "id-ID" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const big = (x) => x >= 1e9 ? nf(x / 1e9, 1) + L(" miliar", " billion") : x >= 1e6 ? nf(x / 1e6, 1) + L(" juta", " million") : nf(x);
const usd = (x) => "US$" + (x >= 1e6 ? big(x) : nf(x));
const name = (k) => D.origins[k][lang];
const icon = (k) => `<svg class="ic" viewBox="0 0 256 256" aria-hidden="true">${ICON[k]}</svg>`;
// Photos load one by one: a tile holds the place, and the file is fetched only when that tile comes into view.
const got = new Set(), wide = (h) => `assets/photos/${PHOTOS[h].file}${innerWidth <= 760 ? "-m" : ""}.webp`;
const photo = (src) => `<img ${got.has(src) ? "" : "data-"}src="${src}" alt="" draggable="false">`, poster = (h) => photo(`assets/photos/${PHOTOS[h].file}-s.webp`);
const eye = new IntersectionObserver((all) => all.forEach(({ target: e, isIntersecting }) => {
  if (!isIntersecting) return;
  eye.unobserve(e); got.add(e.dataset.src); e.classList.add("fade"); e.src = e.dataset.src; e.removeAttribute("data-src");
}), { rootMargin: "120px", scrollMargin: "120px" });
const watch = () => $$("img[data-src]:not([data-wait])").forEach((e) => eye.observe(e));
const THEMES = { heritage: ["Tempat bersejarah", "Historic places"], nature: ["Alam", "Nature"], beach: ["Pantai dan pulau", "Beaches and islands"], city: ["Kota", "Cities"], food: ["Kuliner", "Food"] };
const KINDS = { ...THEMES, spot: ["Ikonik dan spot foto", "Icons and photo spots"], fun: ["Hiburan", "Entertainment"], park: ["Taman bermain", "Theme parks"] };
const theme = (t) => L(...KINDS[t]);
// the photo of a place or dish; without one (or without its credit) the card shows an icon
const pic = (n) => { const p = PICS[n]; return p && (!p.file || CREDITS[p.p]) ? `assets/photos/${p.p || PHOTOS[p.same].file}` : null; };
const art = (n, t, full) => (pic(n) ? photo(`${pic(n)}${full ? "" : "-s"}.webp`) : `<span class="pic">${icon(t)}</span>`);
const NODATA = () => L("tidak ada data", "no data");

function visa(p, h) {
  const v = D.origins[p].visa[h];
  if (v == null) return { k: -1, t: L("Negara sendiri", "Home country") };
  if (/^\d+$/.test(v)) return { k: 0, t: L(`Bebas visa ${v} hari`, `Visa free, ${v} days`) };
  return { "visa free": { k: 0, t: L("Bebas visa", "Visa free") }, "visa on arrival": { k: 1, t: L("Visa saat tiba", "Visa on arrival") }, "e-visa": { k: 2, t: L("Visa online", "E-visa") }, eta: { k: 2, t: L("Izin online (eTA)", "Online permit (eTA)") }, "visa required": { k: 3, t: L("Urus visa dulu", "Visa before travel") }, "no admission": { k: 3, t: L("Tidak diizinkan masuk", "No admission") } }[v];
}
const bars = (rows, max = Math.max(...rows.map((r) => r.v ?? 0))) => `<div class="bars">${rows.map((r) => `<div class="b ${r.v == null ? "no" : ""} ${r.hi ? "hi" : ""}"><span>${esc(r.l)}${r.s ? `<small>${esc(r.s)}</small>` : ""}</span><span><i style="width:${((r.v ?? 0) / max) * 100}%"></i></span><span>${r.v == null ? NODATA() : r.t}</span></div>`).join("")}</div>`;
const sorted = (f) => D.hosts.slice().sort((a, b) => (f(b) ?? -1) - (f(a) ?? -1));
const opts = (list, cur) => list.map(([v, t]) => `<option value="${v}"${String(v) === String(cur) ? " selected" : ""}>${esc(t)}</option>`).join("");
const hostOpts = (cur) => opts(D.hosts.map((h) => [h, name(h)]).sort((a, b) => a[1].localeCompare(b[1])), cur);
const passOpts = (cur) => opts(Object.keys(D.origins).map((o) => [o, name(o)]).sort((a, b) => a[1].localeCompare(b[1])), cur);
const pick = (key, label, html) => `<div class="pick"><label for="f-${key}">${label}</label><select id="f-${key}" data-key="${key}">${html}</select></div>`;
const chip = (key, val, label, on, ic) => `<button class="chip" id="c-${key}-${val}" data-set="${key}" data-val="${val}" aria-pressed="${on}">${ic ? icon(ic) : ""}${label}</button>`;
const BANNER = { reviews: "TH", explore: "PH", plan: "beach", local: "ID", benefits: "TH", access: "SG", cost: "food", places: "beach", interest: "heritage", match: "VN", method: "nature" };
const head = (t, p) => { const k = BANNER[location.hash.slice(1)] || S.c; return `<header class="head"><img src="${wide(k)}" alt=""><div><h1>${t}</h1><p>${p}</p></div><small>${esc(PHOTOS[k][lang])}</small></header>`; };
const last = (h) => D.countries[h].arrivals.at(-1);

const METRIC = {
  arrivals: { t: () => L("Kunjungan 2025", "Visits in 2025"), f: last, s: big, n: () => L("Wisatawan internasional menurut ASEANstats. Malaysia juga menghitung pengunjung yang pulang di hari yang sama.", "International visitors, from ASEANstats. Malaysia also counts visitors who leave the same day.") },
  receipts: { t: () => L("Uang masuk 2025", "Receipts in 2025"), f: (h) => D.countries[h].receipts, s: usd, n: () => L("Belanja wisatawan asing di negara tersebut, menurut Bank Dunia.", "What foreign visitors spent in the country, from the World Bank.") },
  gdpShare: { t: () => L("Setara PDB", "Relative to GDP"), f: (h) => D.countries[h].gdpShare, s: (x) => nf(x, 1) + "%", n: () => L("Belanja wisatawan asing dibanding ukuran ekonomi negara. Makin besar, makin bergantung pada wisatawan.", "Foreign visitor spending compared with the size of the economy. A higher share means more dependence on visitors.") },
  perVisitor: { t: () => L("Belanja per kunjungan", "Spending per visit"), f: (h) => D.countries[h].perVisitor, s: usd, n: () => L("Uang masuk dibagi jumlah kunjungan. Angka Malaysia rendah karena pengunjung harian ikut dihitung.", "Receipts divided by visits. Malaysia is low because same-day visitors are counted.") },
  recovery: { t: () => L("Dibanding 2019", "Compared with 2019"), f: (h) => D.countries[h].recovery, s: (x) => nf(x) + "%", n: () => L("100% berarti kunjungan 2025 sama dengan 2019, sebelum pandemi. Cara hitung Malaysia dan Brunei berubah, jadi keduanya tidak bisa dibandingkan langsung.", "100% means 2025 visits match 2019, before the pandemic. Malaysia and Brunei changed how they count, so those two are not directly comparable.") },
};
const PIN = { ID: [113.5, -1], TH: [101, 15.6], VN: [108.2, 14], MY: [102.3, 4.2], SG: [103.8, 1.3], PH: [122.5, 12.5], KH: [104.9, 12.6], LA: [102.6, 19.2], MM: [95.9, 21], BN: [114.7, 4.6], TL: [125.9, -8.8] };

// reviews
const add = (a) => a.reduce((x, y) => x + y, 0), mean = (a) => add(a.map((x, i) => x * (i + 1))) / add(a), low = (r) => (r[4][0] + r[4][1]) / add(r[4]);
const WHO = { solo: 0, couples: 1, family: 2, friends: 3 }, by = (i) => (a, b) => b[5][i] / add(b[5]) - a[5][i] / add(a[5]);
const SORT = { most: [["Paling banyak diulas", "Most reviewed"], (a, b) => add(b[4]) - add(a[4])], best: [["Nilai tertinggi", "Highest rating"], (a, b) => mean(b[4]) - mean(a[4])], worst: [["Paling banyak yang kecewa", "Most low ratings"], (a, b) => low(b) - low(a)], family: [["Paling sering bersama keluarga", "Most visited with family"], by(2)], couples: [["Paling sering bersama pasangan", "Most visited as a couple"], by(1)], friends: [["Paling sering bersama teman", "Most visited with friends"], by(3)], solo: [["Paling sering sendiri", "Most visited alone"], by(0)] };
const TOPIC = { clean: ["Kebersihan", "Cleanliness"], money: ["Tiket, parkir, dan harga", "Tickets, parking and prices"], view: ["Pemandangan", "The view"], family: ["Keluarga dan anak", "Family and children"], shade: ["Teduh dan sejuk", "Shade and cool air"], facility: ["Toilet dan fasilitas", "Toilets and facilities"], access: ["Jalan menuju lokasi", "The road there"], food: ["Makanan dan warung", "Food and stalls"], care: ["Perawatan tempat", "Upkeep"], staff: ["Petugas dan pelayanan", "Staff and service"] };
const query = (g) => encodeURIComponent(`${g.n} ${D.origins[g.h].en}`), live = (g) => `<a class="btn" href="https://www.google.com/maps/search/?api=1&query=${query(g)}">${icon("star")}Google Maps</a><a class="btn line" href="https://www.tripadvisor.com/Search?q=${query(g)}">${icon("reviews")}TripAdvisor</a>`;
// guide entries that have their own row in the Thai review table
const RATED = { "Phi Phi Islands": "Maya Bay", "Ayutthaya Historical Park": "Historic City of Ayutthaya" };

// travel guide
const span = (a, b, u) => { const f = (x) => nf(x, x % 1 ? (u === "US$" ? +(x < 10) : x < 100 ? 2 : 0) : 0); return a === b ? (a ? u + f(a) : L("Gratis", "Free")) : `${u}${f(a)} ${L("sampai", "to")} ${f(b)}`; };
// residents often pay less: the ticket shown follows the chosen passport
const fee = (g) => (g.l && g.h === S.pass ? g.l : g.p), inUsd = (g, k, p = fee(g)) => p[k] / GUIDE.rates[p[2]], price = (g) => g.p ? span(inUsd(g, 0), inUsd(g, 1), "US$") : L("Harga belum ada", "No price yet");
const card = (g) => `<button class="pc" id="g-${GUIDE.items.indexOf(g)}" data-open="${esc(g.n)}">${art(g.n, g.t)}<div><small>${name(g.h)}, ${theme(g.t).toLowerCase()}</small><strong>${esc(g.n)}</strong><p>${esc(L(...g.s))}</p><b${g.p ? "" : ' class="mute"'}>${price(g)}</b></div>${S.saved.includes(g.n) ? `<span class="kept">${icon("saved")}<span class="sr">${L("Tersimpan", "Saved")}</span></span>` : ""}</button>`;
// city guide: every entry belongs to a hub, dishes without one are found all over the country
let HUB;
const hubName = (k) => L(...HUB[k][1]), hubs = (h) => Object.keys(HUB).filter((k) => HUB[k][0] === h), own = (k) => order.filter((g) => g.c === k);
const KIND = { food: [["food"], "Kuliner", "Food"], see: [["heritage", "nature", "beach", "city"], "Destinasi", "Places to see"], fun: [["fun"], "Hiburan", "Entertainment"], park: [["park"], "Taman bermain", "Theme parks and parks"], spot: [["spot"], "Spot foto", "Photo spots"] };
const face = (k) => GUIDE.items.find((g) => g.n === k) || GUIDE.items.find((g) => g.c === k && g.t === "city" && pic(g.n)) || GUIDE.items.find((g) => g.c === k && pic(g.n)) || GUIDE.items.find((g) => g.c === k);
const km = (a, b) => { const [p, q, r, s] = [HUB[a][2], HUB[a][3], HUB[b][2], HUB[b][3]].map((x) => (x * Math.PI) / 180); return 12742 * Math.asin(Math.sqrt(Math.sin((r - p) / 2) ** 2 + Math.cos(p) * Math.cos(r) * Math.sin((s - q) / 2) ** 2)); };
function advice(k) {
  let mine = own(k).filter((g) => g.n !== k); if (!mine.some((g) => KIND.see[0].includes(g.t))) mine = own(k); // a place like Boracay is its own sight
  const h = HUB[k][0], out = {};
  for (const [id, [types]] of Object.entries(KIND)) {
    const here = mine.filter((g) => types.includes(g.t)), all = id === "food" ? [...here, ...order.filter((g) => g.h === h && g.t === "food" && !g.c)] : here;
    const near = all.length ? null : order.filter((g) => g.h === h && g.c && g.c !== k && types.includes(g.t) && g.n !== g.c).map((g) => [km(k, g.c), g]).sort((a, b) => a[0] - b[0])[0];
    out[id] = { all, near };
  }
  // one day: two places that do not need a full day, a dish at noon and in the evening a show or another dish
  const day = (l) => l.filter((g) => !g.d), see = day([...out.see.all, ...out.spot.all].filter((g) => g.t !== "city")), walk = see[0] ? [see[0], see.slice(1).find((g) => g.t !== see[0].t) || see[1]] : [], [eat, eat2] = out.food.all;
  out.day = [[L("Pagi", "Morning"), walk[0]], [L("Makan siang", "Lunch"), eat], [L("Sore", "Afternoon"), walk[1]], [L("Malam", "Evening"), day(out.fun.all)[0] || eat2]].filter((x) => x[1]);
  return out;
}
let order = [], seen12 = 12;
// unseen items come first, and neighbours come from different countries
function mix() {
  const pool = GUIDE.items.map((g) => [S.seen.includes(g.n) + Math.random() * 0.99, g]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); order = [];
  while (pool.length) { const last = order.slice(-3), i = pool.slice(0, 20).findIndex((g) => !last.some((x) => x.h === g.h) && order.at(-1)?.t !== g.t); order.push(...pool.splice(Math.max(i, 0), 1)); }
}
const found = () => order.filter((g) => (S.xt === "all" || g.t === S.xt) && (S.xc === "all" || g.h === S.xc) && (S.xp === "all" || (g.p && inUsd(g, 1) <= +S.xp)));
function open(n) {
  const g = GUIDE.items.find((x) => x.n === n), d = $("#dlg"), kept = S.saved.includes(n), p = fee(g), src = p && GUIDE.sources[p[5]], other = g.l && (p === g.l ? g.p : g.l), c = CREDITS[PICS[n]?.p], rate = +S.rate;
  const rated = REVIEWS.thai.find((r) => r[0] === RATED[n]), near = order.filter((x) => x !== g && x.t === g.t && x.h !== g.h).slice(0, 3);
  d.innerHTML = `<div class="shot">${art(n, g.t, true)}<button class="tool" id="shut" data-shut aria-label="${L("Tutup", "Close")}">${icon("x")}</button></div><div class="tell"><p class="mute">${[theme(g.t), L(...g.a), name(g.h)].filter((x, i, a) => x && a.indexOf(x) === i).join(", ")}</p><h2 id="dt">${esc(n)}</h2><p class="story">${esc(L(...g.s))}</p>
    <dl class="facts">${g.p ? `<div><dt>${L("Perkiraan biaya", "Estimated cost")}</dt><dd>${price(g)}${p[1] && p[2] !== "USD" ? `<br><span class="small mute">${span(p[0], p[1], p[2] + " ")}</span>` : ""}${rate > 0 && p[1] ? `<br><span class="small mute">${span(inUsd(g, 0) * rate, inUsd(g, 1) * rate, L("Rp", ""))}</span>` : ""}</dd></div><div><dt>${L("Untuk", "Covers")}</dt><dd>${esc(L(p[3], p[4]))}</dd></div>${other ? `<div><dt>${other === g.l ? L(`Tarif warga ${name(g.h)}`, `For residents of ${name(g.h)}`) : L("Tarif turis asing", "For foreign visitors")}</dt><dd>${span(other[0], other[1], other[2] + " ")}</dd></div>` : ""}<div><dt>${L("Sumber harga", "Price source")}</dt><dd><a href="${esc(src[1])}">${esc(src[0])}</a></dd></div>` : `<div><dt>${L("Perkiraan biaya", "Estimated cost")}</dt><dd>${L("Belum ada sumber harga", "No sourced price yet")}</dd></div>`}${rated ? `<div><dt>${L("Ulasan TripAdvisor", "TripAdvisor reviews")}</dt><dd><a href="${esc(rated[3])}">${esc(rated[0])}</a><br>${nf(mean(rated[4]), 2)} ${L("dari", "from")} ${nf(add(rated[4]))} ${L("ulasan", "reviews")}</dd></div>` : ""}</dl>
    <div class="acts"><button class="btn" id="keep" data-keep="${esc(n)}" aria-pressed="${kept}">${icon(kept ? "saved" : "save")}${kept ? L("Hapus dari rencana", "Remove from trip") : L("Simpan ke rencana", "Save to trip")}</button></div><h3>${L("Baca ulasan dan lihat peta", "Read reviews and see the map")}</h3><div class="acts">${live(g)}</div>
    ${g.c ? `<button class="btn line" id="tocity" data-go="plan" data-set="gc" data-val="${esc(g.c)}">${icon("plan")}${L(`Saran lain di ${esc(hubName(g.c))}`, `More ideas in ${esc(hubName(g.c))}`)}</button>` : ""}<h3>${L("Kalau suka ini, coba juga", "If you like this, try")}</h3><div class="seg">${near.map((x) => `<button class="chip" data-open="${esc(x.n)}">${esc(x.n)}, ${name(x.h)}</button>`).join("")}</div>${c ? `<p class="small mute">${L("Foto", "Photo")}: <a href="${esc(c.page)}">${esc(c.by)}</a>, ${esc(c.lic)}</p>` : ""}</div>`;
  if (!d.open) d.showModal(); d.scrollTop = 0; watch();
}

const VIEW = {
  overview: { ic: "home", n: () => L("Ringkasan", "Overview"), html() {
    const m = METRIC[S.metric], vals = D.hosts.map(m.f).filter((x) => x != null), mx = Math.max(...vals), c = D.countries[S.c], a = D.asean;
    const fill = (h) => m.f(h) == null ? "" : `style="fill:color-mix(in srgb,var(--bar) ${Math.round(18 + 82 * Math.sqrt(m.f(h) / mx))}%,var(--card))"`;
    return head(L("Pariwisata ASEAN dalam satu layar", "ASEAN tourism at a glance"), L("Pilih negara dari foto atau peta untuk melihat rinciannya.", "Choose a country from the photos or the map to see its details.")) + `<div class="grid">
    <dl class="kpis"><div><dd>${big(a.at(-1))}</dd><dt>${L("kunjungan pada 2025", "visits in 2025")}</dt></div><div><dd>${nf(((a.at(-1) - last("MY")) / (a[7] - D.countries.MY.arrivals[7])) * 100)}%</dd><dt>${L("dari jumlah 2019, tanpa Malaysia yang mengubah cara hitung", "of the 2019 level, leaving out Malaysia, which changed how it counts")}</dt></div><div><dd>${nf(9.7, 1)}%</dd><dt>${L("PDB ASEAN dari perjalanan dan wisata, 2024", "of ASEAN GDP from travel and tourism, 2024")}</dt></div><div><dd>${L("42 juta", "42 million")}</dd><dt>${L("pekerjaan, 2024", "jobs, 2024")}</dt></div></dl>
    <div class="strip" role="group" aria-label="${L("Pilih negara", "Choose a country")}">${sorted(last).map((h) => `<button class="poster" id="p-${h}" data-set="c" data-val="${h}" aria-pressed="${h === S.c}">${poster(h)}<span>${name(h)}</span></button>`).join("")}</div>
    <section class="card s7 map"><div class="bar-head"><div><h2>${m.t()}</h2><p>${m.n()}</p></div>${pick("metric", L("Warnai peta menurut", "Colour the map by"), opts(Object.entries(METRIC).map(([k, v]) => [k, v.t()]), S.metric))}</div>
      <svg viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-label="${L("Peta Asia Tenggara", "Map of Southeast Asia")}: ${esc(m.t())}"><path class="land" d="${MAP.land}"/>${D.hosts.map((h) => `<path class="h ${m.f(h) == null ? "none" : ""} ${h === S.c ? "on" : ""}" ${fill(h)} d="${MAP.hosts[h]}" data-set="c" data-val="${h}"/>`).join("")}${D.hosts.map((h) => { const [x, y] = [(PIN[h][0] - 91) * 20, (29 - PIN[h][1]) * 20]; return `<g class="pin ${h === S.c ? "on" : ""}" data-set="c" data-val="${h}"><circle cx="${x}" cy="${y}" r="7"/><text x="${x + 13}" y="${y + 7}">${name(h)}</text></g>`; }).join("")}</svg>
      <div class="scale"><span>${m.s(Math.min(...vals))}</span><i></i><span>${m.s(mx)}</span></div></section>
    <section class="card s5 detail"><figure>${photo(wide(S.c))}<figcaption>${esc(PHOTOS[S.c][lang])}</figcaption></figure><div><h2>${name(S.c)}</h2><dl class="facts">${[[L("Kunjungan 2025", "Visits in 2025"), big(last(S.c))], [L("Uang masuk", "Receipts"), c.receipts ? usd(c.receipts) : NODATA()], [L("Setara PDB", "Relative to GDP"), c.gdpShare ? nf(c.gdpShare, 1) + "%" : NODATA()], [L("Pengunjung terbanyak dari", "Most visitors from"), `${name(c.top[0][0])}, ${nf(c.top[0][2], 1)}%`], [L("Biaya resmi per hari", "Official daily rate"), usd(c.median)], [L("Paling banyak dicari", "Most looked up"), esc(c.places[0][0])]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl><button class="btn" data-go="places" data-set="pc" data-val="${S.c}">${L("Lihat tempatnya", "See its places")}</button></div></section>
    <section class="card chart"><div class="bar-head"><div><h2>${L("Kunjungan ke", "Visits to")} ${name(S.c)}, ${D.years[c.arrivals.findIndex((n) => n != null)]}${"\u2013"}2025</h2><p>${L("Geser kursor atau jari di grafik untuk membaca tiap tahun.", "Move over the chart to read each year.")}</p></div><p class="read" id="read"></p></div><svg id="line" tabindex="0" role="img" aria-label="${L("Grafik garis kunjungan per tahun", "Line chart of visits per year")}"></svg></section></div>`;
  }, after: line },

  explore: { ic: "explore", n: () => L("Jelajah", "Explore"), html() {
    const saved = GUIDE.items.filter((g) => S.saved.includes(g.n)), all = found(), shown = all.slice(0, seen12), rate = +S.rate;
    const once = saved.filter((g, i) => g.p && saved.findIndex((x) => x.p && x.h === g.h && x.p[4] === g.p[4] && /pass$/.test(g.p[4])) in { [i]: 1, "-1": 1 }), sum = (k) => once.reduce((t, g) => t + inUsd(g, k), 0);
    return head(L("Mau ke mana dan makan apa?", "Where to go and what to eat"), L(`${GUIDE.items.length} tempat, makanan, hiburan, dan spot foto di sebelas negara, lengkap dengan ceritanya dan perkiraan biaya. Acak untuk menemukan yang belum pernah kamu lihat.`, `${GUIDE.items.length} places, dishes, shows and photo spots in eleven countries, each with its story and an estimated cost. Shuffle to find ones you have not seen yet.`)) + `<div class="grid">
    ${saved.length ? `<section class="card trip"><div><h2>${L("Rencana perjalananmu", "Your trip list")}</h2><div class="seg">${saved.map((g) => `<button class="chip" data-open="${esc(g.n)}">${icon(g.t)}${esc(g.n)}</button>`).join("")}</div></div><div><p class="mute">${L(`Perkiraan untuk ${saved.length} pilihan, per orang`, `Estimate for ${saved.length} ${saved.length > 1 ? "picks" : "pick"}, per person`)}</p><p class="total">${once.length ? span(sum(0), sum(1), "US$") : NODATA()}</p>${rate > 0 && once.length ? `<p><b>${span(sum(0) * rate, sum(1) * rate, L("Rp", ""))}</b></p>` : ""}<p class="small mute">${L("Hanya tiket dan makanan yang ada harganya.", "Only tickets and dishes with a known price.")}${saved.some((g) => !g.p) ? " " + L(`${saved.filter((g) => !g.p).length} pilihan belum punya harga.`, `${saved.filter((g) => !g.p).length} without a price.`) : ""} <a href="#cost">${L("Hitung hotel dan makan harian", "Estimate hotel and daily meals")}</a></p></div></section>` : ""}
    <section class="card"><span class="lab">${L("Jenis", "Type")}</span><div class="seg">${chip("xt", "all", L("Semua", "All"), S.xt === "all")}${Object.keys(KINDS).map((t) => chip("xt", t, theme(t), S.xt === t, t)).join("")}</div>
      <div class="xf">${pick("xc", L("Negara", "Country"), `<option value="all">${L("Semua negara", "All countries")}</option>` + hostOpts(S.xc))}${pick("xp", L("Biaya per orang", "Cost per person"), [["all", L("Berapa saja", "Any")], ["5", L("Sampai US$5", "Up to US$5")], ["10", L("Sampai US$10", "Up to US$10")], ["25", L("Sampai US$25", "Up to US$25")]].map(([v, t]) => `<option value="${v}"${S.xp === v ? " selected" : ""}>${t}</option>`).join(""))}<button class="btn" id="mix" data-mix>${icon("shuffle")}${L("Acak lagi", "Shuffle")}</button></div><p class="small mute" role="status">${L(`${all.length} pilihan cocok`, `${all.length} ${all.length === 1 ? "match" : "matches"}`)}</p></section>
    ${shown.length ? `<div class="pcs">${shown.map(card).join("")}</div>` : `<p class="card">${L("Belum ada yang cocok. Coba naikkan biaya atau pilih jenis lain.", "Nothing matches. Raise the cost or choose another type.")}</p>`}
    ${all.length > shown.length ? `<button class="btn all" id="next12" data-next>${L("Tampilkan 12 lagi", "Show 12 more")}</button>` : ""}</div>`;
  } },

  plan: { ic: "plan", n: () => L("Saran kota", "City guide"), html() {
    if (!HUB[S.gc] || HUB[S.gc][0] !== S.gh) S.gc = hubs(S.gh)[0];
    const k = S.gc, A = advice(k), f = face(k), rate = D.countries[S.gh].posts.find((p) => p[0] === HUB[k][5]), v = visa(S.pass, S.gh), paid = A.day.map((x) => x[1]).filter((g) => g.p), sum = (i) => paid.reduce((t, g) => t + inUsd(g, i), 0), kept = A.day.every((x) => S.saved.includes(x[1].n));
    return head(L("Mau ke kota mana?", "Which city are you going to?"), L("Pilih tujuan, lalu lihat saran kuliner, destinasi, hiburan, taman bermain, dan spot fotonya.", "Choose a destination to get ideas for food, sights, entertainment, theme parks and photo spots.")) + `<div class="grid">
    <section class="card"><div class="xf" style="margin-top:0">${pick("gh", L("Negara", "Country"), hostOpts(S.gh))}${pick("gc", L("Kota atau daerah", "City or area"), opts(hubs(S.gh).map((x) => [x, hubName(x)]).sort((a, b) => a[1].localeCompare(b[1])), k))}<button class="btn" id="mix" data-mix>${icon("shuffle")}${L("Saran lain", "Other ideas")}</button></div></section>
    <div class="strip hubs" role="group" aria-label="${L("Pilih kota atau daerah", "Choose a city or area")}">${hubs(S.gh).map((x) => `<button class="poster" id="u-${hubs(S.gh).indexOf(x)}" data-set="gc" data-val="${esc(x)}" aria-pressed="${x === k}">${art(face(x).n, face(x).t)}<span>${esc(hubName(x))}</span></button>`).join("")}</div>
    <section class="card s7 detail city"><figure>${art(f.n, f.t, true)}${f.n === k ? "" : `<figcaption>${esc(f.n)}</figcaption>`}</figure><div><h2>${esc(hubName(k))}</h2><p>${esc(L(...f.s))}</p><dl class="facts">${[[L("Hotel dan makan per hari, tarif pemerintah AS", "Hotel and meals per day, US government rate"), rate ? usd(rate[1] + rate[2]) : `${usd(D.countries[S.gh].median)} ${L("(nilai tengah negara)", "(country median)")}`], [S.pass === S.gh ? L("Dokumen perjalanan", "Travel document") : L(`Masuk dengan paspor ${name(S.pass)}`, `Entry with a passport from ${name(S.pass)}`), S.pass === S.gh ? L("Cukup KTP atau kartu identitas", "A national ID card is enough") : v.t]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></section>
    <section class="card s5 day"><h2>${L("Contoh satu hari", "A sample day")}</h2>${A.day.length > 1 ? "" : `<p>${L("Pilihannya belum cukup untuk menyusun satu hari. Lihat tempat terdekat di bawah.", "There are not enough entries to fill a day yet. See the nearest places below.")}</p>`}<ol>${A.day.map(([w, g], i) => `<li><button id="day-${i}" data-open="${esc(g.n)}">${art(g.n, g.t)}<span><small>${w}</small><b>${esc(g.n)}</b><small>${price(g)}</small></span></button></li>`).join("")}</ol>${paid.length ? `<p class="total">${span(sum(0), sum(1), "US$")}</p>` : ""}${A.day.length ? `<p class="small mute">${paid.length ? L(`Jumlah dari ${paid.length} pilihan yang ada harganya, per orang. `, `Total of the ${paid.length} with a known price, per person. `) : ""}${L("Urutannya hanya contoh. Cek jarak dan jam buka sebelum berangkat.", "The order is only an example. Check distances and opening hours before you go.")}</p>` : ""}${A.day.length ? `<button class="btn" id="keepday" data-keepday="${esc(JSON.stringify(A.day.map((x) => x[1].n)))}"${kept ? " disabled" : ""}>${icon(kept ? "saved" : "save")}${kept ? L("Sudah ada di rencana", "Already in your trip") : L("Simpan hari ini ke rencana", "Save this day to your trip")}</button>` : ""}</section>
    ${Object.entries(KIND).map(([id, [, a, b]]) => { const { all, near } = A[id], few = all; return `<section class="ideas"><h2>${icon(id === "see" ? "city" : id)}${L(a, b)}</h2>${few.length ? `<div class="${few.length > 3 ? "roll" : "pcs"}">${few.map(card).join("")}</div>` : `<p class="card">${L("Belum ada pilihan di sini.", "Nothing here yet.")}${near ? ` ${L("Yang terdekat", "The nearest is")} <button class="link" data-open="${esc(near[1].n)}">${esc(near[1].n)}</button>, ${L(`sekitar ${nf(near[0])} km garis lurus.`, `about ${nf(near[0])} km away in a straight line.`)}` : ""}</p>`}</section>`; }).join("")}</div>`;
  } },

  local: { ic: "local", n: () => L("Dalam negeri", "Domestic"), html() {
    const h = S.lh, all = hubs(h); if (!all.includes(S.lc)) S.lc = { ID: "Jakarta", MY: "Kuala Lumpur", PH: "Manila", TH: "Bangkok", VN: "Hanoi", KH: "Phnom Penh", LA: "Vientiane", MM: "Yangon" }[h] || all[0];
    const from = S.lc, land = (k) => HUB[k][4] === HUB[from][4], go = all.filter((k) => k !== from).map((k) => [km(from, k), k]).sort((a, b) => a[0] - b[0]), list = go.filter(([, k]) => S.lt === "all" || land(k) === (S.lt === "land")), H = GUIDE.home[h], trips = Object.entries(GUIDE.home).filter(([, x]) => x.trips).sort((a, b) => b[1].trips[1] - a[1].trips[1]), cheap = GUIDE.items.filter((g) => g.h === h && g.l), src = (k) => `<a href="${esc(GUIDE.sources[k][1])}">${esc(GUIDE.sources[k][0])}</a>`, hasSea = go.some(([, k]) => !land(k));
    return head(L("Liburan di negeri sendiri", "Travel in your own country"), L("Tidak perlu paspor. Pilih dari mana kamu berangkat, lalu lihat tujuan dari yang paling dekat.", "No passport needed. Choose where you start and see destinations from the nearest one.")) + `<div class="grid">
    <section class="card"><div class="xf" style="margin-top:0">${pick("lh", L("Negara", "Country"), hostOpts(h))}${all.length > 1 ? pick("lc", L("Berangkat dari", "Starting from"), opts(all.map((k) => [k, hubName(k)]).sort((a, b) => a[1].localeCompare(b[1])), from)) : ""}</div>${hasSea ? `<div class="seg">${chip("lt", "all", L("Semua", "All"), S.lt === "all")}${chip("lt", "land", L("Bisa lewat darat", "Reachable by land"), S.lt === "land", "local")}${chip("lt", "sea", L("Menyeberang laut", "Across the sea"), S.lt === "sea", "sea")}</div>` : ""}<p class="small mute" style="margin-top:12px">${L("Jaraknya garis lurus, jadi perjalanan darat lebih panjang. Jadwal dan harga tiket kereta, kapal, atau pesawat tidak tersedia.", "Distances are straight lines, so the road is longer. Schedules and fares for trains, boats and flights are not available.")}</p></section>
    ${go.length ? (list.length ? `<div class="pcs near">${list.map(([d, k]) => { const f = face(k), n = own(k).filter((g) => g.n !== k).length, r = D.countries[h].posts.find((p) => p[0] === HUB[k][5]); return `<button class="pc" id="l-${all.indexOf(k)}" data-go="plan" data-set="gc" data-val="${esc(k)}">${art(f.n, f.t)}<div><small>${icon(land(k) ? "local" : "sea")}${land(k) ? L("Lewat darat", "By land") : L("Menyeberang laut", "Across the sea")}</small><strong>${esc(hubName(k))}</strong><b>${nf(d)} km</b><p>${n ? L(`${n} saran tempat dan makanan`, `${n} places and dishes`) : esc(L(...f.s))}${r ? `. ${L("Tarif resmi", "Official rate")} ${usd(r[1] + r[2])} ${L("per hari", "per day")}` : ""}</p></div></button>`; }).join("")}</div>` : `<p class="card">${L("Tidak ada tujuan dengan cara itu dari sini. Pilih Semua.", "Nothing reachable that way from here. Choose All.")}</p>`) : `<section class="card"><h2>${L(`${name(h)} cukup satu kota`, `${name(h)} is one city`)}</h2><p style="margin:8px 0 16px">${L("Tidak ada kota lain untuk dibandingkan jaraknya, jadi semua saran ada di satu halaman.", "There is no other city to compare by distance, so all ideas are on one page.")}</p><button class="btn" id="l-0" data-go="plan" data-set="gc" data-val="${esc(all[0])}">${L("Lihat sarannya", "See the ideas")}</button></section>`}
    ${cheap.length ? `<section class="card"><h2>${L("Tiket untuk warga dan turis asing", "Tickets for residents and foreign visitors")}</h2><p style="margin-bottom:14px">${L("Bawa kartu identitas saat membeli tiket warga.", "Bring your national ID card to buy the resident ticket.")}</p><div class="tix">${cheap.map((g) => `<div><button class="link" data-open="${esc(g.n)}">${esc(g.n)}</button><span><small>${L("Warga", "Resident")}</small><b>${span(g.l[0], g.l[1], g.l[2] + " ")}</b></span><span><small>${L("Turis asing", "Foreigner")}</small>${span(g.p[0], g.p[1], g.p[2] + " ")}</span></div>`).join("")}</div></section>` : ""}
    <section class="card ${H?.top.length ? "s6" : ""}"><h2>${L("Berapa banyak orang jalan-jalan di negeri sendiri", "How many people travel at home")}</h2><p style="margin-bottom:16px">${L("Cara hitung tiap negara berbeda, jadi bandingkan dengan hati-hati. Negara lain belum punya angka yang ditemukan.", "Each country counts differently, so compare with care. No figure was found for the other countries.")}</p>${bars(trips.map(([k, x]) => ({ l: name(k), s: `${x.trips[0]}, ${L(...x.trips[2])}`, v: x.trips[1], t: big(x.trips[1]), hi: k === h })))}<p class="small mute" style="margin-top:12px">${L("Sumber", "Sources")}: ${trips.map(([, x]) => src(x.trips[3])).join(", ")}</p></section>
    ${H?.top.length ? `<section class="card s6"><h2>${L("Daerah yang paling ramai", "The busiest areas")}</h2><p style="margin-bottom:16px">${L(`Kunjungan orang ${name(h)} sendiri, ${H.period[0][0]}.`, `Visits by people from ${name(h)}, ${H.period[0][1]}.`)}</p>${bars(H.top.map(([a, v], i) => ({ l: L(...a), v, t: nf(v, 1) + L(" juta", "M"), hi: i === 0 })))}<p class="small mute" style="margin-top:12px">${L("Sumber", "Source")}: ${src(H.period[1])}</p></section>` : ""}</div>`;
  } },

  reviews: { ic: "reviews", n: () => L("Ulasan", "Reviews"), html() {
    const all = [...REVIEWS.thai].sort(SORT[S.rs][1]), rows = all.slice(0, S.rmore ? 999 : 10), co = REVIEWS.coast, w = WHO[S.rs], at = GUIDE.items.some((g) => g.n === S.rp) ? S.rp : "Angkor Wat";
    const top = (k, n) => co[k].topics.find((x) => x[0] === n)[1], list = (k) => bars(co[k].topics.slice(0, 7).map(([t, v], i) => ({ l: L(...TOPIC[t]), v, t: nf(v, 1) + "%", hi: i === 0 })), 40);
    return head(L("Kata orang yang sudah ke sana", "What visitors say"), L("Ringkasan ulasan TripAdvisor dan Google Maps dari kumpulan data terbuka. Yang tersedia baru Thailand, pantai Indonesia, dan sembilan bandara. Untuk tempat lain, buka ulasan aslinya lewat tautan di bawah.", "TripAdvisor and Google Maps reviews, summarised from open datasets. They cover Thailand, Indonesian beaches and nine airports so far. For anywhere else, open the original reviews with the links below.")) + `<div class="grid">
    <section class="card ask1"><div><h2>${L("Baca ulasan aslinya", "Read the original reviews")}</h2><p class="mute">${L("Pilih tempat atau makanan, lalu buka halaman ulasannya.", "Choose a place or dish, then open its reviews.")}</p></div>${pick("rp", L("Tempat atau makanan", "Place or dish"), D.hosts.map((h) => `<optgroup label="${name(h)}">${GUIDE.items.filter((g) => g.h === h).map((g) => `<option${g.n === at ? " selected" : ""}>${esc(g.n)}</option>`).join("")}</optgroup>`).join(""))}<div class="acts">${live(GUIDE.items.find((g) => g.n === at))}</div></section>
    <section class="card"><div class="bar-head"><div><h2>${L(`${all.length} atraksi di Thailand`, `${all.length} attractions in Thailand`)}</h2><p class="mute">${L("Masing-masing punya minimal 500 ulasan TripAdvisor.", "Each has at least 500 TripAdvisor reviews.")}</p></div>${pick("rs", L("Urutkan", "Sort by"), Object.entries(SORT).map(([k, [t]]) => `<option value="${k}"${S.rs === k ? " selected" : ""}>${L(...t)}</option>`).join(""))}</div>
      <p class="key">${[["hi", L("bintang 4 dan 5", "4 and 5 stars")], ["mid", L("bintang 3", "3 stars")], ["lo", L("bintang 1 dan 2", "1 and 2 stars")]].map(([k, t]) => `<span><i class="${k}"></i>${t}</span>`).join("")}</p>
      <ol class="rv">${rows.map((r) => { const n = add(r[4]), part = [r[4][3] + r[4][4], r[4][2], r[4][0] + r[4][1]].map((x) => (x / n) * 100), g = w ?? r[5].indexOf(Math.max(...r[5])); return `<li><div><a href="${esc(r[3])}">${esc(r[0])}</a><small>${esc(r[1])}</small></div><div class="split" role="img" aria-label="${part.map((x, i) => `${nf(x)}% ${[L("bintang 4 dan 5", "4 and 5 stars"), L("bintang 3", "3 stars"), L("bintang 1 dan 2", "1 and 2 stars")][i]}`).join(", ")}">${part.map((x, i) => `<i class="${["hi", "mid", "lo"][i]}" style="width:${x}%"></i>`).join("")}</div><p><b>${icon("star")}${nf(mean(r[4]), 2)}</b> <span class="mute">${L("dari", "from")} ${nf(n)}</span></p><p class="mute">${nf((r[5][g] / add(r[5])) * 100)}% ${L(...["datang sendiri|came alone", "dengan pasangan|as a couple", "dengan keluarga|with family", "dengan teman|with friends"][g].split("|"))}</p></li>`; }).join("")}</ol>
      <button class="btn line" id="rmore" data-toggle="rmore">${S.rmore ? L("Tampilkan lebih sedikit", "Show fewer") : L(`Tampilkan semua ${all.length}`, `Show all ${all.length}`)}</button></section>
    <section class="card s6"><h2>${L("Yang dipuji di pantai Indonesia", "What people praise at Indonesian beaches")}</h2><p class="mute" style="margin-bottom:16px">${L(`Bagian dari ${nf(co.positive.n)} ulasan positif yang menyebut tiap hal.`, `Share of ${nf(co.positive.n)} positive reviews that mention each topic.`)}</p>${list("positive")}</section>
    <section class="card s6"><h2>${L("Yang dikeluhkan", "What they complain about")}</h2><p class="mute" style="margin-bottom:16px">${L(`Bagian dari ${nf(co.negative.n)} ulasan negatif yang menyebut tiap hal.`, `Share of ${nf(co.negative.n)} negative reviews that mention each topic.`)}</p>${list("negative")}</section>
    <section class="card"><p style="max-width:80ch">${L(`Kebersihan disebut di ${nf(top("negative", "clean"))}% keluhan, lalu tiket, parkir, dan harga di ${nf(top("negative", "money"))}%. Ulasan yang senang lebih sering bicara tentang pemandangan (${nf(top("positive", "view"))}%) dan tempat yang teduh (${nf(top("positive", "shade"))}%). Satu ulasan bisa menyebut beberapa hal.`, `Cleanliness comes up in ${nf(top("negative", "clean"))}% of complaints, then tickets, parking and prices in ${nf(top("negative", "money"))}%. Happy reviews more often mention the view (${nf(top("positive", "view"))}%) and the shade (${nf(top("positive", "shade"))}%). One review can mention several topics.`)}</p></section>
    <section class="card"><h2>${L("Nilai sembilan bandara", "Ratings of nine airports")}</h2><p class="mute" style="margin-bottom:16px">${L("Rata-rata bintang Google Maps, Agustus 2023 sampai Agustus 2026.", "Average Google Maps stars, August 2023 to August 2026.")}</p>${bars(REVIEWS.airports.map(([n, h, x], i) => ({ l: n.replace(" International", "").replace(" Airport", ""), s: `${name(h)}, ${nf(add(x))} ${L("ulasan", "reviews")}`, v: mean(x), t: nf(mean(x), 2), hi: i === 0 })), 5)}</section></div>`;
  } },

  benefits: { ic: "benefit", n: () => L("Manfaat", "Benefits"), html() {
    const keys = ["gdpShare", "receipts", "perVisitor", "recovery"], m = METRIC[S.ben], c = D.countries[S.c];
    return head(L("Apa untungnya bagi tiap negara?", "What does each country gain?"), L("Thailand menerima uang paling banyak, tetapi bagi Laos, Thailand, dan Kamboja wisatawan asing paling berarti dibanding ukuran ekonominya.", "Thailand earns the most, but foreign visitors matter most to Laos, Thailand and Cambodia relative to the size of their economies.")) + `<div class="grid">
    <section class="card s7"><div class="seg" style="margin-bottom:20px">${keys.map((k) => chip("ben", k, METRIC[k].t(), k === S.ben)).join("")}</div><h2>${m.t()}</h2><p style="margin-bottom:16px">${m.n()}</p>${bars(sorted(m.f).map((h, i) => ({ l: name(h), v: m.f(h), t: m.f(h) == null ? "" : m.s(m.f(h)), hi: i === 0 })))}</section>
    <section class="card s5"><div class="bar-head"><div><h2>${L("Dari mana pengunjungnya", "Where visitors come from")}</h2><p>${L("Delapan negara asal terbesar, 2025.", "Eight largest origins, 2025.")}</p></div>${pick("c", L("Negara tujuan", "Destination"), hostOpts(S.c))}</div>${bars(c.top.map(([o, n, p], i) => ({ l: name(o), s: big(n), v: p, t: nf(p, 1) + "%", hi: i === 0 })))}<p class="note" style="margin-top:18px">${L(`Jika pengunjung dari ${name(c.top[0][0])} berhenti datang, ${name(S.c)} kehilangan ${nf(c.top[0][2], 1)}% kunjungannya.`, `If visitors from ${name(c.top[0][0])} stopped coming, ${name(S.c)} would lose ${nf(c.top[0][2], 1)}% of its visits.`)}${S.c === "VN" ? " " + L("Angka per asal Vietnam dihitung dari selisih total ASEAN.", "Viet Nam's figures by origin are worked out from the ASEAN total.") : ""}</p></section></div>`;
  } },

  access: { ic: "access", n: () => L("Akses", "Access"), html() {
    const KEY = [L("Bebas visa", "Visa free"), L("Visa saat tiba", "Visa on arrival"), L("Visa atau izin online", "E-visa or online permit"), L("Urus visa dulu", "Visa before travel")];
    const open = (h) => { const c = D.countries[h]; return [c.visaFree, c.visaArrival, c.visaOnline, c.visaBefore]; }, free = D.gravity.coef.free;
    const list = D.hosts.filter((h) => h !== S.pass).map((h) => ({ h, v: visa(S.pass, h), km: D.origins[S.pass].km[h] })).sort((a, b) => a.v.k - b.v.k || a.km - b.km);
    return head(L("Seberapa mudah masuk?", "How easy is it to get in?"), L("Malaysia, Singapura, dan Filipina paling terbuka. Kamboja dan Timor-Leste mengandalkan visa saat tiba.", "Malaysia, Singapore and the Philippines are the most open. Cambodia and Timor-Leste rely on visas on arrival.")) + `<div class="grid">
    <section class="card"><div class="bar-head"><div><h2>${L("Visa dan jarak dari negaramu", "Visa and distance from your country")}</h2><p>${L("Aturan per 23 Desember 2026. Jarak dihitung lurus antara titik utama tiap negara.", "Rules as of 23 December 2026. Distance is a straight line between each country's main points.")}</p></div>${pick("pass", L("Paspor", "Passport"), passOpts(S.pass))}</div>
    <div class="vis">${list.map(({ h, v, km }) => `<div class="v">${poster(h)}<div><b>${name(h)}</b><span class="tag ${v.k === 0 ? "free" : v.k === 3 ? "hard" : ""}">${v.t}</span><small>${nf(km)} km</small></div></div>`).join("")}</div></section>
    <section class="card s7"><h2>${L("Paspor apa saja yang bisa masuk dengan mudah", "How many passports get in easily")}</h2><p>${L("Jumlah paspor dari 198 menurut jenis izinnya.", "Number of passports out of 198, by type of entry.")}</p><div class="key">${KEY.map((k, i) => `<span><i class="k${i}"></i>${k}</span>`).join("")}</div><div class="bars">${sorted((h) => open(h)[0]).map((h) => `<div class="b"><span>${name(h)}</span><span class="stack" role="img" aria-label="${KEY.map((k, i) => `${k}: ${open(h)[i]}`).join(", ")}">${open(h).map((n, i) => n ? `<i class="k${i}" style="flex:${n}" title="${KEY[i]}: ${n}"></i>` : "").join("")}</span><span>${open(h)[0]} ${L("bebas", "free")}</span></div>`).join("")}</div></section>
    <section class="card s5"><h2>${L("Bandara dengan penerbangan terjadwal", "Airports with scheduled flights")}</h2><p style="margin-bottom:16px">${L("Termasuk bandara kecil. Harga tiket tidak tersedia.", "Includes small airports. Fares are not available.")}</p>${bars(sorted((h) => D.countries[h].airports).map((h, i) => ({ l: name(h), v: D.countries[h].airports, t: nf(D.countries[h].airports), hi: i === 0 })))}</section>
    <p class="note card">${L(`Pasangan negara yang bebas visa punya sekitar ${nf((Math.exp(free[0]) - 1) * 100)}% lebih banyak kunjungan setelah jarak dan perbatasan diperhitungkan, tetapi rentang kemungkinannya lebar (${nf((Math.exp(free[1]) - 1) * 100)}% sampai ${nf((Math.exp(free[2]) - 1) * 100)}%). Ini keterkaitan, bukan bukti sebab akibat.`, `Visa-free pairs have about ${nf((Math.exp(free[0]) - 1) * 100)}% more visits once distance and borders are taken into account, but the plausible range is wide (${nf((Math.exp(free[1]) - 1) * 100)}% to ${nf((Math.exp(free[2]) - 1) * 100)}%). This is an association, not proof of cause.`)} <a href="#method">${L("Lihat uji modelnya", "See the model checks")}</a></p></div>`;
  } },

  cost: { ic: "cost", n: () => L("Biaya", "Cost"), html() {
    const posts = D.countries[S.costc].posts; if (!posts[S.city]) S.city = 0;
    const CAT = { food: L("Bahan makanan", "Groceries"), restaurants_hotels: L("Restoran dan hotel", "Restaurants and hotels"), transport_services: L("Angkutan umum", "Transport services"), recreation_culture: L("Hiburan dan budaya", "Recreation and culture") };
    return head(L("Berapa biayanya?", "What does it cost?"), L("Tarif hotel dan makan tertinggi yang dibayar pemerintah AS untuk stafnya, Desember 2026. Ini patokan menengah ke atas, jadi turunkan penggesernya untuk perjalanan hemat.", "The highest hotel and meal rates the US government pays its staff, December 2026. These are mid to upper range, so move the slider down for a cheaper trip.")) + `<div class="grid">
    <section class="card s5 form"><h2>${L("Hitung perjalananmu", "Estimate your trip")}</h2>${pick("costc", L("Negara", "Country"), hostOpts(S.costc))}${pick("city", L("Kota", "City"), opts(posts.map((p, i) => [i, p[0] + (p[3] ? ` (${p[3]})` : "")]), S.city))}
      <div><label for="n-days">${L("Lama perjalanan (hari)", "Length of trip (days)")}</label><input id="n-days" type="number" min="1" max="60" inputmode="numeric" value="${S.days}"></div>
      <div><label for="n-level">${L("Tingkat belanja", "Spending level")}: <output id="lv"></output></label><input id="n-level" type="range" min="30" max="100" step="5" value="${S.level}"></div>
      <div><label for="n-rate">${L("Kurs: 1 US$ = Rp (opsional)", "Your currency per US$ (optional)")}</label><input id="n-rate" type="number" min="0" inputmode="decimal" value="${esc(S.rate)}"></div></section>
    <section class="card s7" id="out" aria-live="polite"></section>
    <section class="card s6"><h2>${L("Tarif resmi per hari", "Official daily rate")}</h2><p style="margin-bottom:16px">${L("Hotel, makan, dan kebutuhan kecil. Nilai tengah dari semua kota yang terdaftar.", "Hotel, meals and small expenses. Median across all listed cities.")}</p>${bars(sorted((h) => D.countries[h].median).map((h, i) => ({ l: name(h), v: D.countries[h].median, t: usd(D.countries[h].median), hi: i === 0 })))}</section>
    <section class="card s6"><div class="bar-head"><div><h2>${L("Harga dibanding rata-rata dunia", "Prices compared with the world average")}</h2><p>${L("Dunia = 100, tahun 2021.", "World = 100, year 2021.")}</p></div>${pick("price", L("Jenis harga", "Price type"), opts(Object.entries(CAT), S.price))}</div>${bars(sorted((h) => D.countries[h].prices[S.price]).map((h, i) => ({ l: name(h), v: D.countries[h].prices[S.price], t: D.countries[h].prices[S.price] == null ? "" : nf(D.countries[h].prices[S.price]), hi: i === 0 })))}</section></div>`;
  }, after: costOut },

  places: { ic: "places", n: () => L("Tempat", "Places"), html() {
    const all = D.hosts.flatMap((h) => D.countries[h].places.map(([n, t, v, a]) => ({ h, n, t, v, a }))).filter((p) => (S.theme === "all" || p.t === S.theme) && (S.pc === "all" || p.h === S.pc)).sort((a, b) => b.v - a.v);
    const url = (p) => `https://en.wikipedia.org/wiki/${encodeURIComponent(p.a)}`, rest = all.slice(0, S.more ? 999 : 12);
    return head(L("Tempat yang paling banyak dicari", "The most looked-up places"), L("Diurutkan dari pembacaan halaman Wikipedia bahasa Inggris, Desember 2025 sampai November 2026. Ini bukan jumlah kunjungan. Yang dihitung: kota yang ramai dikunjungi, tempat terkenal, dan makanan khas dari tiap negara.", "Ranked by English Wikipedia page views, December 2025 to November 2026. This is not a count of visits. Counted here: busy cities, well-known places and typical dishes from each country.")) + `<div class="grid">
    <section class="card"><div class="bar-head" style="margin:0"><div><span class="lab">${L("Jenis", "Type")}</span><div class="seg">${chip("theme", "all", L("Semua", "All"), S.theme === "all")}${Object.keys(THEMES).map((t) => chip("theme", t, theme(t), S.theme === t, t)).join("")}</div></div>${pick("pc", L("Negara", "Country"), `<option value="all">${L("Semua negara", "All countries")}</option>` + hostOpts(S.pc))}</div></section>
    ${all.length ? "" : `<p class="card">${L("Tidak ada tempat untuk pilihan ini. Pilih jenis atau negara lain.", "No places match. Choose another type or country.")}</p>`}
    ${rest.length ? `<div class="pcs">${rest.map((p, i) => `<a class="pc" href="${url(p)}">${art(p.n, p.t)}<div><small>${i + 1}. ${name(p.h)}</small><strong>${esc(p.n)}</strong><small>${theme(p.t)}</small><i style="width:${(p.v / all[0].v) * 100}%"></i><b>${nf(p.v)}</b></div></a>`).join("")}</div>${all.length > 12 ? `<button class="btn all" id="more" data-toggle="more">${S.more ? L("Tampilkan lebih sedikit", "Show fewer") : L(`Tampilkan semua ${all.length}`, `Show all ${all.length}`)}</button>` : ""}` : ""}</div>`;
  } },

  interest: { ic: "interest", n: () => L("Minat", "Interests"), html() {
    const RT = { "parks and picnic spots": "Taman dan tempat piknik", beaches: "Pantai", "religious sites": "Tempat ibadah", resorts: "Resor", theaters: "Teater", "dance clubs": "Klub malam", "juice bars": "Kedai jus", museums: "Museum", "art galleries": "Galeri seni", restaurants: "Restoran" };
    const th = Object.entries(D.interest).sort((a, b) => b[1] - a[1]);
    return head(L("Apa yang diperhatikan wisatawan?", "What do visitors pay attention to?"), L("Kota paling banyak dicari, disusul pantai dan kuliner. Namun saat menilai, pengulas memberi skor tertinggi untuk taman dan pantai, sedangkan restoran paling rendah.", "Cities are looked up most, followed by beaches and food. When people leave ratings, though, parks and beaches score highest and restaurants lowest.")) + `<div class="grid">
    <div class="th">${th.map(([t, v]) => `<div class="t">${poster(t)}<div><strong>${theme(t)}</strong><b>${nf(v)}</b><span class="small mute">${L("kali dibaca setahun", "page views in a year")}</span></div></div>`).join("")}</div>
    <section class="card s7"><h2>${L("Nilai dari 980 pengulas TripAdvisor", "Ratings from 980 TripAdvisor reviewers")}</h2><p style="margin-bottom:16px">${L("Rata-rata dari 0 (sangat buruk) sampai 4 (sangat baik), untuk tempat di Asia Timur.", "Average from 0 (terrible) to 4 (excellent), for places in East Asia.")}</p>${bars(D.ratings.map(([k, v], i) => ({ l: L(RT[k], k[0].toUpperCase() + k.slice(1)), v, t: nf(v, 2), hi: i === 0 })), 4)}</section>
    <section class="card s5 form"><h2>${L("Cara membaca dua ukuran ini", "How to read the two measures")}</h2><p>${L("Angka pada gambar adalah nilai tengah pembacaan Wikipedia untuk halaman terpopuler tiap negara. Ini menunjukkan rasa ingin tahu sebelum pergi.", "The number under each picture is the median of each country's most read Wikipedia page for that type. It shows curiosity before a trip.")}</p><p>${L("Skor TripAdvisor menunjukkan kepuasan setelah datang. Nilai restoran yang rendah bukan berarti kuliner tidak menarik.", "The TripAdvisor score shows satisfaction after a visit. A low score for restaurants does not mean food is not a draw.")}</p><p class="note">${L("Data ulasan mencakup Asia Timur secara umum, bukan hanya ASEAN. Pengelompokan wisatawan juga dicoba, tetapi kelompoknya terlalu kabur untuk dipakai.", "The review data covers East Asia in general, not only ASEAN. Grouping travellers into types was tried too, but the groups were too blurred to use.")}</p><a class="btn" href="#match">${L("Cari negara sesuai minat", "Find a country by interest")}</a></section></div>`;
  } },

  match: { ic: "match", n: () => L("Cari negara", "Find a country"), html() {
    const W = { budget: L("Biaya rendah", "Low cost"), visa: L("Visa mudah", "Easy visa"), interest: L("Cocok dengan minat", "Fits my interests"), distance: L("Jarak dekat", "Short distance") };
    return head(L("Negara mana yang cocok untukmu?", "Which country suits you?"), L("Atur seberapa penting tiap hal. Urutan langsung berubah.", "Set how much each thing matters. The ranking updates as you go.")) + `<div class="grid">
    <section class="card s5 form">${pick("pass", L("Paspor", "Passport"), passOpts(S.pass))}<div><span class="lab">${L("Minat (boleh lebih dari satu)", "Interests (choose any)")}</span><div class="seg">${Object.keys(THEMES).map((t) => chip("likes", t, theme(t), S.likes.includes(t), t)).join("")}</div></div>
      ${Object.entries(W).map(([k, t]) => `<div><label for="w-${k}">${t}: <output id="o-${k}"></output></label><input type="range" id="w-${k}" data-w="${k}" min="0" max="5" value="${S.w[k]}"></div>`).join("")}</section>
    <section class="card s7" id="out" aria-live="polite"></section></div>`;
  }, after: matchOut },

  method: { ic: "method", n: () => L("Metode", "Method"), html() {
    const G = D.gravity, lo = -2, hi = 2.6, pos = (x) => ((x - lo) / (hi - lo)) * 100, sig = (a) => a[1] > 0 || a[2] < 0;
    const ci = (t, a) => `<div class="b"><span>${t}<small>${sig(a) ? L("jelas berbeda dari nol", "clearly different from zero") : L("belum jelas berbeda dari nol", "not clearly different from zero")}</small></span><span class="ci" style="--z:${pos(0)}%"><i style="left:${pos(a[1])}%;width:${pos(a[2]) - pos(a[1])}%"></i><u style="left:${pos(a[0])}%"></u></span><span>${nf(a[0], 2)}<small>${nf(a[1], 2)} ${L("sampai", "to")} ${nf(a[2], 2)}</small></span></div>`;
    const src = [
      [L("Kunjungan per tahun dan negara asal", "Visits by year and origin"), "ASEANstats", "https://data.aseanstats.org/visitors", "2012\u20132025"],
      [L("Asal pengunjung Thailand", "Thailand visitors by origin"), L("Kementerian Pariwisata dan Olahraga Thailand, lewat Thailand Stats", "Ministry of Tourism and Sports, via Thailand Stats"), "https://thailandstats.com/tourism/tourists-by-country", "2025"],
      [L("Belanja wisatawan dan PDB", "Visitor spending and GDP"), "World Bank WDI", "https://data.worldbank.org/indicator/BX.GSR.TRVL.ZS", "2019, 2025"],
      [L("PDB dan pekerjaan se-ASEAN", "ASEAN-wide GDP and jobs"), "ASEAN for Business Bulletin, 2026", "https://asean.org/wp-content/uploads/2026/03/ASEAN-for-Business-Bulletin-Second-Edition-2026.pdf", "2024"],
      [L("Tingkat harga", "Price levels"), "World Bank ICP", "https://www.worldbank.org/en/programs/icp", "2021"],
      [L("Ulasan atraksi Thailand", "Reviews of Thai attractions"), L("TripAdvisor, lewat repositori S09Z di GitHub", "TripAdvisor, via the S09Z repository on GitHub"), "https://github.com/S09Z/IS_Project_Thailand_Tourism_Recommendation", L("sampai Jul 2025", "up to Jul 2025")],
      [L("Ulasan pantai Indonesia", "Reviews of Indonesian beaches"), "ID-CoastSent", "https://github.com/sandykurniawan/ID-CoastSent-Dataset", L("2013 sampai 2025", "2013 to 2025")],
      [L("Ulasan bandara", "Airport reviews"), L("Google Maps, lewat Dataset-Airport-Reviews", "Google Maps, via Dataset-Airport-Reviews"), "https://github.com/calich88/Dataset-Airport-Reviews", L("Agu 2023 sampai Agu 2026", "Aug 2023 to Aug 2026")],
      [L("Harga tiket dan makanan", "Ticket and food prices"), L(`${Object.keys(GUIDE.sources).length} halaman dan situs, tautannya ada di tiap kartu Jelajah`, `${Object.keys(GUIDE.sources).length} pages and sites, linked from each Explore card`), "#explore", L("Des 2026 sampai Jan 2027", "Dec 2026 to Jan 2027")],
      [L("Tarif hotel dan makan", "Hotel and meal rates"), L("Departemen Luar Negeri AS, lewat allowancesapi.com", "US Department of State, via allowancesapi.com"), "https://allowancesapi.com", L("Des 2026", "Dec 2026")],
      [L("Aturan visa", "Visa rules"), "passport-index-data", "https://github.com/imorte/passport-index-data", L("23 Des 2026", "23 Dec 2026")],
      [L("Bandara", "Airports"), "OurAirports", "https://ourairports.com/data/", "2026"],
      [L("Nilai pengulas", "Reviewer ratings"), "UCI Travel Reviews", "https://doi.org/10.24432/C56K6W", "2018"],
      [L("Tempat yang dicari", "Looked-up places"), "Wikimedia Pageviews", "https://pageviews.wmcloud.org", L("Des 2025 \u2013 Nov 2026", "Dec 2025 \u2013 Nov 2026")]];
    return head(L("Metode, sumber, dan batasan", "Method, sources and limits"), L("Semua angka bisa dihitung ulang dari file CSV di repositori.", "Every number can be recomputed from the CSV files in the repository.")) + `<div class="grid">
    <section class="card"><h2>${L("Apa yang berkaitan dengan jumlah kunjungan", "What goes with the number of visits")}</h2><p>${L(`Model gravitasi (Poisson) pada ${G.n} pasang negara: ${G.origins} asal dan ${G.hosts} tujuan, tahun 2025. Ciri tetap tiap negara sudah diperhitungkan. Garis menunjukkan rentang kepercayaan 95%, garis tegak adalah nol.`, `Gravity model (Poisson) on ${G.n} country pairs: ${G.origins} origins and ${G.hosts} destinations, 2025. Fixed traits of each country are accounted for. Lines show the 95% confidence interval; the vertical line is zero.`)}</p><div class="bars gm">${ci(L("Bebas visa", "Visa free"), G.coef.free)}${ci(L("Jarak (log)", "Distance (log)"), G.coef.lkm)}${ci(L("Berbatasan darat", "Shared land border"), G.coef.border)}<h3>${L("Uji ulang bebas visa", "Re-tests of visa free")}</h3>${ci(L("Tanpa Malaysia", "Without Malaysia"), G.checks.noMalaysia)}${ci(L("Tanpa pasangan Kamboja dan Thailand", "Without the Cambodia and Thailand pair"), G.checks.noCambodiaThailand)}${ci(L("Hanya asal di luar ASEAN", "Only origins outside ASEAN"), G.checks.noAsean)}</div></section>
    <section class="card"><h2>${L("Cara rekomendasi dihitung", "How the recommendation is calculated")}</h2><p style="max-width:80ch">${L("Tiap negara mendapat nilai 0 sampai 1 untuk biaya (tarif resmi termurah = 1), visa (bebas = 1, saat tiba = 0,7, online = 0,5, urus dulu = 0), minat (peringkat pembacaan Wikipedia pada jenis yang dipilih), dan jarak (terdekat = 1). Nilai akhir adalah rata-rata berbobot dari empat hal itu. Nilai visa adalah pilihan penyusun, bukan hasil pengukuran.", "Each country gets 0 to 1 for cost (lowest official rate = 1), visa (free = 1, on arrival = 0.7, online = 0.5, before travel = 0), interest (rank of Wikipedia views for the chosen types) and distance (nearest = 1). The final score is the weighted average. The visa values are a design choice, not a measurement.")}</p></section>
    <section class="card s7"><h2 style="margin-bottom:10px">${L("Sumber data", "Data sources")}</h2><div class="scroll"><table><thead><tr><th>${L("Data", "Data")}</th><th>${L("Sumber", "Source")}</th><th>${L("Periode", "Period")}</th></tr></thead><tbody>${src.map(([a, b, u, y]) => `<tr><td>${a}</td><td><a href="${u}">${b}</a></td><td>${y}</td></tr>`).join("")}</tbody></table></div></section>
    <section class="card s5"><h2 style="margin-bottom:14px">${L("Batasan", "Limits")}</h2><ul class="list">${[
      L("Pembacaan Wikipedia dan nilai TripAdvisor menggambarkan minat, bukan jumlah orang yang datang. Keduanya condong ke pembaca berbahasa Inggris.", "Wikipedia views and TripAdvisor ratings describe interest, not how many people came. Both lean towards English readers."),
      L("Malaysia menghitung pengunjung harian, jadi jumlah kunjungannya lebih tinggi dan belanja per kunjungannya lebih rendah.", "Malaysia counts same-day visitors, so its visits are higher and its spending per visit is lower."),
      L("Angka Brunei sebelum pandemi memakai cara hitung lain.", "Brunei's figures before the pandemic use a different way of counting."),
      L("Belanja wisatawan 2025 belum ada untuk Vietnam dan Myanmar. Tingkat harga tidak ada untuk Myanmar dan Timor-Leste.", "2025 visitor spending is missing for Viet Nam and Myanmar. Price levels are missing for Myanmar and Timor-Leste."),
      L("Pengunjung Vietnam per negara asal dihitung dari total ASEAN dikurangi sepuluh negara lain.", "Viet Nam's visitors by origin are the ASEAN total minus the other ten countries."),
      L("Timor-Leste tidak ikut dalam model gravitasi karena datanya tidak wajar atau kosong.", "Timor-Leste is left out of the gravity model because its data is implausible or missing.")].map((x) => `<li>${x}</li>`).join("")}</ul></section>
    <section class="card"><h2>${L("Kredit foto", "Photo credits")}</h2><p>${L("Foto berikut dari Unsplash, bebas dipakai.", "The photos below are from Unsplash, free to use.")}</p><ul class="cred">${[...Object.values(PHOTOS).map((p) => [p[lang], p]), ...Object.entries(PICS).filter(([, p]) => p.img)].map(([t, p]) => `<li><a href="https://unsplash.com/photos/${p.page}">${esc(t)}</a>, ${esc(p.by)}</li>`).join("")}</ul><p style="margin-top:20px">${L("Foto berikut dari Wikimedia Commons, dipotong agar pas di kartu.", "The photos below are from Wikimedia Commons, cropped to fit the cards.")}</p><ul class="cred">${Object.entries(PICS).filter(([, p]) => CREDITS[p.p]).map(([t, { p }]) => { const c = CREDITS[p]; return `<li><a href="${esc(c.page)}">${esc(t)}</a>, ${esc(c.by)}, ${/^https?:/.test(c.url) ? `<a href="${esc(c.url)}">${esc(c.lic)}</a>` : esc(c.lic)}</li>`; }).join("")}</ul></section></div>`;
  } },
};

function line() {
  const svg = $("#line"); if (!svg) return;
  const all = D.countries[S.c].arrivals, from = all.findIndex((n) => n != null), v = all.slice(from), yrs = D.years.slice(from), W = svg.clientWidth, H = 260, l = 54, r = 16, t = 14, b = 30, mx = Math.max(...v) * 1.08;
  const x = (i) => l + (i * (W - l - r)) / (v.length - 1), y = (n) => H - b - (n / mx) * (H - t - b), unit = mx > 2e6 ? [1e6, L("jt", "M")] : [1e3, L("rb", "K")];
  const step = [1, 2, 5].flatMap((k) => [0, 1, 2, 3, 4, 5, 6, 7].map((e) => k * 10 ** e)).sort((a, b) => a - b).find((s) => mx / s <= 5), runs = [[]];
  v.forEach((n, i) => (n == null ? runs.push([]) : runs.at(-1).push(i))); // a year without data breaks the line
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  let g = ""; for (let n = 0; n < mx; n += step) g += `<line class="gl" x1="${l}" x2="${W - r}" y1="${y(n)}" y2="${y(n)}"/><text x="${l - 8}" y="${y(n) + 4}" text-anchor="end">${nf(n / unit[0], n / unit[0] % 1 ? 1 : 0)}${n ? " " + unit[1] : ""}</text>`;
  const every = W < 520 ? 3 : 1;
  svg.innerHTML = g + yrs.map((yr, i) => (v.length - 1 - i) % every ? "" : `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${yr}</text>`).join("") + runs.map((u) => { const d = "M" + u.map((k) => `${x(k).toFixed(1)} ${y(v[k]).toFixed(1)}`).join("L"); return `<path class="ar" d="${d}L${x(u.at(-1))} ${y(0)}L${x(u[0])} ${y(0)}Z"/><path class="ln" d="${d}"/>`; }).join("") + `<line class="cur" y1="${t}" y2="${H - b}"/><circle class="dot" r="7"/>`;
  let i = v.length - 1;
  const show = (k) => { i = Math.max(0, Math.min(v.length - 1, k)); const c = $(".dot", svg), u = $(".cur", svg); c.setAttribute("cx", x(i)); c.setAttribute("cy", y(v[i] ?? 0)); u.setAttribute("x1", x(i)); u.setAttribute("x2", x(i)); $("#read").textContent = `${yrs[i]}: ${v[i] == null ? NODATA() : nf(v[i])}`; };
  svg.onpointermove = svg.onpointerdown = (e) => show(Math.round(((e.clientX - svg.getBoundingClientRect().left - l) / (W - l - r)) * (v.length - 1)));
  svg.onpointerleave = () => show(v.length - 1);
  svg.onkeydown = (e) => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); show(i + k); } };
  show(i);
}

function costOut() {
  const p = D.countries[S.costc].posts[S.city], days = Math.min(60, Math.max(1, Math.round(+S.days) || 1)), nights = days - 1, f = S.level / 100, hotel = p[1] * nights * f, meals = p[2] * days * f, sum = hotel + meals, rate = +S.rate;
  $("#lv").textContent = S.level + "%";
  $("#out").innerHTML = `<p class="mute">${esc(p[0])}, ${days} ${L("hari", days > 1 ? "days" : "day")} ${nights} ${L("malam", nights === 1 ? "night" : "nights")}</p><p class="total">US$${nf(sum)}</p>${rate > 0 ? `<p style="font-size:20px;font-weight:700">${L("Rp", "")}${nf(sum * rate)}</p>` : ""}<div style="margin:24px 0">${bars([{ l: L("Hotel", "Hotel"), s: `US$${nf(p[1] * f)} ${L("per malam", "per night")}`, v: hotel, t: "US$" + nf(hotel) }, { l: L("Makan dan kebutuhan kecil", "Meals and small expenses"), s: `US$${nf(p[2] * f)} ${L("per hari", "per day")}`, v: meals, t: "US$" + nf(meals) }], Math.max(hotel, meals))}</div><p class="note">${L("Belum termasuk tiket pesawat, visa, tiket masuk, dan belanja. Tarif ini adalah batas atas, jadi biaya nyata bisa lebih rendah.", "Flights, visas, entrance fees and shopping are not included. These rates are an upper limit, so real costs can be lower.")}</p>`;
}

function rank() {
  const H = D.hosts.filter((h) => h !== S.pass && h !== "MM"), mm = (f) => { const v = H.map(f), a = Math.min(...v), b = Math.max(...v); return (h) => (b - f(h)) / (b - a || 1); };
  const bud = mm((h) => D.countries[h].median), dis = mm((h) => D.origins[S.pass].km[h]), likes = S.likes.length ? S.likes : Object.keys(THEMES);
  const part = Object.fromEntries(H.map((h) => [h, [bud(h), [1, 0.7, 0.5, 0][visa(S.pass, h).k], likes.reduce((a, t) => a + D.countries[h].themeScore[t], 0) / likes.length, dis(h)]]));
  const order = (w) => { const s = w.reduce((a, b) => a + b, 0) || 1; return H.map((h) => ({ h, s: part[h].reduce((a, x, i) => a + x * w[i], 0) / s })).sort((a, b) => b.s - a.s); };
  const list = order([S.w.budget, S.w.visa, S.w.interest, S.w.distance]);
  let seed = 7, win = 0; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 1000; i++) win += order([0, 0, 0, 0].map(() => -Math.log(rnd())))[0].h === list[0].h;
  return { list, part, win };
}

function matchOut() {
  const LV = [L("abaikan", "ignore"), L("sedikit", "a little"), L("agak", "somewhat"), L("penting", "important"), L("sangat penting", "very important"), L("paling penting", "most important")];
  Object.keys(S.w).forEach((k) => ($(`#o-${k}`).textContent = LV[S.w[k]]));
  if (!Object.values(S.w).some(Boolean)) { $("#out").innerHTML = `<p>${L("Semua bobot nol. Geser setidaknya satu untuk melihat urutan.", "All weights are zero. Move at least one to see a ranking.")}</p>`; return; }
  const { list, win } = rank(), h = list[0].h, c = D.countries[h], v = visa(S.pass, h), likes = S.likes.length ? S.likes : Object.keys(THEMES), see = c.places.filter((p) => likes.includes(p[1])).slice(0, 3).map((p) => esc(p[0]));
  $("#out").innerHTML = `<div class="win"><div class="poster">${poster(h)}</div><div><p class="mute">${L("Pilihan pertama", "First choice")}</p><h2>${name(h)}</h2><dl class="facts">${[["Visa", v.t], [L("Tarif resmi per hari", "Official daily rate"), usd(c.median)], [L("Jarak", "Distance"), nf(D.origins[S.pass].km[h]) + " km"], [L("Bisa dilihat", "What to see"), see.join(", ") || NODATA()]].map(([k, x]) => `<div><dt>${k}</dt><dd>${x}</dd></div>`).join("")}</dl></div></div>
  <p class="note" style="margin:18px 0">${L(`${name(h)} tetap nomor satu di ${nf(win)} dari 1.000 bobot acak. `, `${name(h)} stays first in ${nf(win)} of 1,000 random weightings. `)}${win >= 600 ? L("Pilihan ini cukup kuat.", "This choice is fairly solid.") : L("Hasilnya sangat bergantung pada bobotmu, jadi lihat juga pilihan kedua dan ketiga.", "The result depends heavily on your weights, so look at the second and third choices too.")}</p>
  ${bars(list.map((r, i) => ({ l: name(r.h), v: r.s, t: nf(r.s * 100), hi: i === 0 })), 1)}<p class="small mute" style="margin-top:14px">${L("Nilai 0 sampai 100. Myanmar tidak disertakan karena konflik bersenjata; cek imbauan perjalanan pemerintahmu untuk negara mana pun.", "Score from 0 to 100. Myanmar is left out because of the armed conflict; check your government's travel advice for any country.")}</p>`;
}

function landing() {
  $$("[data-en]").forEach((e) => { e.dataset.id ??= e.textContent; e.textContent = lang === "id" ? e.dataset.id : e.dataset.en; });
  const C = D.countries, byG = sorted((h) => C[h].gdpShare)[0], byR = sorted((h) => C[h].receipts)[0], exp = sorted((h) => C[h].median)[0], top = D.hosts.flatMap((h) => C[h].places.map((p) => [...p, h])).sort((a, b) => b[2] - a[2])[0], days = D.hosts.filter((h) => h !== "ID").map((h) => +D.origins.ID.visa[h]);
  const Q = [["benefits", byR, L("Apa untungnya bagi tiap negara?", "What does each country gain?"), L(`${name(byR)} menerima ${usd(C[byR].receipts)} dari wisatawan asing pada 2025. Bagi ${name(byG)}, uang itu setara ${nf(C[byG].gdpShare, 1)}% PDB, tertinggi di ASEAN.`, `${name(byR)} took in ${usd(C[byR].receipts)} from foreign visitors in 2025. For ${name(byG)} that money equals ${nf(C[byG].gdpShare, 1)}% of GDP, the highest in ASEAN.`), L("Lihat manfaat", "See the benefits")],
    ["access", "VN", L("Seberapa mudah masuk?", "How easy is it to get in?"), L(`Paspor Indonesia bebas visa ke sepuluh negara ASEAN lainnya, selama ${Math.min(...days)} sampai ${Math.max(...days)} hari.`, `An Indonesian passport enters the other ten ASEAN countries visa free, for ${Math.min(...days)} to ${Math.max(...days)} days.`), L("Lihat akses", "See access")],
    ["cost", exp, L("Berapa biayanya?", "What does it cost?"), L(`Tarif resmi hotel dan makan di ${name(exp)} US$${nf(C[exp].median)} per hari. Di Indonesia US$${nf(C.ID.median)}.`, `The official hotel and meal rate in ${name(exp)} is US$${nf(C[exp].median)} a day. In Indonesia it is US$${nf(C.ID.median)}.`), L("Hitung biaya", "Estimate a cost")],
    ["explore", "PH", L("Mau ke mana dan makan apa?", "Where to go and what to eat?"), L(`${D.count.guide} tempat dan makanan dengan cerita dan perkiraan biayanya. Simpan yang kamu suka, totalnya dihitung otomatis.`, `${D.count.guide} places and dishes with their story and estimated cost. Save the ones you like and the total adds up.`), L("Mulai jelajah", "Start exploring")],
    ["plan", "beach", L("Di kotanya bisa ngapain saja?", "What can you do in the city?"), L(`Pilih Bali, Manila, atau satu dari ${D.count.hubs} kota dan daerah, lalu dapatkan saran makan, tempat, hiburan, taman bermain, spot foto, dan contoh satu hari.`, `Choose Bali, Manila or any of ${D.count.hubs} cities and areas for food, sights, entertainment, theme parks, photo spots and a sample day.`), L("Minta saran", "Get ideas")],
    ["local", "ID", L("Jalan-jalan di dalam negeri?", "Travelling in your own country?"), L("Orang Indonesia melakukan 1,2 miliar perjalanan di negeri sendiri pada 2025. Pilih kota asalmu untuk melihat tujuan terdekat, apakah harus menyeberang laut, dan tiket untuk warga.", "Indonesians made 1.2 billion trips at home in 2025. Choose where you start to see the nearest places, whether you must cross the sea, and the ticket for residents."), L("Cari yang dekat", "Find one nearby")],
    ["reviews", "TH", L("Apa kata yang sudah ke sana?", "What do visitors say?"), L(`Di pantai Indonesia, ${nf(D.count.clean)}% keluhan menyebut kebersihan. Lihat juga ulasan ${D.count.thai} atraksi Thailand dan sembilan bandara.`, `At Indonesian beaches, ${nf(D.count.clean)}% of complaints mention cleanliness. See also the reviews of ${D.count.thai} Thai attractions and nine airports.`), L("Baca ulasan", "See the reviews")],
    ["places", "beach", L("Tempat mana yang paling dicari?", "Which places do people look up?"), L(`${top[0]} memimpin dengan ${big(top[2])} pembacaan Wikipedia dalam setahun.`, `${top[0]} leads with ${big(top[2])} Wikipedia page views in a year.`), L("Lihat tempat", "See the places")],
    ["interest", "food", L("Kuliner, sejarah, atau alam?", "Food, history or nature?"), L("Kota paling banyak dicari, lalu pantai dan kuliner. Pengulas memberi nilai tertinggi untuk taman.", "Cities are looked up most, then beaches and food. Reviewers give parks the highest scores."), L("Lihat minat", "See the interests")]];
  $("#stage").innerHTML = Q.map(([, im]) => `<img class="photo" data-wait data-src="${wide(im)}" alt="">`).join("") + "<figcaption></figcaption>";
  $("#qs").innerHTML = Q.map(([k, , h, p, b], i) => `<li><button id="q-${i}" data-q="${i}" aria-expanded="false" aria-controls="a-${i}">${h}</button><div class="more" id="a-${i}"><div><p>${p}</p><a href="#${k}">${b}${icon("arrow")}</a></div></div></li>`).join("");
  ask = (i) => { $$("#qs li").forEach((e, j) => { e.classList.toggle("open", i === j); $("button", e).setAttribute("aria-expanded", i === j); }); $$("#stage img").forEach((e, j) => { e.classList.toggle("on", i === j); if (i === j && near) e.src = e.dataset.src; }); $("#stage figcaption").textContent = PHOTOS[Q[i][1]][lang]; asked = i; };
  ask(asked); deck();
  $$("[data-photo]").forEach((e) => { e.dataset.src = wide(e.dataset.photo); e.removeAttribute("data-photo"); });
  $("#lp").innerHTML = passOpts(S.pass); stamps();
}
function stamps() {
  const list = D.hosts.filter((h) => h !== S.pass).map((h) => [h, visa(S.pass, h)]).sort((a, b) => a[1].k - b[1].k), n = list.filter((x) => x[1].k === 0).length;
  $("#lsum").textContent = L(`Bebas visa ke ${n} dari ${list.length} negara`, `Visa free to ${n} of ${list.length} countries`);
  $("#stamps").innerHTML = list.map(([h, v]) => `<div class="stamp">${poster(h)}<div><b>${name(h)}</b><small>${v.t}</small></div></div>`).join("");
}

// Hero: country cards on a wheel that turns clockwise. The card nearest the top sets the background photo.
const ORDER = ["VN", "TH", "ID", "SG", "KH", "PH", "MY", "LA", "MM", "BN", "TL"], N = ORDER.length, SECONDS = 7;
const calm = matchMedia("(prefers-reduced-motion:reduce)");
let near = false, pos = 0, goal = null, turning = !calm.matches, hold = 0, drag = null, over = false, scene = null, layer = 0, asked = 0, ask;
const mod = (n) => ((n % N) + N) % N, away = (i) => { const d = mod(i - pos); return d > N / 2 ? d - N : d; };
function deck() {
  $("#deck").setAttribute("aria-label", L("Pilih negara", "Choose a country"));
  $("#deck").innerHTML = ORDER.map((h, i) => `<button class="k" id="k-${h}" data-k="${i}"><span class="in">${poster(h)}<b>${name(h)}</b></span></button>`).join("") + `<button class="arrow prev" id="prev" data-step="-1" aria-label="${L("Negara sebelumnya", "Previous country")}">${icon("arrow")}</button><button class="arrow next" id="next" data-step="1" aria-label="${L("Negara berikutnya", "Next country")}">${icon("arrow")}</button><div class="cap"><p></p><button id="turn" data-turn></button></div>`;
  scene = null; place();
}
function place() {
  $$(".k").forEach((e, i) => {
    const d = away(i), a = Math.abs(d);
    e.style.transform = `translate(${d * 106}%, ${d * d * 1.5}%) rotate(${d * 1.7}deg) scale(${1.02 - a * 0.035})`;
    e.style.opacity = Math.max(0, Math.min(1, (5.3 - a) * 2)); e.style.zIndex = 20 - Math.round(a);
  });
  const now = mod(Math.round(pos)); if (scene !== now) show(now);
}
function show(now) {
  const h = ORDER[now], p = PHOTOS[h], first = scene == null, im = $$("#bg img")[(layer ^= 1)], old = $$("#bg img")[layer ^ 1];
  scene = now;
  $$(".k").forEach((e, i) => { e.tabIndex = i === now ? 0 : -1; i === now ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current"); });
  $(".cap p").innerHTML = `<b>${esc(p[lang])}, ${name(h)}.</b> ${big(last(h))} ${L("kunjungan pada 2025", "visits in 2025")}`;
  $("#turn").innerHTML = icon(turning ? "pause" : "play"); $("#turn").setAttribute("aria-label", turning ? L("Hentikan putaran", "Stop the turning") : L("Putar lagi", "Start turning"));
  im.onload = () => { if (scene === now) { im.classList.add("on"); old.classList.remove("on"); } };
  im.classList.remove("on"); im.src = wide(h);
  if (turning && !first) new Image().src = wide(ORDER[mod(now - 1)]);
}
const step = (n) => { goal = Math.round(goal ?? pos) + n; hold = performance.now() + 4000; };
{
  const el = $("#deck"); let before = 0;
  const frame = (t) => {
    const dt = Math.min(0.1, (t - before) / 1000); before = t;
    if (!$("#land").hidden && !document.hidden && !drag) {
      if (goal != null) { pos = calm.matches || Math.abs(goal - pos) < 0.002 ? goal : pos + (goal - pos) * (1 - Math.exp(-dt * 7)); if (pos === goal) goal = null; place(); }
      else if (turning && !over && t > hold && scrollY < innerHeight) { pos -= dt / SECONDS; place(); }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  el.addEventListener("pointerover", (e) => { over = e.pointerType === "mouse" && !!e.target.closest("button"); });
  el.addEventListener("pointerleave", () => { over = false; });
  el.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) over = true; });
  el.addEventListener("focusout", () => { over = false; });
  el.addEventListener("pointerdown", (e) => { if (!e.button) drag = { x: e.clientX, pos, far: false }; });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x; if (!drag.far && Math.abs(dx) < 6) return;
    drag.far = true; goal = null; pos = drag.pos - dx / ($(".k").offsetWidth * 1.06); place();
  });
  let moved = false;
  const end = () => { if (!drag) return; moved = drag.far; drag = null; if (moved) step(0); };
  addEventListener("pointerup", end); addEventListener("pointercancel", end);
  el.addEventListener("click", (e) => {
    if (moved) { moved = false; return; }
    const b = e.target.closest("button"); if (!b) return;
    if ("turn" in b.dataset) { turning = !turning; hold = 0; over = false; $("#turn").innerHTML = icon(turning ? "pause" : "play"); $("#turn").setAttribute("aria-label", turning ? L("Hentikan putaran", "Stop the turning") : L("Putar lagi", "Start turning")); return; }
    if (b.dataset.step) return step(+b.dataset.step);
    if (+b.dataset.k !== scene) return step(Math.round(away(+b.dataset.k) + pos) - Math.round(pos));
    S.c = ORDER[scene]; save(); location.hash = "overview";
  });
  el.addEventListener("keydown", (e) => { const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!n) return; e.preventDefault(); const to = mod(scene + n); step(n); if (e.target.matches(".k")) $("#k-" + ORDER[to]).focus(); });
  if (matchMedia("(hover:hover)").matches && !calm.matches)
    $("#hero").addEventListener("pointermove", (e) => { $("#bg").style.transform = `translate(${(0.5 - e.clientX / innerWidth) * 28}px, ${(0.5 - e.clientY / innerHeight) * 18}px)`; });
  $("#qs").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b) ask(+b.dataset.q); });
  $("#qs").addEventListener("pointerover", (e) => { const b = e.target.closest("[data-q]"); if (b && e.pointerType === "mouse") ask(+b.dataset.q); });
}

// Rows of cards drift to the left and start over. They wait while someone points at, touches or tabs into them.
let belts = [], grab = null;
addEventListener("pointermove", (e) => { if (!grab) return; const { b, x, from } = grab, dx = e.clientX - x; if (!grab.far && Math.abs(dx) < 6) return; grab.far = true; b.el.classList.add("drag"); b.el.scrollLeft = (((from - dx) % b.loop) + b.loop) % b.loop; });
addEventListener("pointerup", () => { const g = grab; setTimeout(() => { grab = null; g?.b.el.classList.remove("drag"); }); });
function roll(at = []) {
  $$(".twin").forEach((e) => e.remove());
  belts = $$(".strip,.vis,.stamps,.roll,.th").filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 4).map((el, i) => {
    const kids = [...el.children];
    kids.forEach((k) => { const c = k.cloneNode(true); c.classList.add("twin"); c.setAttribute("aria-hidden", "true"); c.tabIndex = -1; [c, ...$$("[id]", c)].forEach((x) => x.removeAttribute("id")); el.append(c); });
    const b = { el, loop: el.children[kids.length].offsetLeft - kids[0].offsetLeft, pos: at[i] || 0, wait: 0, over: false };
    el.scrollLeft = b.pos;
    if (el.dataset.belt) return Object.assign(el.belt, b), el.belt;
    el.dataset.belt = 1; el.belt = b;
    el.addEventListener("pointerenter", (e) => { b.over = e.pointerType === "mouse"; });
    el.addEventListener("pointerleave", () => { b.over = false; });
    el.addEventListener("touchstart", () => { b.wait = performance.now() + 3000; }, { passive: true });
    el.addEventListener("touchend", () => { b.wait = performance.now() + 2500; });
    el.addEventListener("wheel", () => { b.wait = performance.now() + 1500; }, { passive: true });
    el.addEventListener("dragstart", (e) => e.preventDefault());
    el.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && !e.button) grab = { b, x: e.clientX, from: el.scrollLeft, far: false }; });
    el.addEventListener("click", (e) => { if (grab?.far) { e.preventDefault(); e.stopPropagation(); } }, true);
    return b;
  });
  watch();
}
{
  let before = 0;
  const go = (t) => {
    const dt = Math.min(0.1, (t - before) / 1000); before = t;
    for (const b of document.hidden ? [] : belts) {
      const r = b.el.getBoundingClientRect(), held = b.over || t < b.wait || b.el.matches(":focus-within:has(:focus-visible)") || S.still || calm.matches || $("#dlg").open || document.documentElement.classList.contains("intro");
      if (held || r.bottom < 0 || r.top > innerHeight) { b.pos = b.el.scrollLeft; continue; }
      b.pos = (b.pos + dt * 26) % b.loop; b.el.scrollLeft = b.pos;
    }
    requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
}

// each tab loads its own data the first time it is opened
const PACK = ["guide", "pics", "credits", "reviews"], NEED = { overview: ["map"], explore: PACK, plan: PACK, local: PACK, reviews: PACK, places: ["pics", "credits"], method: ["guide", "pics", "credits"] }, coming = {};
const load = (f) => (coming[f] ??= new Promise((ok, no) => { const s = document.createElement("script"); s.src = `assets/data/${f}.js`; s.onload = ok; s.onerror = () => { delete coming[f]; s.remove(); no(); }; document.head.append(s); }));
// the big photos next to the questions wait until that part of the page is close
new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { near = true; ask?.(asked); o.disconnect(); } }, { rootMargin: "300px" }).observe($("#stage"));

let shown = null;
function render() {
  if (window.GUIDE && !HUB) { HUB = GUIDE.hubs; mix(); }
  const tab = location.hash.slice(1), v = Object.hasOwn(VIEW, tab) ? VIEW[tab] : null, dark = document.documentElement.dataset.theme === "dark", keep = document.activeElement?.id, at = shown === tab ? belts.map((b) => b.pos) : [];
  document.documentElement.lang = lang;
  $("#land").hidden = !!v; $("#app").hidden = !v;
  $$("[data-tools]").forEach((e, i) => (e.innerHTML = `<button class="tool" id="lang${i}" data-lang aria-label="${L("Switch to English", "Ganti ke bahasa Indonesia")}">${L("EN", "ID")}</button><button class="tool" id="dark${i}" data-dark aria-label="${dark ? L("Mode terang", "Light mode") : L("Mode gelap", "Dark mode")}">${icon(dark ? "sun" : "moon")}</button>${calm.matches ? "" : `<button class="tool" id="still${i}" data-toggle="still" aria-pressed="${S.still}" aria-label="${L("Hentikan kartu yang bergerak", "Stop the moving cards")}">${icon(S.still ? "play" : "pause")}</button>`}`));
  if (v) {
    $("#nav").setAttribute("aria-label", L("Bagian dashboard", "Dashboard sections"));
    $("#nav").innerHTML = Object.entries(VIEW).map(([k, x]) => `<a id="n-${k}" href="#${k}"${k === tab ? ' aria-current="page"' : ""}>${icon(x.ic)}${x.n()}</a>`).join("");
    $("#view").classList.toggle("enter", shown !== tab);
    const wait = (NEED[tab] || []).filter((f) => !window[f.toUpperCase()]);
    if (wait.length) {
      const now = () => location.hash.slice(1) === tab;
      $("#view").innerHTML = `<p class="card" role="status">${L("Memuat data...", "Loading the data...")}</p>`; belts = [];
      Promise.all(wait.map(load)).then(() => now() && render(), () => now() && ($("#view").innerHTML = `<p class="card" role="alert">${L("Datanya gagal dimuat. Periksa koneksimu.", "The data did not load. Check your connection.")} <button class="link" data-retry>${L("Coba lagi", "Try again")}</button></p>`));
    } else { $("#view").innerHTML = v.html(); v.after?.(); }
    document.title = `${v.n()} | Arrivals`;
    if (shown !== tab) { scrollTo(0, 0); const n = $("#nav [aria-current]"); n.parentNode.scrollLeft = n.offsetLeft - 60; }
  } else {
    landing(); document.title = L("Arrivals: pariwisata ASEAN", "Arrivals: ASEAN tourism");
    if (shown && Object.hasOwn(VIEW, shown)) { const t = tab && document.getElementById(tab); t ? t.scrollIntoView() : scrollTo(0, 0); }
  }
  shown = tab || "top"; roll(at); watch();
  if (keep) document.getElementById(keep)?.focus({ preventScroll: true });
}
const save = () => store.set("arrivals", JSON.stringify(S));

document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-open],[data-shut],[data-keep],[data-mix],[data-next],[data-keepday]"), dlg = $("#dlg");
  if (e.target === dlg) return dlg.close();
  if (g) {
    const d = g.dataset;
    if (d.open) return open(d.open);
    if ("shut" in d) return dlg.close();
    if (d.keep) { S.saved = S.saved.includes(d.keep) ? S.saved.filter((x) => x !== d.keep) : [...S.saved, d.keep]; save(); render(); const y = dlg.scrollTop; open(d.keep); dlg.scrollTop = y; return $("#keep").focus({ preventScroll: true }); }
    if (d.keepday) { S.saved = [...new Set([...S.saved, ...JSON.parse(d.keepday)])]; save(); return render(); }
    if ("mix" in d && location.hash === "#plan") { mix(); return render(); }
    if ("mix" in d) { const now = found().slice(0, seen12).map((x) => x.n); S.seen = [...new Set([...S.seen, ...now])]; if (S.seen.length > GUIDE.items.length - 12) S.seen = now; save(); mix(); seen12 = 12; return render(); }
    const first = found()[seen12]; seen12 += 12; render(); return $("#g-" + GUIDE.items.indexOf(first))?.focus({ preventScroll: true });
  }
  const b = e.target.closest("[data-set],[data-lang],[data-dark],[data-toggle],[data-retry]"); if (!b) return;
  const d = b.dataset;
  if ("lang" in d) store.set("lang", (lang = L("en", "id")));
  else if ("dark" in d) { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = t; store.set("theme", t); }
  else if (d.toggle) S[d.toggle] = !S[d.toggle];
  else if ("retry" in d) return render();
  else if (d.set === "likes") S.likes = S.likes.includes(d.val) ? S.likes.filter((x) => x !== d.val) : [...S.likes, d.val];
  else S[d.set] = d.val;
  if (d.set === "xt") seen12 = 12;
  if (d.set === "gc") { S.gh = HUB[S.gc][0]; if (location.hash === "#local") S.pass = S.gh; dlg.close(); }
  if (d.go === "places") S[d.set === "pc" ? "theme" : "pc"] = "all"; // start from one filter, not two
  save();
  if (d.go) location.hash = d.go; else render();
});
document.addEventListener("change", (e) => {
  const k = e.target.dataset.key;
  if (k) { S[k] = e.target.value; if (k === "costc") S.city = 0; if (k[0] === "x") seen12 = 12; save(); render(); }
  if (e.target.id === "lp") { S.pass = e.target.value; save(); stamps(); roll(); watch(); }
});
document.addEventListener("input", (e) => {
  const t = e.target, k = { "n-days": "days", "n-level": "level", "n-rate": "rate" }[t.id];
  if (k) { S[k] = t.value; save(); costOut(); }
  if (t.dataset.w) { S.w[t.dataset.w] = +t.value; save(); matchOut(); }
});
addEventListener("hashchange", render);
addEventListener("resize", () => { line(); roll(belts.map((b) => b.pos)); });
document.fonts?.ready.then(() => roll(belts.map((b) => b.pos)));
const root = document.documentElement;
root.dataset.theme = store.get("theme") || root.dataset.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
render();
// keeps photos and fonts on the device, so a second visit hardly uses any data
if (location.protocol === "https:") navigator.serviceWorker?.register("sw.js").catch(() => {});
