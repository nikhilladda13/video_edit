"""Turn a photo into a pop-art print: Ben-Day dots in one plate colour, a black key for shadows, a yellow highlight plate, slight misregistration.
Usage: python3 halftone.py in.jpg out.png plate(red|blue) [cell=11]"""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageChops
src, dst, plate = sys.argv[1], sys.argv[2], sys.argv[3]
cell = int(sys.argv[4]) if len(sys.argv) > 4 else 11
P = {"red": (228, 35, 43), "blue": (30, 98, 176)}[plate]
Y, K, PAPER = (255, 210, 31), (20, 20, 20), (248, 242, 226)
im = Image.open(src).convert("RGB")
W, H = im.size
S = 3  # supersample
g = ImageOps.autocontrast(im.convert("L"), cutoff=2)
big = Image.new("RGB", (W * S, H * S), PAPER)
d = ImageDraw.Draw(big)
# yellow plate: flat tint where the photo is mid-bright (skin, highlights) -> warm print
for y in range(0, H, cell):
    for x in range(0, W, cell):
        v = g.getpixel((min(W - 1, x + cell // 2), min(H - 1, y + cell // 2))) / 255
        if 0.45 < v < 0.9:
            r = cell * S * 0.36 * (1 - abs(v - 0.68) / 0.23)
            if r > 1:
                cx, cy = (x + cell / 2) * S + 4, (y + cell / 2) * S + 3
                d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=Y)
# plate dots (45 deg screen approximated by offsetting every other row)
for j, y in enumerate(range(0, H + cell, cell)):
    off = cell / 2 if j % 2 else 0
    for x in range(0, W + cell, cell):
        px, py = x + off, y
        v = g.getpixel((int(min(W - 1, px)), int(min(H - 1, py)))) / 255
        r = cell * S * 0.62 * (1 - v) ** 0.9
        if r > 1.2:
            cx, cy = px * S, py * S
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=P)
big = big.resize((W, H), Image.LANCZOS)
# black key: deep shadows + edges, shifted 3px for misregistration
sh = g.point(lambda v: 255 if v < 52 else 0).filter(ImageFilter.MedianFilter(5))
ed = g.filter(ImageFilter.GaussianBlur(1.2)).filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 38 else 0).filter(ImageFilter.MaxFilter(3))
key = ImageChops.lighter(sh, ed).filter(ImageFilter.MedianFilter(3))
key = ImageChops.offset(key, -3, -2)
big.paste(Image.new("RGB", (W, H), K), (0, 0), key)
big.save(dst)
