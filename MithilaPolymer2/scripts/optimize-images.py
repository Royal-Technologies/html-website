"""Build web-ready images from the full-size originals in source-images/.

    python scripts/optimize-images.py

For every original it writes, under assets/img/<group>/:
  <slug>-<w>.avif / .webp   responsive sizes shown on the page (SEO/LCP friendly, ~20-80 KB each)
  <slug>-full.webp          larger version loaded only when the lightbox is opened

Add a new photo: drop the PNG/JPG in source-images/, add a line to IMAGES, re-run, then
reference it from the HTML with <picture> (copy an existing card). Needs: pip install pillow
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source-images"
OUT = ROOT / "assets" / "img"

# file stem in source-images/  ->  (output folder, widths for the page)
IMAGES = {
    "factory-exterior": ("factory", [480, 800, 1200], "mithila-polymer-factory-kabila-burichong-cumilla"),
    "mithila-polymer-logo-showcase": ("brand", [480, 800, 1200], None),
    "green-threaded-upvc-pipes": ("products", [480, 800], None),
    "white-upvc-pipes": ("products", [480, 800], None),
    "grey-upvc-pipes": ("products", [480, 800], None),
    "upvc-pipe-fittings": ("products", [480, 800], None),
    "slotted-upvc-pipes": ("products", [480, 800], None),
    "grey-upvc-plumbing-pipes": ("products", [480, 800], None),
    "upvc-poultry-pipes": ("products", [480, 800], None),
    "upvc-rib-filter-pipes": ("products", [480, 800], None),
}
FULL_MAX = 1600       # lightbox size cap (originals are <= 1586 wide, so no upscaling)
WEBP_Q, AVIF_Q = 80, 55


def resized(im, width):
    if im.width <= width:
        return im
    return im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)


def save(im, path, **kw):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, **kw)
    return path.stat().st_size


total = 0
for stem, (group, widths, slug) in IMAGES.items():
    slug = slug or stem
    src = next(SRC.glob(stem + ".*"))
    im = Image.open(src).convert("RGB")
    print(f"\n{slug}  (original {im.width}x{im.height}, {src.stat().st_size // 1024} KB)")
    for w in widths:
        r = resized(im, w)
        a = save(r, OUT / group / f"{slug}-{w}.avif", quality=AVIF_Q, speed=6)
        b = save(r, OUT / group / f"{slug}-{w}.webp", quality=WEBP_Q, method=6)
        total += a + b
        print(f"  {r.width:>4}w   avif {a // 1024:>4} KB   webp {b // 1024:>4} KB")
    full = resized(im, FULL_MAX)
    f = save(full, OUT / group / f"{slug}-full.webp", quality=WEBP_Q, method=6)
    total += f
    print(f"  full {full.width}w   webp {f // 1024:>4} KB  (lightbox)")
print(f"\nTotal written: {total // 1024} KB")
