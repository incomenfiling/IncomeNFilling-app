"""Income N Filing LinkedIn image templates (1080x1350, 4:5). One look for every post.

  timeline(path, tag, title, who, steps, source)        deadline post (light)
  slabs(path, tag, big, big2, who, question, rows, punch, source)   "which one applies to you" (navy)
  carousel(prefix, tag, cover, who, stake, points, ask, source=None)   swipe set: cover + points + closing
  trust(path, tag, statement, steps, closing)           how-we-work card (navy)

Each returns the list of PNG paths it saved. Built-in rules: Inter font, navy/gold brand, the same
footer on every image, 70 px margins, no text under 30 px, every image says who it is for.
Carousel slides size their own text to fill the slide and stop with an error (ValueError) when a
point runs into the box or the source line is too long: fix the words, not the layout.
On a carousel the source is one short line: "<site>, <D Mon YYYY>".
Set INTER_DIR and INF_LOGO if the font folder or the logo file live elsewhere.
"""
import os, sys
sys.dont_write_bytecode=True
from PIL import Image, ImageDraw, ImageFont
W, H = 1080, 1350
NAVY=(15,35,56); NAVY2=(29,65,98); GOLD=(239,168,46); DGOLD=(185,119,0); LIGHT=(247,245,240)
WHITE=(255,255,255); INK=(58,74,92); PALE=(210,218,228); RED=(190,52,40); LINE=(185,177,160)
FD=os.environ.get('INTER_DIR','/usr/share/fonts/opentype/inter')
LOGO=os.environ.get('INF_LOGO',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','logo-mark.webp'))
PHONE='+91 78905 94600'
def F(w,s): return ImageFont.truetype(f'{FD}/Inter-{w}.otf',s)
def wrap(d,text,font,maxw):
    out=[]
    for p in text.split('\n'):
        line=''
        for word in p.split():
            t=(line+' '+word).strip()
            if d.textlength(t,font=font)<=maxw: line=t
            else:
                if line: out.append(line)
                line=word
        out.append(line)
    return out
def para(d,xy,text,font,fill,maxw,gap=1.25):
    x,y=xy; lh=int(font.size*gap)
    for l in wrap(d,text,font,maxw):
        d.text((x,y),l,font=font,fill=fill); y+=lh
    return y
def base(dark):
    im=Image.new('RGB',(W,H),NAVY if dark else LIGHT); d=ImageDraw.Draw(im)
    if not dark: d.rectangle((0,0,W,14),fill=GOLD)
    return im,d
def tagline(d,tag,dark,y=84):
    f=F('Bold',30); w=d.textlength(tag,font=f)
    if dark:
        d.rounded_rectangle((70,y-14,70+w+56,y+48),31,fill=NAVY2); d.text((98,y),tag,font=f,fill=GOLD)
    else: d.text((70,y),tag,font=f,fill=DGOLD)
    return y+84
def whofor(d,who,dark,y):
    return para(d,(70,y),'For '+who,F('SemiBold',34),GOLD if dark else DGOLD,940)+18
def footer(im,d,source=None,page=None):
    d.rectangle((0,1190,W,H),fill=NAVY); d.rectangle((0,1190,W,1194),fill=GOLD)
    lg=Image.open(LOGO).convert('RGBA').resize((104,104)); im.paste(lg,(70,1218),lg)
    d.text((196,1222),'Income N Filing',font=F('Bold',38),fill=WHITE)
    d.text((196,1272),'WhatsApp '+PHONE,font=F('SemiBold',30),fill=GOLD)
    # with a page number: source on the top line (room up to 500 px), page number below it, so neither meets the WhatsApp line
    if page: d.text((W-70,1274 if source else 1228),page,font=F('Bold',34),fill=PALE,anchor='ra')
    if source:
        f=F('Medium',30); y=1228; lines=wrap(d,source,f,500 if page else 420)
        if page and len(lines)>1: raise ValueError('source line too long for a slide footer: write it as "<site>, <D Mon YYYY>", e.g. "pib.gov.in, 22 Dec 2026"')
        for l in lines[:(1 if page else 2)]:
            d.text((W-70,y),l,font=f,fill=PALE,anchor='ra'); y+=40

def headline(d,text,dark,y,size=76,maxw=940):
    f=F('ExtraBold',size)
    while len(wrap(d,text,f,maxw))>3 and size>56: size-=4; f=F('ExtraBold',size)
    return para(d,(70,y),text,f,WHITE if dark else NAVY,maxw,1.12)+18

def timeline(path,tag,title,who,steps,source):
    """steps = [(when, what, note, 'navy'|'red'|'gold')], 2 or 3 steps."""
    im,d=base(False); y=tagline(d,tag,False); y=headline(d,title,False,y); y=whofor(d,who,False,y)
    top=y+16; cols={'navy':NAVY,'red':RED,'gold':DGOLD}; slot=(1170-top)//len(steps)
    d.rectangle((97,top+30,107,top+slot*(len(steps)-1)+30),fill=LINE)
    for i,(when,what,note,c) in enumerate(steps):
        yy=top+i*slot; col=cols[c]
        d.ellipse((76,yy+6,128,yy+58),fill=col)
        d.text((160,yy),when,font=F('ExtraBold',56),fill=col)
        y2=para(d,(160,yy+74),what,F('Bold',40),NAVY,850,1.2)
        para(d,(160,y2+6),note,F('Medium',36),INK,850,1.28)
    footer(im,d,source); im.save(path); return [path]

def slabs(path,tag,big,big2,who,question,rows,punch,source):
    """rows = [(condition, answer)], 2 or 3 rows."""
    im,d=base(True); y=tagline(d,tag,True)
    d.text((70,y),big,font=F('ExtraBold',96),fill=WHITE); y+=108
    if big2: d.text((70,y),big2,font=F('ExtraBold',96),fill=GOLD); y+=122
    y=whofor(d,who,True,y); y=para(d,(70,y),question,F('Medium',38),PALE,940)+20
    ph=len(wrap(d,punch,F('SemiBold',38),940))*50
    rh=(1160-ph-24-y)//len(rows)-16
    for a,b in rows:
        d.rounded_rectangle((70,y,W-70,y+rh),22,fill=LIGHT); d.rectangle((70,y+22,82,y+rh-22),fill=GOLD)
        d.text((112,y+rh//2-54),a,font=F('SemiBold',36),fill=INK)
        d.text((112,y+rh//2-4),b,font=F('ExtraBold',46),fill=NAVY); y+=rh+16
    para(d,(70,y+8),punch,F('SemiBold',38),GOLD,940)
    footer(im,d,source); im.save(path); return [path]

def carousel(prefix,tag,cover,who,stake,points,ask,source=None):
    """points = [(title, what happens, what to do)], 2-4 points. ask = what to send on WhatsApp.
    source is printed on the point slides only; pass None when the points are our own experience."""
    paths=[]; n=len(points)+2
    im,d=base(True); y=tagline(d,tag,True)
    d.text((70,y+10),str(len(points)),font=F('ExtraBold',300),fill=GOLD)
    y=headline(d,cover,True,y+350,size=88); y=whofor(d,who,True,y+6)
    para(d,(70,y+4),stake,F('Medium',40),PALE,940,1.3)
    d.text((70,1110),f'{n} slides  \u2192',font=F('Bold',40),fill=GOLD)
    footer(im,d,None,f'1 / {n}'); p=f'{prefix}-1.png'; im.save(p); paths.append(p)
    for i,(t,x,fix) in enumerate(points,1):
        im,d=base(False); y=tagline(d,tag,False)
        d.text((70,y),f'{i:02d}',font=F('ExtraBold',170),fill=GOLD)
        y=para(d,(70,y+215),t,F('ExtraBold',68),NAVY,940,1.14)+26
        fl=wrap(d,fix,F('SemiBold',42),860); bh=104+len(fl)*55; btop=1150-bh
        # body text grows (44 to 72 px) to fill the space above the WHAT TO DO box; what is left is split above and below it
        bs=44
        for s2 in range(72,43,-2):
            if y+len(wrap(d,x,F('Medium',s2),940))*int(s2*1.34)<=btop-56: bs=s2; break
        bh2=len(wrap(d,x,F('Medium',bs),940))*int(bs*1.34)
        if y+bh2>btop-24: raise ValueError(f'point {i}: text runs into the WHAT TO DO box; shorten it')
        para(d,(70,y+max(0,(btop-56-y-bh2)//2)),x,F('Medium',bs),INK,940,1.34)
        d.rounded_rectangle((70,btop,W-70,1150),24,fill=NAVY)
        d.text((110,btop+28),'WHAT TO DO',font=F('Bold',32),fill=GOLD)
        para(d,(110,btop+78),fix,F('SemiBold',42),WHITE,860,1.3)
        footer(im,d,source,f'{i+1} / {n}'); p=f'{prefix}-{i+1}.png'; im.save(p); paths.append(p)
    im,d=base(True); y0=tagline(d,tag,True)
    # closing slide: measure the block first, then centre it between the tag and the call line
    def closing(dd,y,asz):
        y=headline(dd,'Not sure which of these is in your file?',True,y,size=84)
        y=para(dd,(70,y+16),ask,F('Medium',asz),PALE,940,1.36)
        dd.rounded_rectangle((70,y+50,W-70,y+190),28,fill=GOLD)
        dd.text((W//2,y+120),'WhatsApp '+PHONE,font=F('ExtraBold',50),fill=NAVY,anchor='mm')
        return para(dd,(70,y+230),'One person prepares your file. A second checks it before it is filed.',F('Medium',38),PALE,940,1.34)
    tmp=ImageDraw.Draw(Image.new('RGB',(W,H))); asz=44
    for s2 in range(56,43,-2):
        if closing(tmp,y0+40,s2)<=1070: asz=s2; break
    end=closing(tmp,y0+40,asz)
    if end>1090: raise ValueError('closing slide: the ask is too long; shorten it')
    closing(d,y0+40+max(0,(1070-end)//2),asz)
    d.text((70,1110),'20-minute call: link at the end of the post',font=F('SemiBold',34),fill=GOLD)
    footer(im,d,None,f'{n} / {n}'); p=f'{prefix}-{n}.png'; im.save(p); paths.append(p)
    return paths

def trust(path,tag,statement,steps,closing):
    """steps = [(label, text)] exactly 3."""
    im,d=base(True); y=tagline(d,tag,True); y=headline(d,statement,True,y,size=88)+24
    slot=(1060-y)//3
    for i,(a,b) in enumerate(steps,1):
        d.ellipse((70,y,166,y+96),fill=GOLD); d.text((118,y+48),str(i),font=F('ExtraBold',52),fill=NAVY,anchor='mm')
        d.text((200,y-6),a,font=F('Bold',48),fill=WHITE)
        para(d,(200,y+58),b,F('Medium',40),PALE,800,1.28); y+=slot
    d.line((70,1076,W-70,1076),fill=NAVY2,width=3)
    para(d,(70,1100),closing,F('SemiBold',38),GOLD,940)
    footer(im,d,None); im.save(path); return [path]

if __name__=='__main__':
    o='samples'; os.makedirs(o,exist_ok=True)
    timeline(f'{o}/A-timeline.png','INCOME TAX RETURN  \u00b7  FY 2025-26','Return not filed, or filed with a mistake?','salaried people, freelancers and NRIs',
      [('This week','Check your return on the e-filing portal','Filed and e-verified? Does it match your AIS?','navy'),
       ('31 Dec 2026','Last date for a late (belated) return','Earlier, if your assessment is completed first.','red'),
       ('31 Mar 2027','Last date to revise a filed return','Check the fee that applies before you revise.','gold')],'Source: incometax.gov.in Checked 16 Dec 2026')
    slabs(f'{o}/B-slabs.png','GST ANNUAL RETURN  \u00b7  FY 2025-26','Due 31 December','2026','regular GST-registered businesses','Which form applies to your turnover?',
      [('Up to \u20b92 crore','GSTR-9 optional'),('Above \u20b92 crore, up to \u20b95 crore','GSTR-9 required'),('Above \u20b95 crore','GSTR-9 + GSTR-9C')],
      'Once filed, GSTR-9 cannot be revised.','Source: cbic-gst.gov.in Checked 20 Dec 2026')
    carousel(f'{o}/C-carousel','GST ANNUAL RETURN','mistakes we see in GSTR-9 every December','GST-registered businesses above \u20b92 crore turnover',
      'The annual return cannot be revised, so each one has to be found before you file.',
      [('Credit not matched with GSTR-2B','Input credit in the books is higher than what suppliers reported.','Match the books with GSTR-2B month by month before you file.'),
       ('Sales missed in GSTR-3B','An invoice sits in GSTR-1 but its tax was never paid in GSTR-3B.','Compare GSTR-1 with GSTR-3B for every month and list the gaps.'),
       ('Books and returns do not agree','Turnover in the accounts differs from the returns, and nobody has listed why.','Write down each difference and its reason before filing.')],
      'Send us your turnover range and whether all monthly returns are filed. We tell you which form applies.','cbic-gst.gov.in, 20 Dec 2026')
    trust(f'{o}/D-trust.png','HOW WE WORK','The person who prepares your return never files it alone.',
      [('One person prepares','Your return or filing is prepared from your documents.'),('A second person checks','A different team member reviews it against the same papers.'),('Then we file','You get the filed proof.')],
      'Since 2017. A team of 50+ people.')
