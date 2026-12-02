# GBP post image template

Used by the gbp-post-studio scheduled runs. Renders the standard Income N Filing post image (1200x900 PNG), blocks banned words, links, phone numbers and prices, and reads the image back with OCR.

    pip install --break-system-packages pillow   # if missing
    python3 gbp-image/render.py --headline "..." --sub "..." --tag "GST" --out web/public/gbp/<YYYY-MM-DD>-<slug>.png

Commit the PNG under web/public/gbp/ and push to main. After the deploy it is public at https://incomenfiling.com/gbp/<file>.png (use that URL as photo_url).
Fonts: Inter (SIL Open Font License).
