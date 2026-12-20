"""Render an Income N Filing Google Business Profile post image (1200x900 PNG).

Usage:
  python3 gbp-image/render.py --headline "Belated ITR: last date 31 Dec 2026" \
      --sub "Missed 31 July? You can still file." --tag "Income Tax" \
      --out web/public/gbp/2026-12-03-belated-itr.png

Rules (from the gbp-post-studio skill): headline 8 words or fewer, one short sub line,
no prices, phone numbers, links, CA/audit/best/free/guarantee wording.
The script checks length and banned words, then reads the image back with OCR
and fails if the headline cannot be read (sub line and city footer: warning only).
Nothing is cut off silently: a sub line longer than 2 lines or a word wider than the image fails.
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
BANNED = (r"(?<![\w-])(CA|chartered accountant|GST practitioner|audit|best|top|no\.?\s?1|leading|expert|specialist|specialty|"
          r"guarantee\w*|free|cheapest|affordable|fastest|instant|fast-track|hassle-free|100%|trusted|trust us|government approved)(?![\w-])")
CREAM, NAVY2, GOLD2 = (250, 246, 238), (24, 52, 82), (252, 228, 180)
VARIANTS = ("classic", "navy", "split", "date")
# never in image text: links, phone numbers (any spacing, with or without the leading 0 or +91),
# emails, hashtags, and any money amount (no price or amount is ever shown in an image)
BLOCKED = (r"https?://|www\.|\S+@\S+\.\w+|#\w|\+91|(?<!\d)0?\d{5}[\s-]?\d{5}(?!\d)|"
           r"₹|\bINR\b|\bRs\.?\s?\d")
LOCALITY = r"\bkasba\b"  # wording is city only; this locality word is never published
DATE_RE = r"\b(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\b"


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


def render(headline, sub, tag, out, variant="auto", city="Kolkata"):
    for label, txt in (("headline", headline), ("sub", sub), ("tag", tag), ("city", city)):
        if txt and re.search(BANNED, txt, re.I):
            sys.exit(f"FAIL: banned word in {label}: {txt}")
        if txt and re.search(BLOCKED, txt, re.I):
            sys.exit(f"FAIL: link, phone number, email, hashtag or amount in {label}: {txt}")
        if txt and re.search(LOCALITY, txt, re.I):
            sys.exit(f"FAIL: locality word in {label} (city name only): {txt}")
    if not city.strip() or len(city.split()) > 3:
        sys.exit("FAIL: --city must be a city name (1-3 words)")
    if len(headline.split()) > 8:
        sys.exit("FAIL: headline has more than 8 words")

    has_date = bool(re.search(DATE_RE, headline + " " + sub, re.I))
    if variant == "auto":
        # rotate post by post: the Nth image in the output folder gets design N mod 4
        folder = os.path.dirname(os.path.abspath(out))
        n = len([f for f in os.listdir(folder) if f.endswith(".png")]) if os.path.isdir(folder) else 0
        order = [v for v in VARIANTS if v != "date" or has_date]
        variant = order[n % len(order)]
    if variant == "date" and not has_date:
        variant = "classic"  # the date design needs a date
    bg, head_c, sub_c, brand_c = {
        "classic": (WHITE, NAVY, INK, NAVY),
        "navy": (NAVY, WHITE, GOLD2, WHITE),
        "split": (WHITE, NAVY, INK, NAVY),
        "date": (CREAM, NAVY, INK, NAVY),
    }[variant]
    img = Image.new("RGB", (W, H), bg)
    d = ImageDraw.Draw(img)
    left = M
    width = W - 2 * M
    if variant == "classic":
        d.rectangle([0, 0, W, 16], fill=GOLD)
    elif variant == "navy":
        d.rectangle([0, H - 16, W, H], fill=GOLD)
        d.ellipse([W - 300, -200, W + 160, 215], outline=GOLD, width=6)  # ends above the headline (y 230)
    elif variant == "split":
        d.rectangle([0, 0, 300, H], fill=NAVY)
        d.rectangle([300, 0, 312, H], fill=GOLD)
        left = 370
        width = W - left - M
    elif variant == "date":
        d.rectangle([0, 0, W, 16], fill=NAVY)
        d.rectangle([0, 16, W, 24], fill=GOLD)

    # brand row
    bx = M if variant != "split" else left
    if os.path.exists(LOGO):
        logo = Image.open(LOGO).convert("RGB")
        logo = logo.crop((300, 300, 980, 980)).resize((64, 64))
        mask = Image.new("L", (64, 64), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, 63, 63], fill=255)
        img.paste(logo, (bx, 60), mask)
    d.text((bx + 82, 72), "Income N Filing", font=font("Inter-SemiBold.otf", 32), fill=brand_c)
    if tag:
        tf = font("Inter-SemiBold.otf", 24)
        tw = d.textlength(tag.upper(), font=tf)
        if tw > 360:
            sys.exit("FAIL: tag too long (keep it to 1-3 words)")
        if variant == "split":
            # tag written large and vertical-feel in the navy panel
            words = tag.upper().split()[:3]
            for bsize in range(44, 23, -4):  # shrink until every word fits inside the 300 px panel
                bf = font("Inter-Bold.otf", bsize)
                if max(d.textlength(wd, font=bf) for wd in words) <= 220:
                    break
            else:
                sys.exit("FAIL: tag word too long for the split design (use a shorter tag or another --variant)")
            for i, wd in enumerate(words):
                d.text((50, 300 + i * 60), wd, font=bf, fill=GOLD)
        else:
            x1 = W - M
            d.rounded_rectangle([x1 - tw - 36, 72, x1, 114], radius=21, outline=GOLD, width=2,
                                fill=(NAVY2 if variant == "navy" else None))
            d.text((x1 - tw - 18, 80), tag.upper(), font=tf, fill=(WHITE if variant == "navy" else NAVY))

    # date badge (calendar block) on the right
    if variant == "date":
        m = re.search(DATE_RE, headline + " " + sub, re.I)
        day, mon = m.group(1), m.group(2)[:3].upper()
        bx1, by1 = W - M - 230, 250
        d.rounded_rectangle([bx1, by1, bx1 + 230, by1 + 250], radius=24, fill=WHITE, outline=NAVY, width=4)
        d.rounded_rectangle([bx1, by1, bx1 + 230, by1 + 70], radius=24, fill=NAVY)
        d.rectangle([bx1, by1 + 46, bx1 + 230, by1 + 70], fill=NAVY)
        mf, df = font("Inter-Bold.otf", 40), font("Inter-Bold.otf", 120)
        d.text((bx1 + 115 - d.textlength(mon, font=mf) / 2, by1 + 12), mon, font=mf, fill=GOLD)
        d.text((bx1 + 115 - d.textlength(day, font=df) / 2, by1 + 92), day, font=df, fill=NAVY)
        width = W - 2 * M - 270

    # headline: largest size (96 down to 56) that fits in 3 lines
    for size in range(96, 55, -4):
        hf = font("Inter-Bold.otf", size)
        lines = wrap(d, headline, hf, width)
        if len(lines) <= 3:
            break
    if len(lines) > 3:
        sys.exit("FAIL: headline too long for 3 lines")
    if any(d.textlength(ln, font=hf) > width for ln in lines):
        sys.exit("FAIL: a headline word is too wide for the image")
    lh = int(size * 1.22)
    y = 230 if len(lines) == 3 else 270
    for ln in lines:
        d.text((left, y), ln, font=hf, fill=head_c)
        y += lh
    y += 18
    d.rectangle([left, y, left + 160, y + 8], fill=GOLD)
    y += 40
    if sub:
        sf = font("Inter-Regular.otf", 38)
        sub_lines = wrap(d, sub, sf, width)
        if len(sub_lines) > 2 or any(d.textlength(ln, font=sf) > width for ln in sub_lines):
            sys.exit("FAIL: sub line too long (it must fit in 2 lines; nothing is ever cut off silently)")
        for ln in sub_lines:
            d.text((left, y), ln, font=sf, fill=sub_c)
            y += 50

    d.text((left, H - 100), f"Income N Filing, {city}", font=font("Inter-Regular.otf", 30), fill=brand_c)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    img.save(out, "PNG", optimize=True)

    # read back with OCR: every headline word must be found
    try:
        txt = subprocess.run(["tesseract", out, "-", "--psm", "3"], capture_output=True, text=True, timeout=60).stdout
        norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
        missing = [w for w in headline.split() if norm(w) and norm(w) not in norm(txt)]
        if missing:
            sys.exit(f"FAIL: OCR could not read: {missing}")
        # small text (sub line, city footer) is often misread by OCR by one letter, so it only warns
        soft = [w for w in (sub + " " + city).split() if norm(w) and norm(w) not in norm(txt)]
        if soft:
            print(f"WARN: OCR did not read these small words exactly, look at the image: {soft}")
        print("OCR OK")
    except FileNotFoundError:
        print("WARN: OCR SKIPPED (tesseract not installed). The image is NOT verified: open it and read it by eye before use")
    print(f"OK {out} variant={variant} {os.path.getsize(out)//1024} KB")


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("--headline", required=True)
    a.add_argument("--sub", default="")
    a.add_argument("--tag", default="")
    a.add_argument("--out", required=True)
    a.add_argument("--variant", default="auto", choices=("auto",) + VARIANTS,
                   help="auto rotates the 4 designs post by post (date design only when the text has a date)")
    a.add_argument("--city", default="Kolkata", help="city only, no locality: Kolkata, Ahmedabad, Bhagalpur")
    o = a.parse_args()
    render(o.headline, o.sub, o.tag, o.out, o.variant, o.city)
