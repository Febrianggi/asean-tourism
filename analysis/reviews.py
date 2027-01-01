"""Summarises three open review sets into assets/data/reviews.js. No review text and no reviewer name is stored.
Clone these into one folder first, then run: python analysis/reviews.py <folder>
https://github.com/S09Z/IS_Project_Thailand_Tourism_Recommendation
https://github.com/calich88/Dataset-Airport-Reviews
https://github.com/sandykurniawan/ID-CoastSent-Dataset"""
import glob, json, re, sys
import pandas as pd

find = lambda name: glob.glob(f"{sys.argv[1]}/**/{name}", recursive=True)[0]

# Thailand: attractions with at least 500 TripAdvisor reviews, without transport and shops, star split and who they went with
d = pd.read_parquet(find("combined_details.parquet")).drop_duplicates("location_id")
stars, who = [f"rating_{i}_review_count" for i in range(1, 6)], ["trip_types_" + k for k in ("solo", "couples", "family", "friends")]
d = d[(d[stars].sum(axis=1) >= 500) & ~d.tags.str.contains("Shuttles|Transportation|Specialty Shops|Shopping Malls|Movie Theaters")]
thai = [[r["name"].strip(), r["geo_location_name"], r["tags"].split(", ")[0], r["web_url"].split("?")[0], [int(r[s]) for s in stars], [int(r[w]) for w in who]] for r in d.to_dict("records")]
thai.sort(key=lambda r: -sum(r[4]))

# nine airports: Google Maps stars, August 2023 to August 2026
a = pd.read_csv(find("airport_reviews_9_sea.csv"), low_memory=False)
airports = [[n, h, [int((g.rating == i).sum()) for i in range(1, 6)]] for (n, h), g in a.groupby(["place_name", "country"])]
airports.sort(key=lambda r: -sum(i * x for i, x in enumerate(r[2], 1)) / sum(r[2]))

# Indonesian coast: topics in the reviews that most annotators called positive or negative
# the sample has equal numbers per star, so only shares inside each group are reported, never an average rating
TOPICS = {
    "clean": r"sampah|kotor|bersih|kumuh|jorok|\bbau\b",
    "money": r"mahal|murah|tiket|parkir|bayar|harga|pungli|biaya|tarif|retribusi",
    "view": r"indah|pemandangan|sunset|sunrise|cantik|matahari",
    "family": r"keluarga|anak",
    "shade": r"sejuk|teduh|rindang|pohon|cemara|adem",
    "facility": r"toilet|kamar mandi|\bwc\b|mushol|fasilitas|gazebo",
    "access": r"akses|jalanan|jalannya|jalan rusak|jalan masuk|berlubang",
    "food": r"makan|warung|kuliner|seafood|minum",
    "care": r"terawat|perawatan|pengelola",
    "staff": r"petugas|ramah|pelayanan|preman",
}
c = pd.read_csv(find("full_dataset_clean.csv"))
coast = {}
for label in ("Positive", "Negative"):
    t = c[c["Major Vote"] == label].clean_review.astype(str).str.lower()
    coast[label.lower()] = dict(n=len(t), topics=sorted(([k, round(float(t.str.contains(p).mean()) * 100, 1)] for k, p in TOPICS.items()), key=lambda x: -x[1]))
coast.update(total=len(c), places=int(c.name.nunique()), provinces=int(c.province.nunique()))

out = json.dumps(dict(thai=thai, airports=airports, coast=coast), ensure_ascii=False, separators=(",", ":")).replace("]],[", "]],\n[")
open("assets/data/reviews.js", "w", encoding="utf-8", newline="\n").write("window.REVIEWS=" + out + ";\n")
print(len(thai), "attractions,", len(airports), "airports,", coast)
