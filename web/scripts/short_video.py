"""STANDARD SINCE 2 JAN 2027: give scenes an "art" (see motion_video.py for the five drawings) and this script makes the animated version. Scenes without art give the old still slides.

Income N Filing short videos (1080x1920, 30 fps) for YouTube Shorts, Instagram Reels and Facebook Reels.

  python3 short_video.py spec.json

spec = {"out": "file.mp4", "tag": "GST login", "music": true, "voice": "voice.m4a" (optional),
        "scenes": [ {"seconds": 4, "title": "Whose phone gets your *GST OTP?*", "text": "..."},
                    {"seconds": 5, "num": 1, "title": "...", "card": ["Big line", "small line"], "dark": false}, ... ]}
Each scene shows its title first and then fades in the rest. Put *stars* round the words to mark in a title.
Text stays out of the top 250 px and the bottom 350 px (the apps cover those).
Sound: "music": true adds a soft background bed that this script generates itself (sine tones, so no copyright).
"track": "calm", "bright" or "steady" = one of our own fuller tunes (video_music.py, also made in code); left out = calm, the standard tune; "plain" = the old simple bed.
"voice": a recording of the owner's own voice; the bed is then kept low under it. This script makes NO synthetic voice.
It needs ffmpeg, playwright (chromium) and numpy. It refuses banned words, links and prices, like social_cards.py.
"""
import base64, html, json, os, re, subprocess, sys, tempfile, wave
import numpy as np
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); F=os.path.join(HERE,'social_fonts')
LOGO=os.path.join(HERE,'..','public','logo-mark.webp')
N,T,G,BG,CARD,SOFT='#0F2A47','#0C5A55','#FFC650','#FBF7EF','#DDF1EA','#4C5B70'
BANNED=r"(?<![\w-])(CA|chartered accountant|GST practitioner|audit|best|top|no\.?\s?1|leading|expert|specialist|guarantee\w*|free|cheapest|affordable|fastest|instant|hassle-free|100%|trusted|halal|kasba|experts|specialists)(?![\w-])|https?://|www\.|₹|\bRs\.?\s?\d"
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
e=html.escape
mark=lambda t:re.sub(r'\*(.+?)\*',r'<mark>\1</mark>',e(t))
def css():
    return f'''@font-face{{font-family:D;src:url(data:font/otf;base64,{b(os.path.join(F,"Inter-Bold.otf"))})}}
@font-face{{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,{b(os.path.join(F,"plus-jakarta-sans-latin-wght-normal.woff2"))})}}
*{{box-sizing:border-box;margin:0;padding:0}}body{{width:1080px;height:1920px;background:{BG};color:{N};font-family:B;font-weight:600;position:relative;overflow:hidden}}
.top{{position:absolute;top:270px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center}}.lg{{display:flex;align-items:center;gap:20px;font:800 40px B}}.lg img{{width:88px;height:88px;border-radius:50%}}.tag{{font:700 36px B;color:{SOFT}}}
.mid{{position:absolute;top:420px;bottom:400px;left:80px;right:80px;display:flex;flex-direction:column;justify-content:center;gap:44px;overflow:hidden}}
h1{{font:800 104px/1.14 D;letter-spacing:-.022em}}h2{{font:800 84px/1.14 D;letter-spacing:-.02em}}mark{{background:{T};color:#fff;padding:0 .14em}}
p{{font:600 50px/1.36 B;color:{SOFT}}}.num{{width:120px;height:120px;border-radius:50%;background:{G};font:800 76px/120px D;text-align:center}}
.card{{background:{CARD};border-radius:36px;padding:48px 52px}}.card.dk{{background:{T};color:#fff}}.card .a{{font:800 84px/1.1 D;letter-spacing:-.02em;margin-bottom:12px}}.card .l{{font:600 42px/1.34 B;opacity:.92}}
.bar{{position:absolute;left:80px;right:80px;bottom:330px;height:10px;border-radius:5px;background:#E3DED2}}.bar i{{display:block;height:100%;border-radius:5px;background:{T}}}'''
def page(c,tag,inner,prog):
    return f'<html><head><meta charset="utf-8"><style>{c}</style></head><body><div class="top"><div class="lg"><img src="data:image/webp;base64,{b(LOGO)}">Income N Filing</div><div class="tag">{e(tag)}</div></div><div class="mid">{inner}</div><div class="bar"><i style="width:{prog:.0f}%"></i></div></body></html>'
def parts(s,first):
    h=('h1' if first and 'num' not in s else 'h2')
    a=(f'<div class="num">{int(s["num"])}</div>' if 'num' in s else '')+f'<{h}>{mark(s["title"])}</{h}>'
    r=''
    if s.get('card'): r+=f'<div class="card{" dk" if s.get("dark") else ""}"><div class="a">{e(s["card"][0])}</div><div class="l">{e(s["card"][1])}</div></div>'
    if s.get('text'): r+=f'<p>{e(s["text"])}</p>'
    return a,a+r
def bed(path,dur,sr=44100):
    t=np.arange(int(sr*dur))/sr; out=np.zeros_like(t); ch=[[261.63,329.63,392.0],[220.0,261.63,329.63],[174.61,220.0,261.63],[196.0,246.94,293.66]]
    bar=2.8; n=int(dur/bar)+1
    for i in range(n):
        c=ch[i%4]; s=int(i*bar*sr); en=min(len(t),int((i+1)*bar*sr)+int(.4*sr))
        if en<=s: break
        tt=np.arange(en-s)/sr; env=np.minimum(1,tt/.5)*np.minimum(1,(tt[-1]-tt)/.5)
        out[s:en]+=.5*env*sum(np.sin(2*np.pi*f*tt)+.3*np.sin(4*np.pi*f*tt) for f in c)/3
        for k,f in enumerate(c+[c[0]*2]):
            ps=s+int(k*bar/4*sr); m=min(len(t)-ps,int(.9*sr))
            if m>0: pt=np.arange(m)/sr; out[ps:ps+m]+=.35*np.sin(4*np.pi*f*pt)*np.exp(-pt*4)
    out*=np.minimum(1,t/1.)*np.minimum(1,(dur-t)/2.); out=out/np.abs(out).max()*.22
    w=wave.open(path,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype('<i2').tobytes()); w.close()
def run(*a): subprocess.run(['ffmpeg','-v','error','-y',*a],check=True)
def main(spec):
    if any(x.get('art') for x in spec['scenes']):  # the standard: moving drawings
        import motion_video; return motion_video.main(spec)
    S=spec['scenes']; alltext=' '.join(json.dumps(s) for s in S)
    m=re.search(BANNED,alltext,re.I)
    if m: sys.exit(f'FAIL: not allowed in a video: {m.group(0)!r}')
    if not 3<=len(S)<=8: sys.exit('FAIL: use 3 to 8 scenes')
    total=sum(float(s['seconds']) for s in S)
    if total>60: sys.exit(f'FAIL: {total:.0f} seconds; a Short must be 60 seconds or less')
    d=tempfile.mkdtemp(); c=css(); files=[]
    with sync_playwright() as pw:
        br=pw.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920})
        for i,s in enumerate(S):
            a,full=parts(s,i==0)
            for k,hh in(('a',a),('b',full)):
                pg.set_content(page(c,spec.get('tag',''),hh,(i+(1 if k=='b' else .4))*100/len(S))); pg.wait_for_timeout(120)
                if pg.evaluate("(()=>{const m=document.querySelector('.mid');return m.scrollHeight>m.clientHeight+2})()"): sys.exit(f'FAIL: scene {i+1} has too much text for the screen; shorten it')
                pg.screenshot(path=f'{d}/s{i}{k}.png')
        br.close()
    for i,s in enumerate(S):
        sec=float(s['seconds']); lead=min(1.5,max(.8,sec*.22)); tmp=f'{d}/tmp{i}.mp4'; fin=f'{d}/sc{i}.mp4'
        run('-framerate','30','-i',f'{d}/s{i}a.png','-framerate','30','-i',f'{d}/s{i}b.png','-filter_complex',
            f'[0]format=yuv420p,loop=-1:1,trim=duration={lead+.4},setpts=PTS-STARTPTS[x];[1]format=yuv420p,loop=-1:1,trim=duration={sec-lead},setpts=PTS-STARTPTS[y];[x][y]xfade=transition=fade:duration=0.4:offset={lead}[v]',
            '-map','[v]','-r','30','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',tmp)
        os.rename(tmp,fin); files.append(fin)
    open(f'{d}/list.txt','w').write(''.join(f"file '{f}'\n" for f in files)); run('-f','concat','-safe','0','-i',f'{d}/list.txt','-c','copy',f'{d}/v.mp4')
    out=spec['out']; voice=spec.get('voice'); music=spec.get('music',True)
    track=spec.get('track','calm')  # calm is the firm's standard tune (2 Jan 2027)
    if music and track!='plain':
        import video_music as vm
        if track not in vm.T: sys.exit('FAIL: track must be one of '+', '.join(vm.T))
        vm.save(vm.make(track,total),f'{d}/raw.wav'); run('-i',f'{d}/raw.wav','-af','loudnorm=I=-18:TP=-2','-ar','44100',f'{d}/bed.wav')
    elif music: bed(f'{d}/bed.wav',total)
    if voice and music: run('-i',f'{d}/v.mp4','-i',voice,'-i',f'{d}/bed.wav','-filter_complex','[2]volume=0.35[m];[1][m]amix=inputs=2:duration=longest:normalize=0[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(total),out)
    elif voice: run('-i',f'{d}/v.mp4','-i',voice,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(total),out)
    elif music: run('-i',f'{d}/v.mp4','-i',f'{d}/bed.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','128k','-shortest',out)
    else: run('-i',f'{d}/v.mp4','-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-shortest','-c:v','copy','-c:a','aac',out)
    print('OK  ',out,f'{total:.1f} s')
if __name__=='__main__': main(json.load(open(sys.argv[1])))
