"""Refresh the homepage Instagram gallery.

Fetches the shop's Behold JSON feed (free plan: 6 posts, updated once a day),
saves each post's picture into ig/ and writes ig/feed.json for the homepage.
Visitors then load the gallery from smgply.in itself, so the gallery is fast
and never counts against Behold's monthly view limit.
"""
import html
import json
import os
import re
import sys
import urllib.request

FEED = os.environ.get("BEHOLD_FEED_URL", "https://feeds.behold.so/EupiLfd3qY3PwB6MU2yX")
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "ig")
SIZES = (("medium", 700), ("large", 1000))
TYPES = {"VIDEO": "reel", "CAROUSEL_ALBUM": "album"}
EXT = {"image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "image/avif": "avif"}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "smgply-gallery-refresh"})
    return urllib.request.urlopen(req, timeout=40)


def short_caption(p):
    text = html.unescape(p.get("caption") or p.get("prunedCaption") or "").strip()
    text = re.sub(r"#\S+", "", text)            # drop hashtags
    text = text.split("\n")[0].strip()           # first line only
    text = re.sub(r"\s+", " ", text)
    if len(text) > 120:
        text = text[:117].rsplit(" ", 1)[0].rstrip(",.;:!-") + "…"
    return text


def main():
    data = json.load(fetch(FEED))
    posts = [p for p in data.get("posts", []) if p.get("permalink", "").startswith("https://www.instagram.com/")]
    if not posts:
        print("Feed returned no posts; keeping the current gallery.")
        return 0

    os.makedirs(OUT, exist_ok=True)
    existing = set(os.listdir(OUT))
    keep = {"feed.json"}
    items = []
    for p in posts:
        pid = re.sub(r"\D", "", str(p.get("id", "")))
        sizes = p.get("sizes") or {}
        images = {}
        for key, width in SIZES:
            src = (sizes.get(key) or {}).get("mediaUrl")
            if not src or not pid:
                continue
            name = next((f for f in existing if f.startswith(f"{pid}-{width}.")), None)
            if not name:
                res = fetch(src)
                ext = EXT.get(res.headers.get_content_type(), "jpg")
                name = f"{pid}-{width}.{ext}"
                with open(os.path.join(OUT, name), "wb") as fh:
                    fh.write(res.read())
                print("saved", name)
            keep.add(name)
            images[width] = "/ig/" + name
        if not images:
            continue
        items.append({
            "type": TYPES.get(p.get("mediaType"), "photo"),
            "link": p["permalink"],
            "date": (p.get("timestamp") or "")[:10],
            "caption": short_caption(p),
            "images": images,
        })

    if not items:
        print("No pictures could be saved; keeping the current gallery.")
        return 0

    feed = {"username": data.get("username") or "smgply",
            "posts": items}
    with open(os.path.join(OUT, "feed.json"), "w", encoding="utf-8") as fh:
        json.dump(feed, fh, ensure_ascii=False, indent=1)
        fh.write("\n")

    for f in existing - keep:
        os.remove(os.path.join(OUT, f))
        print("removed", f)
    print(f"{len(items)} posts written")
    return 0


if __name__ == "__main__":
    sys.exit(main())
