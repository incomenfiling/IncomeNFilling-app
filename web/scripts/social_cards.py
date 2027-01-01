"""Income N Filing social cards: LinkedIn / Facebook / Instagram (1080x1350) and GMB (1200x900).

  python3 social_cards.py spec.json      spec = {"out": "folder", "cards": [ {...}, ... ]}

Every card: {"file","layout","theme","tag","title", ...}. Put *stars* round the 1-4 words of the title to mark.
 layout  extra fields
 poster  who, scene, scene_args, source          one message + one large drawing
 ladder  who, steps [[condition, answer], x2-3], note, source      "which one applies to me", low to high
 routes  who, routes [[icon, condition, answer, label], x2], note, source      two ways, side by side
 cover   who, scene, scene_args, page            carousel slide 1
 point   text, do, scene, scene_args, source, page
 close   ask, scene (optional), scene_args, page
 summary who, points [[title, text], x3], note, source      Facebook version of a carousel (one image)
 gmb     sub, scene, scene_args, city            1200x900
themes  blue, teal, gold, peach, sky, mint (light ground, Inter headline; the house look)       scenes  see SCENES
All or nothing: images are written only when EVERY card passes; otherwise nothing is saved and it exits 1 with
the reason per card (text overflow, no room for the drawing, under 30 px, banned word, page order, font missing).
"""
import base64, html, json, os, re, sys
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
FONTS=os.path.join(HERE,'social_fonts')
LOGO=os.environ.get('INF_LOGO',os.path.join(HERE,'..','public','logo-mark.webp'))
PHONE='+91 78905 94600'
N,G,W,P='#0F2A47','#FFC650','#FFFFFF','#FFF9EC'
# bg, text, soft text, mark background, mark text, card, card text, drawing accent, ground
THEMES={
 'blue': ('#143A63',W,'#C9DAEC',G,N,W,N,'#6FB1F2','#0F2D4E'),
 'teal': ('#0C5A55',W,'#C5E3DD',G,N,W,N,'#5CCFB4','#084743'),
 'gold': (G,N,'#4A3A12',N,G,P,N,'#E4572E','#F2AE2B'),
 'peach':('#FFDCCB',N,'#5B3A30','#D8431F',W,W,N,'#E4572E','#F9BFA5'),
 'sky':  ('#CFE5FC',N,'#30496A','#1B57B0',W,W,N,'#2F78DB','#A9CEF5'),
 'mint': ('#CDEEDF',N,'#22524A','#0C5A55',W,W,N,'#18917F','#A3DCC6'),
}
CLEAN='#FBF7EF'
for _n,_m,_mt,_card,_ac,_g in(('blue','#1D4F86',W,'#E4EEF9','#2F78DB','#D6E5F6'),('teal','#0C5A55',W,'#DDF1EA','#18917F','#CBE9DF'),('gold',N,G,'#FFEDBF','#E4572E','#FFDF94'),('peach','#D8431F',W,'#FFE6DA','#E4572E','#FFD5C3'),('sky','#1B57B0',W,'#DFEDFC','#2F78DB','#CBE2FA'),('mint','#0C5A55',W,'#DDF3E8','#18917F','#C6EAD9')):
    THEMES['clean-'+_n]=(CLEAN,N,'#4C5B70',_m,_mt,_card,N,_ac,_g)
# The clean family is the house look (owner, 25 Dec 2026): plain names mean clean; the coloured grounds are 'full-<name>'.
for _n in('blue','teal','gold','peach','sky','mint'): THEMES['full-'+_n],THEMES[_n]=THEMES[_n],THEMES.pop('clean-'+_n)
BANNED=r"(?<![\w-])(CA|chartered accountant|GST practitioner|audit|best|top|no\.?\s?1|leading|expert|specialist|guarantee\w*|free|cheapest|affordable|fastest|instant|hassle-free|100%|trusted|halal|kasba|experts|specialists|leaders)(?![\w-])"
def b64(p): return base64.b64encode(open(p,'rb').read()).decode()
MON=r'(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*'
def e(t):  # escape, and keep "31 December 2026", "Rs 2 crore", "3 checks" on one line
    t=re.sub(r'(\d{1,2}) ('+MON+r')(?: (\d{4}))?',lambda m:m.group(0).replace(' ','\u00a0'),str(t))
    t=re.sub(r'((?:₹|Rs )?\d+) (crore|lakh|checks|steps|mistakes)',lambda m:m.group(0).replace(' ','\u00a0'),t)
    return html.escape(t)
def mark(t): return re.sub(r'\*(.+?)\*',r'<mark>\1</mark>',e(t))

# ---------- drawings: 900 x 560, ground line at y=520 ----------
def paper(x,y,w,h,rot=0,lines=6,fill=W,ink='#C9D3DF',head=N):
    s=f'<g transform="rotate({rot} {x+w/2} {y+h/2})"><rect x="{x+10}" y="{y+12}" width="{w}" height="{h}" rx="16" fill="{N}" opacity=".16"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="{fill}"/><rect x="{x+34}" y="{y+38}" width="{w*.46}" height="20" rx="10" fill="{head}"/>'
    for i in range(lines): s+=f'<rect x="{x+34}" y="{y+90+i*38}" width="{(w-68)*(1 if i%3!=2 else .62)}" height="13" rx="6.5" fill="{ink}"/>'
    return s+'</g>'
def tick(x,y,r,fill,ink): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/><path d="M{x-r*.42} {y+r*.03}l{r*.3} {r*.32}l{r*.55} {-r*.62}" fill="none" stroke="{ink}" stroke-width="{r*.2}" stroke-linecap="round" stroke-linejoin="round"/>'
def s_calendar(a,t):
    day,mon=a.get('day','31'),a.get('month','DEC')
    return f'''<ellipse cx="450" cy="524" rx="300" ry="20" fill="{N}" opacity=".18"/><g transform="rotate(-4 450 290)"><rect x="236" y="92" width="428" height="424" rx="34" fill="{N}"/><rect x="236" y="76" width="428" height="424" rx="34" fill="{W}"/><path d="M236 176V110a34 34 0 0 1 34-34h360a34 34 0 0 1 34 34v66z" fill="{t[7]}"/>
<text x="450" y="148" text-anchor="middle" class="d" font-size="62" fill="{W if t[7] not in ('#6FB1F2','#5CCFB4') else N}">{e(mon)}</text><text x="450" y="424" text-anchor="middle" class="d" font-size="250" fill="{N}">{e(day)}</text><path d="M664 420v46a34 34 0 0 1-34 34h-56z" fill="{G}"/>
<g fill="{N}"><rect x="318" y="44" width="24" height="70" rx="12"/><rect x="558" y="44" width="24" height="70" rx="12"/></g></g>'''
def s_twocheck(a,t):
    return f'''<ellipse cx="440" cy="526" rx="330" ry="18" fill="{N}" opacity=".18"/>{paper(200,60,330,450,-7,8,'#E9EEF4')}{paper(300,36,350,476,3,9)}
<g transform="rotate(-9 590 250)"><circle cx="590" cy="236" r="92" fill="{t[7]}"/><circle cx="590" cy="236" r="78" fill="none" stroke="{W}" stroke-width="5"/>{tick(590,216,46,t[7],W)}<text x="590" y="288" text-anchor="middle" class="b" font-size="20" fill="{W if t[7] not in ('#6FB1F2','#5CCFB4') else N}">Prepared</text></g>
<g transform="rotate(8 700 400)"><circle cx="694" cy="396" r="104" fill="{N}"/><circle cx="694" cy="396" r="88" fill="none" stroke="{G}" stroke-width="5"/>{tick(694,374,52,N,G)}<text x="694" y="454" text-anchor="middle" class="b" font-size="25" fill="{G}">Checked</text></g>'''
def s_building(a,t):
    s=f'<ellipse cx="450" cy="524" rx="370" ry="16" fill="{N}" opacity=".18"/><rect x="560" y="190" width="200" height="332" rx="10" fill="{t[7]}"/><rect x="160" y="270" width="180" height="252" rx="10" fill="{t[7]}"/><rect x="300" y="60" width="300" height="462" rx="14" fill="{N}"/>'
    for r in range(5):
        for c in range(4): s+=f'<rect x="{332+c*62}" y="{156+r*56}" width="42" height="36" rx="5" fill="{G if (r*3+c*5)%4 else P}"/>'
    for r in range(4):
        s+=f'<rect x="626" y="{226+r*62}" width="36" height="34" rx="5" fill="{P}"/><rect x="694" y="{226+r*62}" width="36" height="34" rx="5" fill="{P}"/>'
        if r<3: s+=f'<rect x="188" y="{304+r*62}" width="36" height="34" rx="5" fill="{P}"/><rect x="246" y="{304+r*62}" width="36" height="34" rx="5" fill="{P}"/>'
    return s+f'<rect x="270" y="84" width="360" height="62" rx="12" fill="{P}"/><text x="450" y="128" text-anchor="middle" class="d" font-size="40" fill="{N}">{e(a.get("sign","Your company"))}</text><rect x="412" y="446" width="76" height="76" rx="8" fill="{P}"/><path d="M450 446v76" stroke="{N}" stroke-width="5"/>'
def s_globe(a,t):
    return f'''<ellipse cx="430" cy="526" rx="280" ry="17" fill="{N}" opacity=".18"/><circle cx="430" cy="282" r="222" fill="{t[7]}"/><g fill="none" stroke="{W}" stroke-width="7" opacity=".75"><ellipse cx="430" cy="282" rx="96" ry="222"/><path d="M430 60v444M208 282h444M240 168h380M240 396h380"/></g><path d="M150 420C250 560 640 470 742 176" fill="none" stroke="{N}" stroke-width="9" stroke-dasharray="4 24" stroke-linecap="round"/>
<g transform="translate(742 160)"><path d="M0 54C-54 -10-46-84 0-84S54-10 0 54z" fill="{N}"/><circle cy="-34" r="20" fill="{G}"/></g><g transform="translate(150 404)"><path d="M0 54C-54 -10-46-84 0-84S54-10 0 54z" fill="{N}"/><circle cy="-34" r="20" fill="{G}"/></g>
<g transform="translate(640 440)"><circle r="78" fill="#D99A1C" cy="9"/><circle r="78" fill="{G}"/><text y="30" text-anchor="middle" class="d" font-size="88" fill="{N}">₹</text></g>'''
def s_casefile(a,t):
    return f'''<ellipse cx="450" cy="526" rx="340" ry="17" fill="{N}" opacity=".18"/><path d="M170 150a26 26 0 0 1 26-26h170l46 52h296a26 26 0 0 1 26 26v292a26 26 0 0 1-26 26H196a26 26 0 0 1-26-26z" fill="{N}"/>{paper(250,40,300,380,-5,6)}{paper(400,56,290,380,6,6,'#F1F5F9')}
<path d="M140 268a26 26 0 0 1 26-28h568a26 26 0 0 1 26 28l-24 228a28 28 0 0 1-28 25H192a28 28 0 0 1-28-25z" fill="{G if t[0]!=G else t[7]}"/><rect x="270" y="316" width="360" height="104" rx="14" fill="{W}"/><text x="450" y="386" text-anchor="middle" class="d" font-size="{min(50,int(330/(0.56*max(1,len(a.get("label","Case file"))))))}" fill="{N}">{e(a.get("label","Case file"))}</text>'''
def s_parcel(a,t):
    return f'''<ellipse cx="450" cy="526" rx="330" ry="17" fill="{N}" opacity=".18"/><path d="M450 60l250 116v234L450 522 200 410V176z" fill="{G if t[0]!=G else P}"/><path d="M450 292l250-116v234L450 522z" fill="{N}" opacity=".16"/><path d="M200 176l250 116 250-116L450 60z" fill="{W}" opacity=".5"/><path d="M322 118l250 116v88l-46-26-46 6v-24L230 162z" fill="{t[7]}"/><g transform="translate(560 392) skewY(-24)"><rect width="110" height="70" rx="8" fill="{W}"/><path d="M14 20h56M14 40h76" stroke="{N}" stroke-width="8" stroke-linecap="round"/></g>'''
def s_token(a,t):
    return f'''<ellipse cx="450" cy="526" rx="380" ry="16" fill="{N}" opacity=".18"/><rect x="180" y="70" width="540" height="360" rx="28" fill="{N}"/><rect x="206" y="96" width="488" height="308" rx="12" fill="{W}"/><path d="M110 430h680l-30 66a34 34 0 0 1-30 20H170a34 34 0 0 1-30-20z" fill="#2B4D72"/><rect x="246" y="136" width="200" height="20" rx="10" fill="{N}"/><g fill="#C9D3DF"><rect x="246" y="182" width="400" height="13" rx="6"/><rect x="246" y="218" width="400" height="13" rx="6"/><rect x="246" y="254" width="250" height="13" rx="6"/></g><path d="M262 344c40-70 62-60 50-12s22 28 44-10 32-20 24 8 40 22 90-6" fill="none" stroke="{t[7]}" stroke-width="10" stroke-linecap="round"/>{tick(610,328,48,G,N)}<g transform="rotate(-14 760 330)"><rect x="700" y="240" width="112" height="190" rx="22" fill="{t[7]}"/><rect x="722" y="184" width="68" height="60" rx="6" fill="#E9EEF4"/><circle cx="756" cy="376" r="20" fill="{W}"/></g>'''
def s_payslip(a,t):
    s=f'<ellipse cx="450" cy="526" rx="340" ry="17" fill="{N}" opacity=".18"/>{paper(250,30,400,486,-3,0)}<g transform="rotate(-3 450 270)">'
    for i,(l,c) in enumerate(a.get('rows',[['Basic pay',''],['PF',''],['ESI',''],['Net pay','x']])):
        y=112+i*88; s+=f'<rect x="282" y="{y}" width="336" height="68" rx="12" fill="{G if c else "#EDF2F7"}"/><text x="306" y="{y+46}" class="b" font-size="34" fill="{N}">{e(l)}</text><rect x="508" y="{y+27}" width="86" height="15" rx="7" fill="{N}" opacity="{1 if c else .3}"/>'
    s+='</g>'
    for x,y,c in((190,360,t[7]),(714,330,N)): s+=f'<circle cx="{x}" cy="{y}" r="54" fill="{c}"/><path d="M{x-92} 522v-26a92 92 0 0 1 184 0v26z" fill="{c}"/>'
    return s
def s_ledger(a,t):
    s=f'<ellipse cx="450" cy="526" rx="370" ry="17" fill="{N}" opacity=".18"/><path d="M450 130C360 70 210 76 110 116v376c100-40 250-46 340 14 90-60 240-54 340-14V116c-100-40-250-46-340 14z" fill="{N}"/><path d="M450 118C370 66 230 66 134 98v366c96-32 236-32 316 20z" fill="{W}"/><path d="M450 118c80-52 220-52 316-20v366c-96-32-236-32-316 20z" fill="#EEF3F8"/>'
    for i in range(5): s+=f'<rect x="180" y="{160+i*52}" width="130" height="15" rx="7" fill="#C9D3DF"/><rect x="344" y="{164+i*52}" width="62" height="15" rx="7" fill="{t[7]}"/>'
    for i,h in enumerate((90,140,190,250)): s+=f'<rect x="{506+i*60}" y="{420-h}" width="42" height="{h}" rx="7" fill="{G if i==3 else t[7]}"/>'
    return s
def s_compare(a,t):
    s=f'<ellipse cx="450" cy="526" rx="350" ry="17" fill="{N}" opacity=".18"/><rect x="132" y="44" width="636" height="474" rx="22" fill="{N}" opacity=".16"/><rect x="122" y="32" width="636" height="474" rx="22" fill="{W}"/><rect x="122" y="32" width="318" height="92" rx="0" fill="{N}"/><rect x="440" y="32" width="318" height="92" fill="{t[7]}"/>'
    s+=f'<text x="281" y="90" text-anchor="middle" class="b" font-size="34" fill="{W}">{e(a.get("left","You filed"))}</text><text x="599" y="90" text-anchor="middle" class="b" font-size="34" fill="{N if t[7] in ("#6FB1F2","#5CCFB4") else W}">{e(a.get("right","They computed"))}</text>'
    for i in range(4):
        y=150+i*86; hit=i==2
        if hit: s+=f'<rect x="138" y="{y-6}" width="604" height="70" rx="12" fill="{G}"/>'
        for x,w in((170,170),(488,170 if not hit else 230))[:1 if hit and a.get('missing') else 2]: s+=f'<rect x="{x}" y="{y+18}" width="{w}" height="22" rx="11" fill="{N if hit else '#C9D3DF'}"/>'
    return s+f'<path d="M440 124v382" stroke="#DDE4EC" stroke-width="4"/><circle cx="716" cy="354" r="64" fill="{t[7]}" stroke="{W}" stroke-width="10"/><text x="716" y="382" text-anchor="middle" class="d" font-size="84" fill="{N if t[7] in ("#6FB1F2","#5CCFB4") else W}">!</text>'
SCENES={k[2:]:v for k,v in list(globals().items()) if k.startswith('s_')}
ICON={'clock':lambda c:f'<circle cx="80" cy="60" r="50" fill="none" stroke="{c}" stroke-width="11"/><path d="M80 30v32l22 14" fill="none" stroke="{c}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>',
 'hidden':lambda c:f'<path d="M20 60s26-38 60-38 60 38 60 38-26 38-60 38-60-38-60-38z" fill="none" stroke="{c}" stroke-width="11"/><circle cx="80" cy="60" r="17" fill="{c}"/><path d="M28 112L132 8" stroke="{c}" stroke-width="11" stroke-linecap="round"/>',
 'form':lambda c:f'<path d="M40 8h56l32 32v72H40z" fill="none" stroke="{c}" stroke-width="11" stroke-linejoin="round"/><path d="M62 62h44M62 86h30" stroke="{c}" stroke-width="11" stroke-linecap="round"/>',
 'globe':lambda c:f'<g fill="none" stroke="{c}" stroke-width="10"><circle cx="80" cy="60" r="50"/><ellipse cx="80" cy="60" rx="20" ry="50"/><path d="M30 60h100"/></g>',
 'person':lambda c:f'<circle cx="80" cy="34" r="25" fill="{c}"/><path d="M28 114a52 46 0 0 1 104 0z" fill="{c}"/>',
 'shop':lambda c:f'<path d="M28 14h104l14 34H14z" fill="{c}"/><path d="M30 56h100v54H30z" fill="none" stroke="{c}" stroke-width="10"/>'}
def scene(c,t,cls):
    n=c.get('scene')
    if n not in SCENES: sys.exit(f'FAIL: scene {n!r}; use one of {sorted(SCENES)}')
    return f'<svg class="scene {cls}" viewBox="90 20 720 520">{SCENES[n](c.get("scene_args",{}),t)}</svg>'

def css(t):
    f=''.join(f"@font-face{{font-family:{fam};font-weight:200 800;src:url(data:font/woff2;base64,{b64(os.path.join(FONTS,f'{n}-{s}-wght-normal.woff2'))});unicode-range:{u}}}"
      for fam,n in(('D','bricolage-grotesque'),('B','plus-jakarta-sans')) for s,u in(('latin','U+0000-00FF,U+2013-2014,U+2018-201D,U+00B7,U+2022,U+2026,U+2191,U+2193,U+2212'),('latin-ext','U+0100-02BA,U+20A0-20C0')))
    if t[0]==CLEAN: f=f.replace('font-family:D;','font-family:DX;')+''.join(f"@font-face{{font-family:D;font-weight:200 900;src:url(data:font/otf;base64,{b64(os.path.join(FONTS,'Inter-Bold.otf'))})}}" for _ in(0,))
    return f+f'''*{{box-sizing:border-box;margin:0;padding:0}}body{{width:var(--w);height:var(--h);overflow:hidden;position:relative;background:{t[0]};color:{t[1]};font-family:B,sans-serif;font-weight:600}}
.d{{font-family:D;font-weight:800}}.b{{font-family:B;font-weight:800}}
.col{{position:absolute;inset:60px 72px 0;display:flex;flex-direction:column}}
.top{{display:flex;justify-content:space-between;align-items:center;height:76px;flex:none}}.lg{{display:flex;align-items:center;gap:18px;font:800 34px B}}.lg img{{width:76px;height:76px;border-radius:50%}}.tag{{font:700 31px B;color:{t[2]}}}
h1{{font:800 98px/1.16 D;letter-spacing:-.022em;margin-top:40px;text-wrap:balance}}mark{{background:linear-gradient({t[3]},{t[3]}) 0 58%/100% 84% no-repeat;color:{t[4]};padding:0 .14em;margin:0 -.03em;box-decoration-break:clone;-webkit-box-decoration-break:clone}}
.who{{font:600 39px/1.32 B;color:{t[2]};margin-top:26px;text-wrap:pretty}}
.foot{{position:absolute;left:0;right:0;bottom:0;height:92px;padding:0 72px;display:flex;justify-content:space-between;align-items:center;font:700 31px B;background:{t[8]};color:{t[1]}}}
.foot .s{{color:{t[2]};font-weight:600}}.scene{{display:block;overflow:visible}}
.fill{{flex:1;min-height:0;margin:26px 0 92px;width:100%}}
.note{{font:700 38px/1.3 B;margin:28px 0 124px}}
.stairs{{flex:1;display:flex;align-items:flex-end;gap:18px;margin-top:36px;min-height:0}}.st{{flex:1;border-radius:26px;background:{t[5]};color:{t[6]};padding:32px 26px;display:flex;flex-direction:column;justify-content:space-between}}
.st .c{{font:700 33px/1.25 B}}.st .a{{font:800 50px/1.04 D;letter-spacing:-.015em}}.st:last-child{{background:{t[3]};color:{t[4]}}}
.routes{{flex:1;display:flex;flex-direction:column;gap:22px;margin-top:36px;min-height:0}}.rt{{flex:1;border-radius:30px;background:{t[5]};color:{t[6]};padding:0 40px 0 30px;display:flex;align-items:center;gap:26px}}.rt svg{{width:150px;flex:none}}.rt .c{{font:700 36px/1.28 B;}}.rt .a{{font:800 76px/1.1 D;letter-spacing:-.02em}}.rt .l{{font:600 33px/1.3 B;margin-top:4px;opacity:.85}}.rt+.rt{{background:{t[3]};color:{t[4]}}}
.do{{background:{t[5]};color:{t[6]};border-radius:28px;padding:32px 38px;font:700 42px/1.28 B;margin:0 0 124px}}.do b{{display:block;font:800 31px B;color:{'#A86200' if t[3]==G else (t[3] if t[3]!=N else '#8A5200')};margin-bottom:8px}}
.txt{{font:600 46px/1.34 B;margin-top:26px;color:{t[2]};text-wrap:pretty}}
.wa{{background:{t[3]};color:{t[4]};border-radius:32px;padding:44px 46px;margin-top:auto}}.wa span{{display:block;font:700 38px B}}.wa div{{font:800 82px/1.1 D;letter-spacing:-.02em;white-space:nowrap}}
.call{{font:600 38px/1.35 B;color:{t[2]};margin:34px 0 130px}}
.pts{{margin-top:40px;flex:1;display:flex;flex-direction:column;gap:20px;min-height:0}}.pt{{flex:1;background:{t[5]};color:{t[6]};border-radius:26px;padding:0 36px;display:flex;align-items:center;gap:32px}}.pt i{{font:800 92px/1 D;color:{t[7] if t[7] not in ('#6FB1F2','#5CCFB4') else t[0]};width:64px;font-style:normal;flex:none}}.pt b{{font:800 44px/1.12 D;display:block}}.pt p{{font:600 35px/1.3 B;margin-top:6px;opacity:.86}}
.g h1{{font-size:84px;margin-top:0}}.g .col{{inset:56px 64px 0}}.g .mid{{flex:1;display:grid;grid-template-columns:1.08fr 1fr;gap:16px;align-items:center;margin-bottom:92px;min-height:0}}.g .scene{{width:108%;max-height:100%}}.g .sub{{font:600 38px/1.32 B;color:{t[2]};margin-top:26px;text-wrap:pretty}}.g .foot{{height:88px;padding:0 64px}}'''
def page(c):
    t=THEMES.get(c['theme']) or sys.exit(f"FAIL: theme {c['theme']!r}")
    L=c['layout']; g=L=='gmb'; w,h=(1200,900) if g else (1080,1350)
    top=f'<div class="top"><div class="lg"><img src="data:image/webp;base64,{b64(LOGO)}">Income N Filing</div><div class="tag">{e(c.get("tag",""))}</div></div>'
    h1=f'<h1>{mark(c["title"])}</h1>'; who=f'<p class="who">{e(c["who"])}</p>' if c.get('who') else ''
    src=c.get('source'); left=f'<span class="s">{e(src)}</span>' if src else f'<span class="s">{e(c.get("line","GST, income tax, company and payroll filing"))}</span>'
    foot=f'<div class="foot">{left}<span>{e(c["page"]) if c.get("page") else ("" if L=="poster" and not src and c.get("line","")=="" else PHONE)}</span></div>'
    note=f'<p class="note">{e(c.get("note",""))}</p>'
    if L in('poster','cover'): body=top+h1+who+scene(c,t,'fill')
    elif L=='ladder':
        n=len(c['steps']); body=top+h1+who+'<div class="stairs">'+''.join(f'<div class="st" style="height:{100-(n-1-i)*21}%"><div class="c">{e(a)}</div><div class="a">{e(b)}</div></div>' for i,(a,b) in enumerate(c['steps']))+'</div>'+note
    elif L=='routes': body=top+h1+who+'<div class="routes">'+''.join(f'<div class="rt"><svg viewBox="0 0 160 120">{ICON[i]("currentColor")}</svg><div><div class="c">{e(a)}</div><div class="a">{e(b)}</div><div class="l">{e(l)}</div></div></div>' for i,a,b,l in c['routes'])+'</div>'+note
    elif L=='point': body=top+h1+f'<p class="txt">{e(c["text"])}</p>'+scene(c,t,'fill" style="margin:20px 0 26px')+f'<div class="do"><b>What to do</b>{e(c["do"])}</div>'
    elif L=='close': body=top+h1+f'<p class="txt">{e(c["ask"])}</p>{scene(c,t,'fill" style="margin:30px 0 44px') if c.get("scene") else ""}<div class="wa"><span>WhatsApp us</span><div>{PHONE}</div></div><p class="call">Prefer a call? The 20-minute booking link is at the end of the post.</p>'
    elif L=='summary': body=top+h1+who+'<div class="pts">'+''.join(f'<div class="pt"><i>{i}</i><div><b>{e(a)}</b><p>{e(b)}</p></div></div>' for i,(a,b) in enumerate(c['points'],1))+'</div>'+(note if c.get('note') else '<div style="height:124px;flex:none"></div>')
    elif g:
        body=top+f'<div class="mid"><div>{h1}<p class="sub">{e(c["sub"])}</p></div>{scene(c,t,"")}</div>'; foot=f'<div class="foot"><span>Income N Filing, {e(c["city"])}</span></div>'
    else: sys.exit(f'FAIL: layout {L!r}')
    return w,h,f'<!doctype html><meta charset="utf-8"><style>:root{{--w:{w}px;--h:{h}px}}{css(t)}</style><body class="{"g" if g else ""}"><div class="col">{body}</div>{foot}'
CHECK='''()=>{const out=[],W=innerWidth,H=innerHeight,foot=document.querySelector('.foot').getBoundingClientRect().top;
const h=document.querySelector('h1');let s=parseFloat(getComputedStyle(h).fontSize);const lh=()=>{const r=document.createRange();r.selectNodeContents(h);return Math.round(h.getBoundingClientRect().height/(s*1.16))};
while((lh()>(document.body.className=='g'?4:3)||h.scrollWidth>h.clientWidth+1)&&s>64){s-=4;h.style.fontSize=s+'px'}
if(lh()>(document.body.className=='g'?4:3))out.push('title too long');
const sc=document.querySelector('.scene');if(sc){const r=sc.getBoundingClientRect();if(r.height<(document.body.className=='g'?300:230))out.push('no room left for the drawing: shorten the text ('+Math.round(r.height)+'px)')}
document.querySelectorAll('body *').forEach(n=>{if(n.closest('svg')||n.tagName=='STYLE')return;const own=[...n.childNodes].some(x=>x.nodeType==3&&x.data.trim());if(!own)return;const r=n.getBoundingClientRect(),q=n.textContent.slice(0,30);
if(parseFloat(getComputedStyle(n).fontSize)<30)out.push('under 30px: '+q);if(r.right>W-50||r.left<50||r.bottom>H)out.push('outside margin: '+q);if(n.scrollWidth>n.clientWidth+2&&getComputedStyle(n).display!='inline')out.push('too wide: '+q);
if(!n.closest('.foot')&&r.bottom>foot-8)out.push('runs into footer: '+q);
const box=n.closest('.st,.rt,.pt');if(box){const b=box.getBoundingClientRect();if(r.bottom>b.bottom-14||r.top<b.top+10||r.right>b.right-8)out.push('text leaves its box: '+q)}});
document.querySelectorAll('.st').forEach(b=>{const[x,y]=b.children;if(x.getBoundingClientRect().bottom>y.getBoundingClientRect().top-8)out.push('step text overlaps: '+x.textContent)});

return out}'''
def strings(v):
    if isinstance(v,str): yield v
    elif isinstance(v,dict):
        for x in v.values(): yield from strings(x)
    elif isinstance(v,list):
        for x in v: yield from strings(x)
def main(spec):
    out=spec.get('out','.'); os.makedirs(out,exist_ok=True); bad=0; done={}; cards=spec['cards']
    if not cards: sys.exit('FAIL: no cards')
    names=[c['file'] for c in cards]
    if len(set(names))!=len(names): sys.exit('FAIL: two cards share a file name')
    pages=[c['page'].split('/') for c in cards if c.get('page')]
    if pages and [int(a) for a,_ in pages]!=list(range(1,int(pages[0][1])+1)): sys.exit('FAIL: carousel pages must run 1 to N with none missing: '+str([c.get('page') for c in cards]))
    for c in cards:
        if c['theme'] not in THEMES: sys.exit(f"FAIL: theme {c['theme']!r}; use one of {sorted(THEMES)}")
        if re.search(r'[^\u0020-\u017F\u2013\u2014\u2018-\u201D\u2022\u2026\u20B9]',' '.join(strings(c))): sys.exit(f"FAIL: {c['file']}: a character the fonts do not have (emoji, Hindi, arrow)")
    with sync_playwright() as p:
        exe=next((x for x in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(x)),None)
        b=p.chromium.launch(**({'executable_path':exe} if exe else {}))
        for c in spec['cards']:
            txt=' | '.join(strings({k:v for k,v in c.items() if k not in('file','layout','theme')})); errs=[]
            m=re.search(BANNED,txt,re.I)
            if m: errs.append(f'banned word: {m.group(0)}')
            if c['layout']=='gmb' and re.search(r'₹|\bRs\b|https?:|www\.|\d{5}[ -]?\d{5}',txt): errs.append('GMB image: no amount, link or phone number')
            w,h,doc=page(c); pg=b.new_page(viewport={'width':w,'height':h}); pg.set_content(doc); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(150)
            if not pg.evaluate("[...document.fonts].some(f=>f.family=='D'&&f.status=='loaded')&&document.querySelector('.lg img').naturalWidth>0"): errs.append('font or logo did not load')
            errs+=pg.evaluate(CHECK); f=os.path.join(out,c['file']); done[f]=pg.screenshot(); pg.close()
            print(('FAIL ' if errs else 'OK   ')+f,'; '.join(errs)); bad+=bool(errs)
        b.close()
    if bad: print('FAIL: nothing saved. Fix the words and run again.')
    else:
        for f,d in done.items(): open(f,'wb').write(d)
    sys.exit(1 if bad else 0)
if __name__=='__main__': main(json.load(open(sys.argv[1])))
