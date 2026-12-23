"""Make a 1200x630 Open Graph image for every service page in data/servicePages.js
that has no file in public/og/. Run from web/:  python3 scripts/make-og.py
(needs Python Playwright and Chrome; add --all to redo every image, or --refresh to redo
only the images that already exist, including the default and category cards).
Keeps the style of the existing service OG images so new slugs never ship a blank share card."""
import json, subprocess, sys, os, html
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pages = json.loads(subprocess.check_output(["node", "--no-warnings", "-e",
    f"import('{ROOT}/data/servicePages.js').then(m=>console.log(JSON.stringify(m.SERVICE_PAGES.map(p=>({{slug:p.slug,name:p.name}})))))"]))

TPL = """<html><body style="margin:0"><div style="width:1200px;height:630px;box-sizing:border-box;padding:70px 70px;background:#0F2338;color:#fff;font-family:'DejaVu Sans',sans-serif;position:relative;display:flex;flex-direction:column;justify-content:space-between">
<div style="position:absolute;left:0;top:0;bottom:0;width:14px;background:#EFA82E"></div>
<div>
<div style="font-size:30px;letter-spacing:.06em;text-transform:uppercase;color:#EFA82E;font-weight:700">Income N Filing</div>
<div style="margin-top:10px;font-size:27px;color:#9CBED8">Tax and compliance &middot; New Ballygunge Palace, Kolkata &middot; Since 2017</div>
</div>
<div style="font-size:{size}px;line-height:1.14;font-weight:700;max-width:980px;letter-spacing:-.01em">{title}</div>
<div>
<div style="width:132px;height:7px;background:#EFA82E"></div>
<div style="margin-top:22px;font-size:31px;font-weight:700">Made by one. Checked by another.</div>
</div>
</div></body></html>"""

# Cards that are not service pages: the site default and the category hubs.
EXTRA = {
    "default": "ITR and GST Filing in Kolkata", "accounting-bookkeeping": "Accounting", "advisory-notices": "Notices & Advisory",
    "corporate-compliance": "Company Annual Filings", "gst-compliance": "GST", "income-tax": "Income Tax", "itr-filing": "Income Tax Return (ITR) Filing",
    "incorporation-registrations": "Company Registration", "licenses-registrations": "Licences & Registrations",
}
have = lambda slug: os.path.exists(f"{ROOT}/public/og/{slug}.png")
pages += [{"slug": k, "name": v} for k, v in EXTRA.items()]
if "--refresh" in sys.argv:
    pages = [x for x in pages if have(x["slug"])]
redo = "--all" in sys.argv or "--refresh" in sys.argv
made = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    for s in pages:
        out = f"{ROOT}/public/og/{s['slug']}.png"
        if os.path.exists(out) and not redo:
            continue
        t = s["name"]
        size = 78 if len(t) <= 30 else 68 if len(t) <= 46 else 58
        pg.set_content(TPL.format(title=html.escape(t), size=size))
        pg.screenshot(path=out)
        made += 1
        print("made", s["slug"])
    b.close()
print("total made:", made)
