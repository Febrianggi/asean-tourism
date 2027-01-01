"""Downloads the 16 photos listed in assets/photos.js into assets/photos/. Run from the repo root: python analysis/photos.py
Each photo is saved twice: <name>.jpg (1920 x 1200, hero and sections) and <name>-s.jpg (640 x 800, cards).
Photos are free to use under the Unsplash licence (https://unsplash.com/license)."""
import json, os, urllib.request

P = json.loads(open("assets/photos.js", encoding="utf-8").read()[len("window.PHOTOS="):].rstrip(";\n"))
os.makedirs("assets/photos", exist_ok=True)
for name, p in P.items():
    for suffix, size in (("", "w=1920&h=1200"), ("-s", "w=640&h=800")):
        path = f"assets/photos/{name}{suffix}.jpg"
        if os.path.exists(path):
            continue
        url = f"https://images.unsplash.com/photo-{p['img']}?{size}&fit=crop&q=75&fm=jpg"
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "asean-tourism"}), timeout=60) as r:
            data = r.read()
        assert data[:2] == b"\xff\xd8", f"{name}: not a JPEG"
        open(path, "wb").write(data)
        print(path, len(data) // 1024, "KB")
print("OK: 32 photo files in assets/photos")
