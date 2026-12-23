"""Print each checklist in data/checklists.js to a one-page A4 PDF in public/downloads/.
Run from web/:  python3 scripts/make-checklists.py   (needs Python Playwright and Chrome)"""
import json, subprocess, os, html, base64
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.loads(subprocess.check_output(["node", "--no-warnings", "-e",
    f"import('{ROOT}/data/checklists.js').then(m=>console.log(JSON.stringify({{l:m.CHECKLISTS,n:m.CHECKLIST_NOTE}})))"]))
logo = base64.b64encode(open(f"{ROOT}/public/logo.jpg", "rb").read()).decode()
TPL = """<html><body style="margin:0;font-family:'DM Sans','DejaVu Sans',sans-serif;color:#0F2338">
<div style="background:#0A1826;color:#fff;padding:26px 40px;display:flex;align-items:center;gap:16px;border-bottom:6px solid #EFA82E">
<img src="data:image/jpeg;base64,{logo}" style="width:54px;height:54px;border-radius:50%">
<div><div style="font-size:22px;font-weight:700">Income N <span style="color:#F5BF5C">Filing</span></div><div style="font-size:12px;color:#C9D6E4">Tax and compliance · New Ballygunge Palace, Kolkata · Since 2017</div></div></div>
<div style="padding:34px 40px">
<h1 style="font-size:26px;margin:0 0 6px">{title}</h1>
<p style="font-size:13px;color:#5B6E80;margin:0 0 22px">Tick each item as you collect it.</p>
{rows}
<p style="font-size:13px;color:#5B6E80;margin:22px 0 0">{note}</p>
<div style="margin-top:26px;padding:16px 18px;background:#FBF3E0;border-left:4px solid #EFA82E;border-radius:8px;font-size:14px;line-height:1.6">
<strong>Ready?</strong> Send these on WhatsApp to +91 78905 94600 or email support@incomenfiling.com.<br>
Book a 20-minute call: calendly.com/incomenfiling_/20min<br>
One person prepares your file and a second person checks it. Mon to Sat, 10:00 to 19:00 IST.</div>
<p style="font-size:11px;color:#8A99A8;margin-top:22px">incomenfiling.com · 38 M/1 New Ballygunge Palace Ground Floor, Suite 1A, Kaberi Apartment, Kolkata 700039. General checklist, not advice for your specific case.</p>
</div></body></html>"""
ROW = '<div style="display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #E3E8EE;font-size:15px;line-height:1.45"><span style="flex:0 0 18px;height:18px;border:2px solid #0F2338;border-radius:4px;margin-top:1px"></span><span>{t}</span></div>'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page()
    for c in data["l"]:
        rows = "".join(ROW.format(t=html.escape(t)) for t in c["items"])
        pg.set_content(TPL.format(logo=logo, title=html.escape(c["title"]), rows=rows, note=html.escape(data["n"])))
        pg.pdf(path=f"{ROOT}/public/downloads/{c['slug']}.pdf", format="A4", print_background=True)
        print("made", c["slug"])
    b.close()
