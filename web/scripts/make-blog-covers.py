"""Make a 1200x630 cover for every post in data/posts.js that has no file in public/images/blog/.
Run from web/:  python3 scripts/make-blog-covers.py   (needs Python Playwright and Chrome; add --all to redo every cover)
The cover shows only the post's tag and title, so it carries no facts that could go stale."""
import json, subprocess, sys, os, html
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
posts = json.loads(subprocess.check_output(["node", "--no-warnings", "-e",
    f"import('{ROOT}/data/posts.js').then(m=>console.log(JSON.stringify(m.POSTS.map(p=>({{slug:p.slug,title:p.title,tag:p.tag||'Guide'}})))))"]))
TPL = """<html><body style="margin:0"><div style="width:1200px;height:630px;box-sizing:border-box;padding:70px 80px;background:#0A1826;color:#fff;font-family:'DM Sans','DejaVu Sans',sans-serif;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between">
<div style="position:absolute;right:-140px;top:-140px;width:460px;height:460px;border-radius:50%;background:#EFA82E;opacity:.14"></div>
<div style="position:absolute;right:90px;bottom:-190px;width:380px;height:380px;border-radius:50%;border:3px dashed #F5BF5C;opacity:.35"></div>
<div style="position:absolute;left:0;top:0;bottom:0;width:14px;background:#EFA82E"></div>
<div style="font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#F5BF5C;font-weight:600">{tag}</div>
<div style="font-size:{size}px;line-height:1.14;font-weight:700;max-width:960px;letter-spacing:-.01em">{title}</div>
<div style="display:flex;align-items:center;gap:18px;font-size:26px;color:#C9D6E4"><span style="font-weight:700;color:#fff">Income N <span style="color:#F5BF5C">Filing</span></span><span>·</span><span>Kolkata · Since 2017</span></div>
</div></body></html>"""
redo = "--all" in sys.argv
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    for post in posts:
        out = f"{ROOT}/public/images/blog/{post['slug']}.png"
        if os.path.exists(out.replace(".png", ".webp")) and not redo:
            continue
        size = 74 if len(post["title"]) <= 48 else 64 if len(post["title"]) <= 62 else 56
        pg.set_content(TPL.format(tag=html.escape(post["tag"]), title=html.escape(post["title"]), size=size))
        pg.screenshot(path=out)
        from PIL import Image
        Image.open(out).convert("RGB").save(out.replace(".png", ".webp"), "WEBP", quality=82)
        os.remove(out)
        print("made", post["slug"])
    b.close()
