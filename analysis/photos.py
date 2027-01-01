"""Downloads every photo the page uses into assets/photos/. Run from the repo root: python analysis/photos.py
It can be run again at any time: files that are already there are skipped.
assets/photos.js   country and theme photos from Unsplash, saved large and as a card (-s)
assets/pics.js     one photo per place or dish, from Unsplash (img) or Wikimedia Commons (file)
assets/credits.js  is written here: author and licence of each Wikimedia Commons photo."""
import html, json, os, re, time, urllib.error, urllib.parse, urllib.request

OUT, UA = "assets/photos/", {"User-Agent": "asean-tourism/1.0 (https://github.com/Febrianggi/asean-tourism)"}
load = lambda name, var: json.loads(open(f"assets/{name}.js", encoding="utf-8").read()[len(f"window.{var}="):].rstrip(";\n"))


def get(url):
    for wait in (5, 20, 60, 0):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or not wait:
                raise
            print(f"  the server asks to slow down, waiting {wait} s")
            time.sleep(wait)


def save(name, url):
    path = f"{OUT}{name}.jpg"
    if os.path.exists(path):
        return
    data = get(url)
    assert data[:2] == b"\xff\xd8" or data[:4] == b"\x89PNG", f"{name}: not an image"
    with open(path, "wb") as f:
        f.write(data)
    print(f"{path} {len(data) // 1024} KB")
    time.sleep(0.5)


os.makedirs(OUT, exist_ok=True)
photos, pics = load("photos", "PHOTOS"), load("pics", "PICS")
unsplash = lambda img, size: f"https://images.unsplash.com/photo-{img}?{size}&fit=crop&q=75&fm=jpg"
for name, p in photos.items():
    save(name, unsplash(p["img"], "w=1920&h=1200"))
    save(name + "-s", unsplash(p["img"], "w=640&h=800"))
for p in pics.values():
    if "img" in p:
        save(p["p"], unsplash(p["img"], "w=960&h=720"))

files = {p["file"].replace("_", " "): p for p in pics.values() if "file" in p}
credits, skipped, titles = {}, [], list(files)
for i in range(0, len(titles), 25):
    query = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 640,
                                    "iiextmetadatafilter": "Artist|LicenseShortName|LicenseUrl", "titles": "|".join("File:" + t for t in titles[i:i + 25])})
    for page in json.loads(get("https://commons.wikimedia.org/w/api.php?" + query))["query"]["pages"].values():
        title = page["title"][len("File:"):]
        if "imageinfo" not in page:
            skipped.append(title)
            continue
        info = page["imageinfo"][0]
        meta = {k: v["value"] for k, v in info.get("extmetadata", {}).items()}
        licence = meta.get("LicenseShortName", "")
        if not re.match(r"(CC|Public domain|PD|No restrictions|GFDL|Attribution|FAL)", licence, re.I):
            skipped.append(f"{title} ({licence or 'no licence given'})")
            continue
        save(files[title]["p"], info["thumburl"])
        by = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", meta.get("Artist", "")))).strip()
        credits[files[title]["p"]] = {"by": by[:80] or "Wikimedia Commons", "lic": licence, "url": meta.get("LicenseUrl", ""), "page": info["descriptionurl"]}
with open("assets/credits.js", "w", encoding="utf-8", newline="\n") as f:
    f.write("window.CREDITS=" + json.dumps(credits, ensure_ascii=False, sort_keys=True).replace("}, ", "},\n") + ";\n")
for s in skipped:
    print("left out, the page shows an icon instead:", s)
print(f"OK: {len(os.listdir(OUT))} photo files, {len(credits)} with a Wikimedia Commons credit")
