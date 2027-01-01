"""Checks the raw files, the built data and the fixed numbers in the page text. Run: python tests/check_data.py"""
import csv, json, os, re

rows = lambda f: list(csv.DictReader(open("data/raw/" + f, encoding="utf-8")))
D = json.loads(open("assets/data/data.js", encoding="utf-8").read()[len("window.DATA="):].rstrip(";\n"))
C, H = D["countries"], D["hosts"]
assert len(H) == 11

# the eleven countries add up to the ASEAN total in every year
for i, y in enumerate(D["years"]):
    assert sum(C[h]["arrivals"][i] or 0 for h in H) == D["asean"][i], y

# origins with every country known add up to the ASEAN column
n = 0
for r in rows("arrivals_origin_2025.csv"):
    if all(r[h] for h in H):
        n += 1
        assert sum(int(r[h]) for h in H) == int(r["ASEAN"]), r
assert n, "no complete origin rows"

# receipts, GDP share and spending per visit follow from the World Bank file
for r in rows("worldbank_2025.csv"):
    c = C[r["iso2"]]
    if not r["travel_pct_service_exports"]:
        assert c["receipts"] is None and c["gdpShare"] is None
        continue
    v = float(r["service_exports_usd"]) * float(r["travel_pct_service_exports"]) / 100
    assert abs(c["receipts"] - v) < 1 and abs(c["gdpShare"] - v / float(r["gdp_usd"]) * 100) < .01
    assert abs(c["perVisitor"] - v / c["arrivals"][-1]) < 1

# each country sorts the other 198 passports into four groups
for h in H:
    c = C[h]
    assert c["visaFree"] + c["visaArrival"] + c["visaOnline"] + c["visaBefore"] == D["passports"] - 1, h
    assert all(x[2] > 0 for x in c["places"]) and c["posts"]

# reviews: counts only, no text from a reviewer
V = json.loads(open("assets/data/reviews.js", encoding="utf-8").read()[len("window.REVIEWS="):].rstrip(";\n"))
assert all(sum(r[4]) >= 500 and len(r) == 6 and r[3].startswith("https://www.tripadvisor.com/") and sum(r[5]) for r in V["thai"])
assert len(V["airports"]) == 9 and sum(sum(a[2]) for a in V["airports"]) == 33257
assert V["coast"]["negative"]["topics"][0][0] == "clean" and [x[0] for x in V["coast"]["positive"]["topics"][:2]] == ["view", "shade"]

# numbers typed into the page text
page = open("index.html", encoding="utf-8").read()
assert f'{D["asean"][-1] / 1e6:.1f} million' in page and str(D["gravity"]["n"]) in page
assert all(D["origins"]["ID"]["visa"][h].isdigit() for h in H if h != "ID")
free = D["gravity"]["coef"]["free"]
assert free[1] > 0 > D["gravity"]["checks"]["noAsean"][1], "the page says the visa result fades outside ASEAN"
assert sorted(D["interest"], key=D["interest"].get, reverse=True)[:3] == ["city", "beach", "food"]
assert D["ratings"][0][0].startswith("parks") and D["ratings"][-1][0] == "restaurants"
assert sorted((h for h in H if C[h]["gdpShare"]), key=lambda h: -C[h]["gdpShare"])[:3] == ["LA", "TH", "KH"]
assert len(re.findall("data-en=", page)) == len(re.findall(r'data-en="[^"]+"', page))
photos = json.loads(open("assets/data/photos.js", encoding="utf-8").read()[len("window.PHOTOS="):].rstrip(";\n"))
assert set(photos) == set(H) | set(D["interest"])
missing = [p["file"] + s for p in photos.values() for s in ("", "-m", "-s") if not os.path.exists(f"assets/photos/{p['file']}{s}.webp")]
pics = json.loads(open("assets/data/pics.js", encoding="utf-8").read()[len("window.PICS="):].rstrip(";\n"))
credits = json.loads(open("assets/data/credits.js", encoding="utf-8").read()[len("window.CREDITS="):].rstrip(";\n"))
# every guide entry has text in two languages, and a price only with a source and a rate
G = json.loads(open("assets/data/guide.js", encoding="utf-8").read()[len("window.GUIDE="):].rstrip(";\n"))
names = [g["n"] for g in G["items"]]
assert len(set(names)) == len(names) == len(list(csv.DictReader(open("data/raw/guide.csv", encoding="utf-8"))))
assert set(pics) <= set(names) and {p[0] for h in H for p in C[h]["places"]} <= set(names)
for g in G["items"]:
    assert g["h"] in H and g["t"] in {*D["interest"], "spot", "fun", "park"} and len(g["s"]) == 2 and all(len(s) > 60 for s in g["s"]), g["n"]
    if "p" in g:
        lo, hi, cur, *what, src = g["p"]
        assert 0 <= lo <= hi and cur in G["rates"] and all(what) and G["sources"][src][1].startswith("https://"), g["n"]
own = {n: p for n, p in pics.items() if "same" not in p}
assert all(pics[n]["same"] in photos for n in set(pics) - set(own))
missing += [p["p"] + s for p in own.values() for s in ("", "-s") if ("file" not in p or p["p"] in credits) and not os.path.exists(f"assets/photos/{p['p']}{s}.webp")]
# each photo sits in the folder of its own country
assert all(p["p"].split("/")[0] == photos[g["h"]]["file"].split("/")[0] for g in G["items"] if (p := own.get(g["n"])))
if any("file" in p for p in pics.values()) and not credits:
    missing.append("credits.js")
hub = {k: v[0] for k, v in G["hubs"].items()}
assert all("c" not in g or hub[g["c"]] == g["h"] for g in G["items"]) and set(hub) == {g["c"] for g in G["items"] if "c" in g}
local = [g for g in G["items"] if "l" in g]
assert all(g["l"][5] in G["sources"] and g["l"][2] == g["p"][2] and g["l"][1] <= g["p"][0] for g in local), "a resident ticket costs more than a foreign one"
assert len(local) == sum(1 for _ in open("data/raw/local_prices.csv", encoding="utf-8")) - 1
assert D["count"]["guide"] == len(names) and D["count"]["hubs"] == len(hub)
heavy = [f for d, _, files in os.walk("assets/photos") for f in files if os.path.getsize(os.path.join(d, f)) > 400_000]
assert not heavy, f"photos over 400 KB: {heavy}"
lost = [n for n in names if n not in pics or ("file" in pics[n] and pics[n]["p"] not in credits)]
if lost:
    print("no photo yet:", ", ".join(lost))
assert not missing, f"run python analysis/photos.py first, missing: {missing}"
print("OK: 11 countries, 14 years,", n, "complete origins,", len(names), "guide entries, page text matches the data")
