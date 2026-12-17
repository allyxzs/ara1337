#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real notebook UI: dark plum background, paper-pink accent,
record cards as spiral-notebook pages (punched holes, red margin,
ruled lines) with preservation scores and meters, queue pills.
Deterministic: fixed fictional demo values, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (22, 11, 18)
PANEL = (46, 24, 38)
LINE = (92, 53, 73)
PINK = (249, 168, 212)
PINK2 = (236, 72, 153)
ROSE = (251, 113, 133)
TEXT = (253, 242, 248)
MUTED = (201, 155, 180)
AMBER = (251, 191, 36)

# (id, title, author, year, score, band color) — same values as the demo.
RECORDS = [
    ("P01", "Aurora sobre o Papel", "Helena Vasques", "1897", 100, PINK),
    ("P02", "Aurora sobre o papel!", "HELENA VASQUES", "1897", 80, ROSE),
    ("P03", "Haiku da Chuva Fina", "Kenji Mori", "1962", 100, PINK),
    ("P04", "Ballad of the Paper Moon", "June Hartley", "1924", 90, PINK),
    ("P05", "Versos do Quintal", "Tomás Ribeiro", "????", 50, AMBER),
    ("P06", "Oda a la Rosa de Papel", "Lucía Ferrer", "1936", 95, PINK),
    ("P07", "Fragmento sem Assinatura", "Anonymous", "1740", 75, ROSE),
    ("P08", "Soneto da Margem Rosa", "Helena Vasques", "1903", 100, PINK),
    ("P09", "Canción del Cuaderno", "Lucía Ferrer", "1941", 70, ROSE),
    ("P10", "Elegia para um Arquivo", "Marta Quintela", "2018", 100, PINK),
]
QUEUE = [
    ("HIGH", "P05 · Versos do Quintal · 50", ROSE),
    ("HIGH", "P09 · Canción del Cuaderno · 70", ROSE),
    ("MEDIUM", "P07 · Fragmento sem Assinatura · 75", AMBER),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def notebook_card(d, x, y, w, h, highlight=False):
    rounded(d, [x, y, x + w, y + h], 14, fill=(52, 28, 43),
            outline=PINK if highlight else LINE, width=3 if highlight else 2)
    # ruled lines
    for ly in range(y + 30, y + h - 8, 28):
        d.line([x + 30, ly, x + w - 12, ly], fill=(249, 168, 212, 26), width=1)
    # red margin + punched spiral holes
    d.line([x + 26, y + 6, x + 26, y + h - 6], fill=ROSE, width=2)
    for hy in range(y + 20, y + h - 6, 34):
        d.ellipse([x + 8, hy - 6, x + 20, hy + 6], fill=BG, outline=(138, 85, 112), width=2)


def draw_frame(w=1280, h=800, highlight=-1, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # ambient glows
    d.ellipse([w - 520, -260, w + 160, 300], fill=(71, 32, 58, 90))
    d.ellipse([-260, 300, 320, 760], fill=(51, 24, 42, 80))
    # notebook mark
    notebook_card(d, 48, 36, 74, 92)
    d.ellipse([88, 52, 112, 76], fill=PINK2)
    d.line([100, 76, 92, 96], fill=PINK, width=4)
    d.text((142, 42), "ARA 1337 · Poetry Archive", font=font(40, True), fill=TEXT)
    d.text((144, 92), "Spiral notebook for poetry records: preservation, duplicates, rescue queue",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=PINK)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(59, 15, 38))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # summary stats
    stats = [("86/100", "Mean preservation score"), ("10", "Records in the notebook"),
             ("7", "Authors"), ("6", "In the preservation queue")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 146, x + sw, 238], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 162), v, font=font(36, True), fill=PINK)
        d.text((x + 20, 208), k, font=font(15), fill=MUTED)
    # record grid 5x2 notebook pages
    cw = (w - 96 - 4 * 14) // 5
    for i, (pid, title, author, year, score, color) in enumerate(RECORDS):
        x = 48 + (i % 5) * (cw + 14)
        y = 262 + (i // 5) * 196
        notebook_card(d, x, y, cw, 180, highlight=(i == highlight))
        tx = x + 38
        d.text((tx, y + 12), pid + (" · duplicated" if pid in ("P01", "P02") else ""),
               font=font(13, True), fill=PINK if pid not in ("P01", "P02") else AMBER)
        # wrap title to two lines
        words, lines, cur = title.split(), [], ""
        for wd in words:
            if d.textlength(cur + " " + wd, font=font(16, True)) > cw - 52 and cur:
                lines.append(cur); cur = wd
            else:
                cur = (cur + " " + wd).strip()
        lines.append(cur)
        for j, ln in enumerate(lines[:2]):
            d.text((tx, y + 32 + j * 20), ln, font=font(16, True), fill=TEXT)
        d.text((tx, y + 76), f"{author} · {year}", font=font(13), fill=MUTED)
        d.text((tx, y + 98), f"{score}", font=font(36, True), fill=TEXT)
        d.text((tx + int(d.textlength(f"{score}", font=font(36, True))) + 8, y + 118),
               "preservation", font=font(13), fill=MUTED)
        rounded(d, [tx, y + 148, x + cw - 16, y + 158], 5, fill=(43, 20, 34))
        rounded(d, [tx, y + 148, tx + (cw - 54) * score / 100, y + 158], 5, fill=color)
        if pid == "P05" and pulse:
            r = 8 + pulse * 4
            d.ellipse([x + cw - 30 - r, y + 18 - r, x + cw - 30 + r, y + 18 + r],
                      outline=AMBER, width=3)
    # preservation queue pills
    y = 662
    x = 48
    for prio, label, color in QUEUE:
        label_full = f"{prio}  {label}"
        tw = int(d.textlength(label_full, font=font(15, True))) + 36
        rounded(d, [x, y, x + tw, y + 44], 14, fill=PANEL, outline=LINE, width=2)
        d.rectangle([x, y + 6, x + 6, y + 38], fill=color)
        d.text((x + 18, y + 13), label_full, font=font(15, True), fill=TEXT)
        x += tw + 14
    d.text((48, 730), "Local only · 127.0.0.1:13370 · fictional demo records · metadata only, no poem text stored",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(highlight=0).save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: highlight walks the pages, P05 pulses
        frames.append(draw_frame(highlight=i % 10, pulse=i % 3)
                      .resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
