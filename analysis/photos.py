"""Downloads every photo the page uses into assets/photos/. Run from the repo root: python analysis/photos.py
It can be run again at any time: files that are already there are skipped.
Photos are saved as small WebP files. A .jpg from an earlier version is converted instead of downloaded again, then removed.
assets/photos.js   country and theme photos from Unsplash: wide (1440), for phones (-m, 800) and as a card (-s)
assets/pics.js     one photo per place or dish, from Unsplash (img) or Wikimedia Commons (file): full and as a card (-s)
assets/credits.js  is written here: author and licence of each Wikimedia Commons photo."""
import html, io, json, os, re, time, urllib.error, urllib.parse, urllib.request

from PIL import Image, ImageOps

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


WIDE = {"": (1440, 900, 62), "-m": (800, 1000, 56)}
CARD = {"-s": (320, 400, 66)}
PLACE = {"": (800, 600, 66), "-s": (360, 270, 62)}
keep, before = set(), sum(e.stat().st_size for e in os.scandir(OUT)) if os.path.isdir(OUT) else 0


def save(name, url, sizes, old=""):
    """One source photo, cropped and written in every size. `old` is the ending of the earlier .jpg."""
    paths = {f"{OUT}{name}{end}.webp": size for end, size in sizes.items()}
    keep.update(paths)
    if all(map(os.path.exists, paths)):
        return
    jpg = f"{OUT}{name}{old}.jpg"
    if os.path.exists(jpg):
        data = open(jpg, "rb").read()
    else:
        data = get(url)
        time.sleep(0.5)
    photo = ImageOps.exif_transpose(Image.open(io.BytesIO(data))).convert("RGB")
    for path, (w, h, quality) in paths.items():
        part = min(1, photo.width / w, photo.height / h)  # never enlarge
        ImageOps.fit(photo, (round(w * part), round(h * part)), Image.LANCZOS).save(path, quality=quality, method=6)
    print(name, "converted" if os.path.exists(jpg) else "downloaded", sum(map(os.path.getsize, paths)) // 1024, "KB")


os.makedirs(OUT, exist_ok=True)
photos, pics = load("photos", "PHOTOS"), load("pics", "PICS")
unsplash = lambda img, size: f"https://images.unsplash.com/photo-{img}?{size}&fit=crop&q=75&fm=jpg"
for name, p in photos.items():
    save(name, unsplash(p["img"], "w=1920&h=1200"), WIDE)
    save(name, unsplash(p["img"], "w=640&h=800"), CARD, old="-s")
for p in pics.values():
    if "img" in p and not p["p"].endswith("-s"):  # -s: the card of a country or theme above
        save(p["p"], unsplash(p["img"], "w=960&h=720"), PLACE)

files = {p["file"].replace("_", " "): p for p in pics.values() if "file" in p}
credits, skipped, titles = {}, [], list(files)
for i in range(0, len(titles), 25):
    query = urllib.parse.urlencode({"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 960,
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
        save(files[title]["p"], info["thumburl"], PLACE)
        by = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", meta.get("Artist", "")))).strip()
        by = re.sub(r"\[\S+ ([^\]]+)\]", r"\1", by)  # a wiki link keeps only its text
        credits[files[title]["p"]] = {"by": by[:80] or "Wikimedia Commons", "lic": licence, "url": meta.get("LicenseUrl", ""), "page": info["descriptionurl"]}
with open("assets/credits.js", "w", encoding="utf-8", newline="\n") as f:
    f.write("window.CREDITS=" + json.dumps(credits, ensure_ascii=False, sort_keys=True).replace("}, ", "},\n") + ";\n")
# photos that no page uses any more: converted .jpg files and photos that were replaced by a better one
gone = sorted(f for f in os.listdir(OUT) if f.endswith((".jpg", ".webp")) and OUT + f not in keep)
for f in gone:
    os.remove(OUT + f)
if gone:
    print(f"removed {len(gone)} files that are no longer used:", ", ".join(gone[:8]) + (" and more" if len(gone) > 8 else ""))
for s in skipped:
    print("left out, the page shows an icon instead:", s)
after = sum(e.stat().st_size for e in os.scandir(OUT))
print(f"OK: {len(keep)} photo files, {len(credits)} with a Wikimedia Commons credit, {before / 1e6:.1f} MB before, {after / 1e6:.1f} MB now")
