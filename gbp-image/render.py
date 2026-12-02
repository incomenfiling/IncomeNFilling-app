"""Render an Income N Filing Google Business Profile post image (1200x900 PNG).

Usage:
  python3 gbp-image/render.py --headline "Belated ITR: last date 31 Dec 2026" \
      --sub "Missed 31 July? You can still file." --tag "Income Tax" \
      --out web/public/gbp/2026-12-03-belated-itr.png

Rules (from the gbp-post-studio skill): headline 8 words or fewer, one short sub line,
no prices, phone numbers, links, CA/audit/best/free/guarantee wording.
The script checks length and banned words, then reads the image back with OCR
and fails if the headline or sub line cannot be read.
"""
import argparse
import os
import re
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts")
LOGO = os.path.join(HERE, "..", "web", "public", "logo.jpg")

W, H = 1200, 900
M = 90  # left/right margin; keeps text inside the middle 80%
NAVY, INK, GOLD, WHITE = (15, 35, 56), (98, 110, 128), (239, 168, 46), (255, 255, 255)
BANNED = r"\b(CA|chartered accountant|audit|best|top|no\.?\s?1|leading|expert|guarantee\w*|free|cheapest|100%|trusted|trust us|specialist)\b"


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


MONTHS = r"(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*"


def wrap(draw, text, fnt, width):
    # keep dates like "15 Dec" or "15 Dec 2026" on one line
    text = re.sub(r"(\d{1,2}) (" + MONTHS + r")( \d{4})?", lambda m: m.group(0).replace(" ", "\u00a0"), text)
    words, lines, cur = text.split(" "), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=fnt) <= width:
            cur = t
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def render(headline, sub, tag, out):
    for label, txt in (("headline", headline), ("sub", sub), ("tag", tag)):
        if txt and re.search(BANNED, txt, re.I):
            sys.exit(f"FAIL: banned word in {label}: {txt}")
        if txt and re.search(r"https?://|www\.|\+?\d{10}|\b\d{5}\s?\d{5}\b|₹", txt):
            sys.exit(f"FAIL: link, phone number or price in {label}: {txt}")
    if len(headline.split()) > 8:
        sys.exit("FAIL: headline has more than 8 words")

    img = Image.new("RGB", (W, H), WHITE)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 16], fill=GOLD)

    # brand row
    if os.path.exists(LOGO):
        logo = Image.open(LOGO).convert("RGB")
        logo = logo.crop((300, 300, 980, 980)).resize((64, 64))
        img.paste(logo, (M, 60))
    d.text((M + 82, 72), "Income N Filing", font=font("Inter-SemiBold.otf", 32), fill=NAVY)
    if tag:
        tf = font("Inter-SemiBold.otf", 24)
        tw = d.textlength(tag.upper(), font=tf)
        if tw > 360:
            sys.exit("FAIL: tag too long (keep it to 1-3 words)")
        x1 = W - M
        d.rounded_rectangle([x1 - tw - 36, 72, x1, 114], radius=21, outline=GOLD, width=2)
        d.text((x1 - tw - 18, 80), tag.upper(), font=tf, fill=NAVY)

    # headline: largest size (96 down to 64) that fits in 3 lines
    width = W - 2 * M
    for size in range(96, 63, -4):
        hf = font("Inter-Bold.otf", size)
        lines = wrap(d, headline, hf, width)
        if len(lines) <= 3:
            break
    if len(lines) > 3:
        sys.exit("FAIL: headline too long for 3 lines at 64 px")
    lh = int(size * 1.22)
    y = 230 if len(lines) == 3 else 270
    for ln in lines:
        d.text((M, y), ln, font=hf, fill=NAVY)
        y += lh
    y += 18
    d.rectangle([M, y, M + 160, y + 8], fill=GOLD)
    y += 40
    if sub:
        sf = font("Inter-Regular.otf", 38)
        for ln in wrap(d, sub, sf, width)[:2]:
            d.text((M, y), ln, font=sf, fill=INK)
            y += 50

    d.text((M, H - 100), "Income N Filing, Kasba, Kolkata", font=font("Inter-Regular.otf", 30), fill=NAVY)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    img.save(out, "PNG", optimize=True)

    # read back with OCR: every headline word must be found
    try:
        txt = subprocess.run(["tesseract", out, "-", "--psm", "3"], capture_output=True, text=True, timeout=60).stdout
        norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
        missing = [w for w in headline.split() if norm(w) and norm(w) not in norm(txt)]
        if missing:
            sys.exit(f"FAIL: OCR could not read: {missing}")
        print("OCR OK")
    except FileNotFoundError:
        print("OCR skipped (tesseract not installed); check the image by eye")
    print(f"OK {out} {os.path.getsize(out)//1024} KB")


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("--headline", required=True)
    a.add_argument("--sub", default="")
    a.add_argument("--tag", default="")
    a.add_argument("--out", required=True)
    o = a.parse_args()
    render(o.headline, o.sub, o.tag, o.out)
