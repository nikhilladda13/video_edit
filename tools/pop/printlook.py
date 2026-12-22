"""Pop-art print look that keeps the player recognisable: punchier colour, a fine Ben-Day screen in the shadows
(one plate colour, multiplied), a thin black key on strong edges, slight misregistration.
Usage: python3 printlook.py in out.png plate(red|blue) [cell=9]"""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance, ImageChops
src, dst, plate = sys.argv[1], sys.argv[2], sys.argv[3]
cell = int(sys.argv[4]) if len(sys.argv) > 4 else 9
P = {"red": (228, 35, 43), "blue": (30, 98, 176)}[plate]
rgba = Image.open(src).convert("RGBA"); alpha = rgba.split()[3]
im = rgba.convert("RGB")
im = ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(1.25)).enhance(1.35)
im = ImageOps.posterize(im, 5)
W, H = im.size; S = 3
g = im.convert("L")
dots = Image.new("RGB", (W * S, H * S), (255, 255, 255)); d = ImageDraw.Draw(dots)
for j, y in enumerate(range(0, H + cell, cell)):
    off = cell / 2 if j % 2 else 0
    for x in range(0, W + cell, cell):
        px = x + off
        v = g.getpixel((int(min(W - 1, px)), int(min(H - 1, y)))) / 255
        r = cell * S * 0.5 * max(0, 0.62 - v) / 0.62
        if r > 1:
            d.ellipse((px * S - r, y * S - r, px * S + r, y * S + r), fill=P)
dots = dots.resize((W, H), Image.LANCZOS)
out = ImageChops.multiply(im, dots)
ed = g.filter(ImageFilter.GaussianBlur(1.0)).filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 60 else 0)
ed = ImageChops.offset(ed, -2, -2)
out.paste(Image.new("RGB", (W, H), (20, 20, 20)), (0, 0), ed)
res = out.convert("RGBA"); res.putalpha(alpha); res.save(dst)
