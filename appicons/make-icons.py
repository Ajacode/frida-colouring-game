# Draws the Coloveo app icon: a leather notebook with a taped sheet and three paint dots. Original drawing.
import sys, random
from PIL import Image, ImageDraw, ImageFilter
OUT = sys.argv[1]
LEATHER, STITCH, BAND = (58, 42, 34), (150, 125, 100), (20, 17, 16)
SHEET, TAPE = (255, 252, 246), (242, 168, 29, 215)
DOTS = [(214, 51, 108), (242, 168, 29), (62, 142, 65)]

def icon(size, maskable=False):
    S = 1024  # draw big, shrink at the end (smooth edges)
    im = Image.new('RGBA', (S, S), LEATHER + (255,))
    rnd = random.Random(7); px = im.load()
    for _ in range(140000):   # leather grain
        x, y = rnd.randrange(S), rnd.randrange(S); d = rnd.randint(-9, 9)
        r, g, b, a = px[x, y]; px[x, y] = (max(0, r + d), max(0, g + d), max(0, b + d), 255)
    im = im.filter(ImageFilter.GaussianBlur(1.2))
    # soft light top-left, darker edges
    shade = Image.new('L', (S, S), 0); sd = ImageDraw.Draw(shade)
    for i in range(60):
        sd.ellipse([-S * .2 + i * 6, -S * .3 + i * 6, S * .9 - i * 4, S * .8 - i * 4], fill=int(i * 0.5))
    im = Image.composite(Image.new('RGBA', (S, S), (255, 255, 255, 255)), im, shade.point(lambda v: v // 3))
    d = ImageDraw.Draw(im, 'RGBA')
    k = 0.8 if maskable else 1.0      # maskable icons keep the drawing inside the safe circle
    c = S / 2
    def P(x, y): return (c + (x - c) * k, c + (y - c) * k)
    # stitching
    m = 70
    for (x0, y0, x1, y1) in [(m, m, S - m, m), (S - m, m, S - m, S - m), (S - m, S - m, m, S - m), (m, S - m, m, m)]:
        n = 26
        for i in range(n):
            if i % 2: continue
            a, b = i / n, (i + 1) / n
            d.line([P(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a), P(x0 + (x1 - x0) * b, y0 + (y1 - y0) * b)], fill=STITCH, width=int(6 * k))
    # elastic band
    bx = S - 190
    d.polygon([P(bx, 0 if not maskable else -200), P(bx + 34, 0 if not maskable else -200), P(bx + 34, S + 200), P(bx, S + 200)], fill=BAND)
    # the taped sheet, slightly tilted
    sheet = Image.new('RGBA', (S, S), (0, 0, 0, 0)); sdw = ImageDraw.Draw(sheet)
    w, h = 400, 520; x0, y0 = c - w / 2 - 50, c - h / 2 + 20
    sdw.rounded_rectangle([x0, y0, x0 + w, y0 + h], 10, fill=SHEET)
    for (cx, cy, r), col in zip([(x0 + 120, y0 + 330, 62), (x0 + 250, y0 + 220, 70), (x0 + 290, y0 + 380, 58)], DOTS):
        sdw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)
    sdw.rectangle([x0 + w / 2 - 95, y0 - 34, x0 + w / 2 + 95, y0 + 40], fill=TAPE)
    shadow = sheet.split()[3].filter(ImageFilter.GaussianBlur(18)).point(lambda v: v * 0.45)
    sheet = sheet.rotate(-6, resample=Image.BICUBIC, center=(c, c))
    shadow = shadow.rotate(-6, resample=Image.BICUBIC, center=(c, c)).transform((S, S), Image.AFFINE, (1, 0, -10, 0, 1, -22))
    if maskable:
        sheet = sheet.resize((int(S * k), int(S * k)), Image.LANCZOS); shadow = shadow.resize(sheet.size, Image.LANCZOS)
        off = int((S - sheet.size[0]) / 2); big = Image.new('RGBA', (S, S)); big.paste(sheet, (off, off)); sheet = big
        bs = Image.new('L', (S, S)); bs.paste(shadow, (off, off)); shadow = bs
    im.paste((0, 0, 0, 255), (0, 0), shadow)
    im.alpha_composite(sheet)
    return im.resize((size, size), Image.LANCZOS).convert('RGB')

icon(512).save(f'{OUT}/icon-512.png', optimize=True)
icon(192).save(f'{OUT}/icon-192.png', optimize=True)
icon(180).save(f'{OUT}/apple-touch-icon.png', optimize=True)
icon(512, maskable=True).save(f'{OUT}/icon-maskable-512.png', optimize=True)
icon(48).save(f'{OUT}/favicon-48.png', optimize=True)
