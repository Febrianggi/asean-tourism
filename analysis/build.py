"""Turns data/raw/*.csv into assets/data/data.js. Run from the repo root: python analysis/build.py"""
import json
import numpy as np
import pandas as pd
import statsmodels.api as sm
from sklearn.cluster import KMeans
from sklearn.metrics import adjusted_rand_score, silhouette_score
from sklearn.preprocessing import StandardScaler

RAW = "data/raw/"
H = ["BN", "KH", "ID", "LA", "MY", "MM", "PH", "SG", "TH", "TL", "VN"]
read = lambda f, **k: pd.read_csv(RAW + f, keep_default_na=False, na_values=[""], **k)
r = lambda x, d=4: None if pd.isna(x) else round(float(x), d)

total = read("arrivals_total.csv", index_col=0)
flows = read("arrivals_origin_2025.csv", index_col=0)
# Viet Nam is not listed for most origins: take it as ASEAN minus the other ten. Anything
# under 5,000 is left empty, because Viet Nam does not report that origin separately.
gap = flows["ASEAN"] - flows[[h for h in H if h != "VN"]].sum(axis=1)
flows["VN"] = flows["VN"].fillna(gap.where(gap > 5000))
places = read("origins.csv", index_col=0)
visa = read("visa_requirements.csv")
wb25, wb19 = read("worldbank_2025.csv", index_col=0), read("worldbank_2019.csv", index_col=0)
icp = read("price_levels_icp2021.csv", index_col=0)
diem = read("per_diem_dec2026.csv")
wiki = read("wikipedia_views.csv")
air = read("airports_scheduled.csv")


def km(a, b):
    la1, lo1, la2, lo2 = map(np.radians, [*places.loc[a, ["lat", "lon"]], *places.loc[b, ["lat", "lon"]]])
    h = np.sin((la2 - la1) / 2) ** 2 + np.cos(la1) * np.cos(la2) * np.sin((lo2 - lo1) / 2) ** 2
    return 6371 * 2 * np.arcsin(np.sqrt(h))


def free(v):
    return v == "visa free" or v.isdigit()


rule = {(a.Passport, a.Destination): a.Requirement for a in visa.itertuples()}

# 1. Benefits, access and cost per country
spend = lambda w: w.service_exports_usd * w.travel_pct_service_exports / 100
rc25, rc19 = spend(wb25), spend(wb19)
C = {}
for h in H:
    o = flows[h].drop(h).dropna()
    share = o / total.loc[h, "2025"]
    own = [rule[(p, h)] for p in visa.Passport.unique() if p != h]
    C[h] = dict(
        arrivals=[None if pd.isna(x) else int(x) for x in total.loc[h]],
        receipts=r(rc25[h], 0), receipts19=r(rc19[h], 0),
        gdpShare=r(rc25[h] / wb25.gdp_usd[h] * 100, 2), exportShare=r(wb25.travel_pct_service_exports[h], 1),
        perVisitor=r(rc25[h] / total.loc[h, "2025"], 0),
        recovery=r(total.loc[h, "2025"] / total.loc[h, "2019"] * 100, 1),
        top=[[k, int(v), r(v / total.loc[h, "2025"] * 100, 1)] for k, v in o.sort_values(ascending=False).head(8).items()],
        # lower bound: origins outside the 42 listed are not in the sum of squares
        hhi=r((share ** 2).sum() * 10000, 0),
        visaFree=sum(free(x) for x in own), visaArrival=own.count("visa on arrival"),
        visaOnline=own.count("e-visa") + own.count("eta"), visaBefore=own.count("visa required") + own.count("no admission"),
        airports=int((air.iso_country == h).sum()), large=int(((air.iso_country == h) & (air.type == "large_airport")).sum()),
        prices={k: r(icp.loc[h, k], 1) for k in icp.columns},
    )

# 2. Gravity model of 2025 visits: Poisson pseudo-maximum likelihood, origin and host fixed effects
border = {frozenset(x) for x in [("CN", "VN"), ("CN", "LA"), ("CN", "MM"), ("IN", "MM"), ("BD", "MM"), ("TH", "MM"), ("TH", "LA"),
          ("TH", "KH"), ("TH", "MY"), ("LA", "KH"), ("LA", "VN"), ("LA", "MM"), ("KH", "VN"), ("MY", "ID"), ("MY", "BN"), ("MY", "SG")]}
rows = []
for o in flows.index:
    if o == "TL":  # 331,074 visits to Malaysia from a country of about 1.4 million people looks like a coding error
        continue
    for h in H:
        if h in (o, "TL") or pd.isna(flows.loc[o, h]):
            continue
        rows.append(dict(o=o, h=h, y=flows.loc[o, h], lkm=np.log(km(o, h)), border=float(frozenset((o, h)) in border), free=float(free(rule[(o, h)]))))
G = pd.DataFrame(rows)


def ppml(d):
    X = pd.concat([d[["lkm", "border", "free"]], pd.get_dummies(d.o, drop_first=True, dtype=float), pd.get_dummies(d.h, drop_first=True, dtype=float)], axis=1)
    return sm.GLM(d.y, sm.add_constant(X), family=sm.families.Poisson()).fit(cov_type="cluster", cov_kwds={"groups": d.o.astype("category").cat.codes})


m = ppml(G)
coef = {k: [r(m.params[k]), *map(r, m.conf_int().loc[k]), r(m.pvalues[k])] for k in ["lkm", "border", "free"]}
checks = {"noMalaysia": ppml(G[G.h != "MY"]), "noCambodiaThailand": ppml(G[~((G.o.isin(["KH", "TH"])) & G.h.isin(["KH", "TH"]))]), "noAsean": ppml(G[~G.o.isin(H)])}
gravity = dict(n=len(G), origins=G.o.nunique(), hosts=G.h.nunique(), freeShare=r(G.free.mean() * 100, 1), coef=coef,
               corr=r(np.corrcoef(np.log(G.y), np.log(m.fittedvalues))[0, 1] ** 2, 3),
               checks={k: [r(v.params["free"]), *map(r, v.conf_int().loc["free"]), int(v.nobs)] for k, v in checks.items()})

# 3. What travellers rate: 980 TripAdvisor users, average rating per category (0 to 4)
cats = ["art galleries", "dance clubs", "juice bars", "restaurants", "museums", "resorts", "parks and picnic spots", "beaches", "theaters", "religious sites"]
R = read("travel_reviews_uci484.csv").iloc[:, 1:]
R.columns = cats
rng = np.random.default_rng(1)
boot = np.array([R.values[rng.integers(0, len(R), len(R))].mean(0) for _ in range(2000)])
ratings = sorted(([c, r(R[c].mean(), 3), r(np.percentile(boot[:, i], 2.5), 3), r(np.percentile(boot[:, i], 97.5), 3)] for i, c in enumerate(cats)), key=lambda x: -x[1])
Z = StandardScaler().fit_transform(R)
sil = {k: r(silhouette_score(Z, KMeans(k, n_init=20, random_state=1).fit_predict(Z)), 3) for k in range(2, 8)}
k = max(sil, key=sil.get)
lab = KMeans(k, n_init=50, random_state=1).fit_predict(Z)
ari = [adjusted_rand_score(lab[i], KMeans(k, n_init=10, random_state=s).fit_predict(Z[i])) for s in range(50) for i in [rng.choice(len(Z), int(.8 * len(Z)), replace=False)]]
segments = dict(k=k, silhouette=sil, stability=r(np.mean(ari), 3), groups=[dict(n=int((lab == g).sum()), z={c: r(Z[lab == g, i].mean(), 2) for i, c in enumerate(cats)}) for g in range(k)])

# 4. What people look up: English Wikipedia, December 2025 to November 2026
themes = ["heritage", "nature", "beach", "city", "food"]
best = wiki.groupby(["iso2", "theme"]).views.max().unstack().reindex(index=H, columns=themes)
rank = best.rank(pct=True)
for h in H:
    C[h]["themeViews"] = {t: None if pd.isna(best.loc[h, t]) else int(best.loc[h, t]) for t in themes}
    C[h]["themeScore"] = {t: r(rank.loc[h, t], 3) or 0 for t in themes}
    C[h]["places"] = [[a.name, a.theme, int(a.views), a.article] for a in wiki[wiki.iso2 == h].sort_values("views", ascending=False).rename(columns={"name": "nm"}).rename(columns={"nm": "name"}).itertuples(index=False)]
    C[h]["posts"] = [[a.post, int(a.lodging), int(a.meals), a.season if isinstance(a.season, str) else ""] for a in diem[diem.iso2 == h].itertuples()]
    C[h]["median"] = r(diem[diem.iso2 == h][["lodging", "meals"]].sum(axis=1).median(), 1)
interest = {t: int(best[t].median()) for t in themes}

origins = {o: dict(en=places.name_en[o], id=places.name_id[o], visa={h: rule[(o, h)] for h in H if h != o}, km={h: round(km(o, h)) for h in H if h != o}) for o in places.index}
out = dict(hosts=H, years=list(map(int, total.columns)), asean=[int(x) for x in total.loc["ASEAN"]], countries=C, origins=origins,
           gravity=gravity, ratings=ratings, segments=segments, interest=interest, passports=visa.Passport.nunique())
reviews = json.loads(open("assets/data/reviews.js", encoding="utf-8").read()[len("window.REVIEWS="):].rstrip(";\n"))
out["count"] = dict(guide=sum(1 for _ in open("data/raw/guide.csv", encoding="utf-8")) - 1, hubs=sum(1 for _ in open("data/raw/hubs.csv", encoding="utf-8")) - 1,
                    thai=len(reviews["thai"]), clean=reviews["coast"]["negative"]["topics"][0][1])
open("assets/data/data.js", "w", encoding="utf-8").write("window.DATA=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")

# travel guide: our own text, with a price only where a source gives one
guide, sources, rates = (pd.read_csv(f"data/raw/{f}.csv", keep_default_na=False) for f in ("guide", "guide_sources", "guide_rates"))
hubs = pd.read_csv("data/raw/hubs.csv", keep_default_na=False)
local, trips, top = (pd.read_csv(f"data/raw/{f}.csv", keep_default_na=False) for f in ("local_prices", "domestic_trips", "domestic_top"))
LOCAL = {n: [float(lo), float(hi), *rest] for n, lo, hi, *rest in local.itertuples(index=False)}
home = {h: dict(trips=next(([r.year, r.trips, [r.unit_id, r.unit_en], r.src] for r in trips.itertuples() if r.iso2 == h), None),
                top=[[[r.area_id, r.area_en], r.millions] for r in top.itertuples() if r.iso2 == h],
                period=next(([[r.period_id, r.period_en], r.src] for r in top.itertuples() if r.iso2 == h), None)) for h in sorted({*trips.iso2, *top.iso2})}
items = [dict(n=g["name"], h=g["iso2"], t=g["theme"], a=[g["area_id"], g["area_en"]], s=[g["id"], g["en"]],
              **(dict(p=[float(g["low"]), float(g["high"]), g["cur"], g["for_id"], g["for_en"], g["src"]]) if g["low"] != "" else {}),
              **({"c": g["hub"]} if g["hub"] else {}), **({"d": 1} if g["day"] else {}), **({"l": LOCAL[g["name"]]} if g["name"] in LOCAL else {})) for g in guide.to_dict("records")]
with open("assets/data/guide.js", "w", encoding="utf-8", newline="\n") as f:
    f.write("window.GUIDE=" + json.dumps(dict(items=items, home=home, hubs={x[0]: [x[1], [x[2], x[3]], x[4], x[5], x[6], x[7]] for x in hubs.itertuples(index=False)}, rates=dict(zip(rates.cur, map(float, rates.per_usd))), sources={k: [n, u] for k, n, u in sources.itertuples(index=False)}), ensure_ascii=False, separators=(",", ":")).replace("},{", "},\n{") + ";\n")

if __name__ == "__main__":
    for h in H:
        c = C[h]
        print(h, {x: c[x] for x in ["receipts", "gdpShare", "perVisitor", "recovery", "hhi", "visaFree", "visaArrival", "visaOnline", "visaBefore", "airports", "median"]}, c["top"][:2])
    print(gravity, ratings, segments, interest, sep="\n")
