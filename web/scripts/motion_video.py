"""Income N Filing animated short videos (1080x1920, 30 fps): drawings that MOVE to explain the rule, soft sounds, our own tune.

  python3 motion_video.py spec.json [--stills]      --stills writes one picture per scene instead of the video (quick look)

spec = {"out","tag","track":"calm", "voice": optional recording, "scenes":[{"seconds","title","text","art","args"}, ...]}   3 to 8 scenes, 60 s at most
Put *stars* round the words of the title to mark. art (each drawing must explain the line, never decorate it):
 flow      args {"nodes":["You","Supplier","Government"], "stop":1, "back":false, "coin":"GST"}   a coin travels along; stop = it is stuck after that node; back = it returns to the first (only when money really comes back from that person)
 timeline  args {"points":[["30 Sep","Supplier files by"],["30 Nov","You reverse by"]], "done":1}   the line draws itself, dates pop up
 papers    args {"items":[["GSTR-1",true],["GSTR-3B",false]], "who":"Supplier's returns"}   papers land, each gets a tick or a cross
 number    args {"to":90,"unit":"days","label":"to apply"}   counts up inside a ring that fills
 sketch    args {"draw":"notice","label":"DRC-01 notice"}   a line drawing that draws itself, then its key part turns solid. draw: notice, bill, shop, phone, calculator, calendar, laptop
 chat      args {"send":"GST","to":"+91 78905 94600"}   a phone, the message types itself and is sent
Same look, banned words and safe margins as short_video.py. Every frame is a pure function of time, so nothing jerks or depends on speed.
"""
import base64,json,os,re,subprocess,sys,tempfile,shutil
from concurrent.futures import ProcessPoolExecutor
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
import short_video as sv, video_music as vm
FPS=30
JS=r'''
const N='#0F2A47',T='#0C5A55',G='#FFC650',C='#DDF1EA',S='#4C5B70',R='#C8553D',W='#fff',L='#D9D2C2';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), P=(t,s,d)=>cl((t-s)/d);
const out=x=>1-Math.pow(1-x,4), io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, back=x=>{const c=1.5;return x<=0?0:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const tx=(x,y,s,sz,f=N,w=800,a='middle',o=1)=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${f}" text-anchor="${a}" opacity="${o}" font-family="${w>=800?'D':'B'}">${esc(s)}</text>`;
const pop=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${Math.max(.001,k)})">${s}</g>`;
const tick=(k,ok=true,r=44)=>{const d=ok?'M-19 2l13 14l25 -28':'M-16 -16l32 32M16 -16l-32 32',len=ok?58:92;return `<circle r="${r}" fill="${ok?T:R}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${len*(1-k)}"/>`};
const icon=(n)=>/gov|dept|portal/i.test(n)?`<path d="M-46 -14L0 -44L46 -14Z" fill="${W}"/><path d="M-36 -6v40M-12 -6v40M12 -6v40M36 -6v40M-48 42h96" stroke="${W}" stroke-width="11"/>`:
 /suppl|seller/i.test(n)?`<path d="M-46 -12l9 -28h74l9 28a15 15 0 0 1-31 0a15 15 0 0 1-30 0a15 15 0 0 1-31 0z" fill="${G}"/><path d="M-37 10v32h74v-32" fill="none" stroke="${W}" stroke-width="9"/><path d="M-10 42v-24h20v24" fill="${W}"/>`:
 `<circle cy="-16" r="21" fill="${G}"/><path d="M-38 42a38 34 0 0 1 76 0z" fill="${W}"/>`;
const coin=(x,y,s,k=1,f=G)=>pop(x,y,k,`<circle r="50" fill="${f}" stroke="${N}" stroke-width="7"/><circle r="37" fill="none" stroke="${N}" stroke-width="3" opacity=".35"/>${tx(0,11,s,31)}`);
const A={
flow(t,d,a){const n=a.nodes,X=n.map((_,i)=>120+i*(680/(n.length-1))),y=250;let s='';
 for(let i=0;i<n.length-1;i++){const k=io(P(t,.35+i*.2,.6)),bad=a.stop!=null&&i>=a.stop;s+=`<line x1="${X[i]+92}" y1="${y}" x2="${X[i]+92+(X[i+1]-X[i]-184)*k}" y2="${y}" stroke="${bad?'#CDBFA8':T}" stroke-width="10" stroke-linecap="round" ${bad?'stroke-dasharray="2 24"':''}/>`}
 n.forEach((m,i)=>{const k=back(P(t,.1+i*.18,.55)),bad=a.stop===i&&!a.back,wb=bad?Math.sin(t*16)*5*Math.exp(-Math.max(0,t-2)*2.4)*(t>2):0;s+=pop(X[i]+wb,y,k,`<circle r="88" fill="${bad&&t>2?R:(i==0?T:N)}"/>${icon(m)}`)+tx(X[i],y+148,m,40,N,800,'middle',P(t,.4+i*.18,.4))});
 const last=a.stop!=null?a.stop:n.length-1;let x,yy=y-140,k=back(P(t,.8,.45));
 if(a.back){const q=io(P(t,1.1,1.5));x=X[n.length-1]+(X[0]-X[n.length-1])*q;yy=y-140-Math.sin(q*Math.PI)*70;s+=coin(x,yy,a.coin||'GST',k);const z=back(P(t,2.55,.45));s+=pop(X[0]+66,y-196,z*.8,tick(out(P(t,2.7,.4))))}
 else{const q=io(P(t,1.1,1));x=X[0]+(X[last]-X[0])*q;yy=y-140-Math.sin(q*Math.PI)*55;s+=coin(x,yy,a.coin||'GST',k);
  if(a.stop!=null){const z=back(P(t,2.15,.45));s+=pop((X[last]+X[last+1])/2,y-4,z,`<circle r="46" fill="${W}" stroke="${R}" stroke-width="8"/>${tx(0,19,'?',56,R)}`)}}
 return s},
timeline(t,d,a){const p=a.points,x0=150,x1=770,y=300,k=io(P(t,.25,1.5)),mx=x0+(x1-x0)*k;let s=`<line x1="${x0-90}" y1="${y}" x2="${x1+90}" y2="${y}" stroke="${L}" stroke-width="14" stroke-linecap="round"/><line x1="${x0-90}" y1="${y}" x2="${mx}" y2="${y}" stroke="${T}" stroke-width="14" stroke-linecap="round"/>`;
 p.forEach((q,i)=>{const x=p.length>1?x0+(x1-x0)*i/(p.length-1):460,ts=.25+1.5*(i/(p.length-1)*.75+.12),z=back(P(t,ts,.5)),hot=i===(a.hot==null?p.length-1:a.hot),pu=hot?1+.05*Math.sin(Math.max(0,t-2.4)*4)*(t>2.4):1;
  s+=pop(x,y,z*pu,`<circle r="36" fill="${hot?R:T}"/><circle r="14" fill="${W}"/>`);
  s+=`<g opacity="${P(t,ts,.3)}" transform="translate(0 ${(1-out(P(t,ts,.6)))*50})"><rect x="${x-145}" y="${y-226}" width="290" height="150" rx="26" fill="${W}" stroke="${hot?R:T}" stroke-width="7"/><rect x="${x-145}" y="${y-226}" width="290" height="40" rx="20" fill="${hot?R:T}"/>${tx(x,y-112,q[0],62)}</g>`;
  s+=`<g opacity="${P(t,ts+.25,.35)}">${q[1].split('|').map((w,j)=>tx(x,y+100+j*50,w,40,S,700)).join('')}</g>`});return s},
papers(t,d,a){const it=a.items,w=250,g=60,tot=it.length*w+(it.length-1)*g,x0=460-tot/2;let s=a.who?tx(460,60,a.who,42,S,700,'middle',P(t,.2,.4)):'';
 it.forEach((q,i)=>{const ts=.3+i*.55,k=out(P(t,ts,.75)),x=x0+i*(w+g),rot=(1-k)*(i%2?14:-14)+(i%2?2:-2),yy=100+(1-k)*230,ok=q[1],z=back(P(t,ts+1.0,.45));
  s+=`<g opacity="${P(t,ts,.15)}" transform="translate(${x+w/2} ${yy+185}) rotate(${rot})"><rect x="${-w/2+8}" y="-172" width="${w}" height="370" rx="20" fill="#0F2A47" opacity=".10"/><rect x="${-w/2}" y="-185" width="${w}" height="370" rx="20" fill="${W}"/><rect x="${-w/2}" y="-185" width="${w}" height="92" rx="20" fill="${ok?T:N}"/><rect x="${-w/2}" y="-125" width="${w}" height="32" fill="${ok?T:N}"/>${tx(0,-123,q[0],45,W)}${[0,1,2,3].map(j=>{const f=out(P(t,ts+.55+j*.1,.5));return `<rect x="${-w/2+30}" y="${-60+j*42}" width="${[190,150,175,110][j]*f*(ok?1:.0)+(ok?0:[190,150,175,110][j]*f)}" height="16" rx="8" fill="${ok?'#C9DCD8':'#E6DFD2'}"/>`}).join('')}${pop(0,150,z*1.15,tick(out(P(t,ts+1.15,.35)),ok))}</g>`});return s},
number(t,d,a){const k=io(P(t,.3,1.7)),r=205,c=2*Math.PI*r,v=Math.round(a.to*k);return pop(460,300,.9+.1*back(P(t,.1,.5)),`<circle r="${r}" fill="${W}" stroke="${L}" stroke-width="30"/><circle r="${r}" fill="none" stroke="${T}" stroke-width="30" stroke-linecap="round" stroke-dasharray="${c*k} ${c}" transform="rotate(-90)"/>${tx(0,38,v,150)}${tx(0,104,a.unit||'',50,S,700)}`)+(a.label?tx(460,586,a.label,40,S,700,'middle',P(t,1.6,.4)):'')},
sketch(t,d,a){const D={
 notice:[['M190 250h540v330h-540z',0],['M190 250L460 430L730 250',0],['M270 250V70h380v180',0],['M330 130h200M330 180h200',0],['M650 70m-62 0a62 62 0 1 0 124 0a62 62 0 1 0 -124 0',R],['M650 38v36',1],['M650 99v1',1]],
 bill:[['M260 60h400v510l-50-36l-50 36l-50-36l-50 36l-50-36l-50 36l-50-36l-50 36z',0],['M320 140h180',0],['M320 205h280',0],['M320 270h280',0],['M480 340h120v84h-120z',G],['M510 382h60',0]],
 shop:[['M200 250v320h520V250',0],['M210 110h500l40 140h-580z',T],['M335 110l-20 140',1],['M460 110v140',1],['M585 110l20 140',1],['M260 570V350h150v220',0],['M470 350h190v130h-190z',0]],
 phone:[['M330 40h260a34 34 0 0 1 34 34v472a34 34 0 0 1 -34 34h-260a34 34 0 0 1 -34 -34v-472a34 34 0 0 1 34 -34z',0],['M425 82h70',0],['M345 190h230v120h-230z',T],['M390 250h1',1],['M437 250h1',1],['M484 250h1',1],['M531 250h1',1],['M350 380h220',0],['M350 440h150',0]],
 calculator:[['M270 40h380a30 30 0 0 1 30 30v480a30 30 0 0 1 -30 30h-380a30 30 0 0 1 -30 -30v-480a30 30 0 0 1 30 -30z',0],['M295 100h330v110h-330z',T],['M540 155h50',1],['M315 300h30',0],['M445 300h30',0],['M575 300h30',0],['M315 395h30',0],['M445 395h30',0],['M575 395h30',0],['M315 490h160',0],['M575 490h30',0]],
 calendar:[['M220 120h480v440h-480z',0],['M220 120h480v110h-480z',T],['M330 70v90',0],['M590 70v90',0],['M300 320h40',0],['M440 320h40',0],['M580 320h40',0],['M300 410h40',0],['M460 410m-44 0a44 44 0 1 0 88 0a44 44 0 1 0 -88 0',R],['M580 410h40',0],['M300 500h40',0],['M440 500h40',0]],
 laptop:[['M230 110h460v320h-460z',0],['M150 500h620l-46-70h-528z',0],['M280 170h200',0],['M280 230h300',0],['M280 290h180',0],['M520 315h120v70h-120z',T],['M554 350l16 14l34 -28',1]]};
 const q=D[a.draw];if(!q)throw new Error('sketch: no drawing called '+a.draw);const st=1.5/q.length;
 return `<g transform="rotate(${Math.sin(t*1.8)*1.1} 460 320)" stroke-linecap="round" stroke-linejoin="round">`+q.map(([p,f],i)=>{const k=io(P(t,.1+i*st,.7)),z=out(P(t,.55+i*st,.45)),solid=typeof f==='string';
  return k>0?`<path d="${p}" pathLength="1" stroke="${f===1?W:N}" stroke-width="12" fill="${solid?f:'none'}" fill-opacity="${solid?z:0}" stroke-dasharray="1 2" stroke-dashoffset="${1-k}"/>`:''}).join('')+'</g>'+(a.label?tx(460,640,a.label,42,S,700,'middle',P(t,1.5,.4)):'')},
chat(t,d,a){const k=out(P(t,.1,.8)),y=(1-k)*360,m=String(a.send),n=Math.floor(cl((t-1)/.5)*m.length+.001),snt=P(t,1.85,.35),z=back(snt),w=Math.max(170,m.length*46+100);
 return `<defs><clipPath id="ph"><rect x="0" y="-40" width="920" height="662"/></clipPath></defs><g clip-path="url(#ph)"><g transform="translate(0 ${y})"><rect x="215" y="0" width="490" height="760" rx="58" fill="${N}"/><rect x="235" y="20" width="450" height="760" rx="42" fill="${C}"/><rect x="235" y="20" width="450" height="110" rx="42" fill="${T}"/><rect x="235" y="85" width="450" height="45" fill="${T}"/>${tx(460,68,'Income N Filing',34,W)}${tx(460,108,a.to,28,W,700)}
 ${snt>0?`<g opacity="${snt}" transform="translate(${660-w} ${230+(1-z)*130})"><rect width="${w}" height="104" rx="34" fill="${W}"/>${tx(w/2-16,72,m,58)}<path d="M${w-52} 78l8 8l17 -20M${w-38} 82l4 4l17 -20" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round" opacity="${P(t,2.3,.3)}"/></g>`:''}
 <rect x="260" y="470" width="320" height="86" rx="43" fill="${W}"/>${snt>0?tx(292,525,'Message',34,'#9AA5B1',600,'start'):tx(292,529,m.slice(0,n),44,N,800,'start')+(t<1.85&&Math.floor(t*2.4)%2==0?`<rect x="${298+n*33}" y="490" width="5" height="46" fill="${T}"/>`:'')}
 ${pop(632,513,1+.18*Math.sin(Math.PI*P(t,1.65,.35)),`<circle r="45" fill="${T}"/><path d="M-16 -18L22 0L-16 18L-9 0Z" fill="${W}"/>`)}</g></g>`}};
const SC=SPEC.scenes;let acc=0;SC.forEach(s=>{s.t0=acc;acc+=s.seconds});const TOT=acc;
const el=document.getElementById('stage');
SC.forEach((s,i)=>{let mk=false;const w=s.title.split(/\s+/).map(x=>{let a=x.startsWith('*');if(a){mk=true;x=x.slice(1)}let m=mk;let e=x.match(/^(.*)\*(\W*)$/);if(e){x=e[1]+e[2];mk=false}return [m,esc(x),!!e]}).map((q,j,a)=>{const m=q[0],L=m&&j&&a[j-1][0]&&!a[j-1][2],R=m&&!q[2]&&a[j+1]&&a[j+1][0];return `<span class="w${m?' m':''}"${m?` style="padding:0 ${R?.14:.12}em 0 ${L?.14:.12}em"`:''}>${q[1]}</span>`+(R?'<wbr>':' ')}).join('');
 el.insertAdjacentHTML('beforeend',`<section id="s${i}"><svg viewBox="0 0 920 640"></svg><h1 class="${s.title.length>44?'sm':''}">${w}</h1><p>${esc(s.text||'')}</p></section>`);s.el=document.getElementById('s'+i);s.w=[...s.el.querySelectorAll('.w')];s.svg=s.el.querySelector('svg');s.p=s.el.querySelector('p')});
function seek(T0){SC.forEach((s,i)=>{const t=T0-s.t0,lastS=i===SC.length-1,inn=i?out(P(t,-.25,.6)):1,ex=lastS?0:io(P(t,s.seconds-.35,.45));const vis=t>-.26&&t<s.seconds+.12;s.el.style.display=vis?'block':'none';if(!vis)return;
  s.el.style.transform=`translateX(${(1-inn)*420-ex*420}px)`;s.el.style.opacity=Math.min(i?P(t,-.2,.35):1,1-ex);
  s.svg.innerHTML=s.art?A[s.art](Math.max(0,t+.35),s.seconds,s.args||{}):'';s.svg.style.transform=`translateY(${Math.sin(t*1.5)*7}px) scale(${1+.02*P(t,0,s.seconds)})`;
  s.w.forEach((w,j)=>{const k=i?out(P(t,-.14+j*.06,.5)):1;w.style.transform=`translateY(${(1-k)*46}px)`;w.style.opacity=k;if(w.classList.contains('m')){const q=io(P(t,(i?.3:.35)+j*.06,.45));w.style.backgroundSize=`${q*100}% 100%`;w.style.color=q>.55?'#fff':N}});
  const q=out(P(t,i?.35:.5,.55));s.p.style.opacity=q;s.p.style.transform=`translateY(${(1-q)*30}px)`});
 document.getElementById('bar').style.width=(100*T0/TOT)+'%';document.getElementById('blob').style.transform=`translate(${Math.sin(T0*.35)*60}px,${Math.cos(T0*.28)*50}px)`}
'''
def html(spec):
    b=sv.b; F=sv.F
    css=f'''@font-face{{font-family:D;font-weight:800;src:url(data:font/otf;base64,{b(os.path.join(F,"Inter-Bold.otf"))})}}@font-face{{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,{b(os.path.join(F,"plus-jakarta-sans-latin-wght-normal.woff2"))})}}
*{{box-sizing:border-box;margin:0;padding:0}}body{{width:1080px;height:1920px;background:#FBF7EF;color:#0F2A47;font-family:B;overflow:hidden;position:relative}}
#blob{{position:absolute;left:120px;top:330px;width:840px;height:840px;border-radius:50%;background:radial-gradient(closest-side,#E4F2EC 0%,#E4F2EC00 100%)}}
.top{{position:absolute;top:262px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:3}}.lg{{display:flex;align-items:center;gap:18px;font:800 38px B}}.lg img{{width:80px;height:80px;border-radius:50%}}.tag{{font:700 34px B;color:#4C5B70}}
section{{position:absolute;inset:0;will-change:transform}}svg{{position:absolute;left:80px;top:390px;width:920px;height:640px;overflow:visible}}
section{{display:block}}h1{{position:absolute;left:80px;right:80px;top:1066px;font:800 88px/1.14 D;letter-spacing:-.022em}}h1.sm{{font-size:72px}}.w{{display:inline-block}}.w.m{{background:linear-gradient(#0C5A55,#0C5A55) no-repeat left/0% 100%;padding:0 .12em;margin:0 -.02em}}
p{{position:absolute;left:80px;right:80px;top:1318px;font:600 45px/1.34 B;color:#4C5B70}}
.tr{{position:absolute;left:80px;right:80px;top:1568px;height:10px;border-radius:5px;background:#E3DED2;z-index:3}}#bar{{height:100%;width:0;border-radius:5px;background:#0C5A55}}'''
    return f'<html><head><meta charset="utf-8"><style>{css}</style></head><body><div id="blob"></div><div class="top"><div class="lg"><img src="data:image/webp;base64,{b(sv.LOGO)}">Income N Filing</div><div class="tag">{sv.e(spec.get("tag",""))}</div></div><div id="stage"></div><div class="tr"><div id="bar"></div></div><script>const SPEC={json.dumps(spec)};{JS}</script></body></html>'
CHECK='''()=>{const o=[];SC.forEach((s,i)=>{seek(s.t0+s.seconds-.45);const h=s.el.querySelector('h1').getBoundingClientRect(),p=s.p.getBoundingClientRect();if(h.bottom>1312)o.push(`scene ${i+1}: title too long`);if(p.bottom>1552)o.push(`scene ${i+1}: text too long`);for(const x of s.svg.querySelectorAll('text')){const r=x.getBoundingClientRect();if(r.width&&(r.left<30||r.right>1050))o.push(`scene ${i+1}: words in the drawing run off the side: ${x.textContent}`)}
 const B=[...s.svg.querySelectorAll('text')].filter(x=>{let q=x,v=1;while(q&&q!==s.svg){v*=+(q.getAttribute('opacity')??1);q=q.parentNode}return v>.5}).map(x=>[x.textContent,x.getBoundingClientRect(),+x.getAttribute('font-size')]).filter(x=>x[0].trim()&&x[1].width>8);
 B.forEach((a,j)=>{if(a[2]<28)o.push(`scene ${i+1}: words too small for a phone: ${a[0]}`);if(a[1].bottom>1085)o.push(`scene ${i+1}: drawing words touch the title: ${a[0]}`);for(const b of B.slice(j+1)){const w=Math.min(a[1].right,b[1].right)-Math.max(a[1].left,b[1].left),h=Math.min(a[1].bottom,b[1].bottom)-Math.max(a[1].top,b[1].top);if(w>4&&h>.35*Math.min(a[1].height,b[1].height))o.push(`scene ${i+1}: words overlap: ${a[0]} / ${b[0]}`)}});
 if(i&&s.art===SC[i-1].art&&JSON.stringify(s.args)===JSON.stringify(SC[i-1].args))o.push(`scene ${i+1}: same drawing twice in a row`)});return o}'''
def work(a):
    path,idx,d=a
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        br=pw.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920}); pg.goto('file://'+path); pg.evaluate('document.fonts.ready')
        for i in idx: pg.evaluate(f'seek({i/FPS})'); pg.screenshot(path=f'{d}/{i:05d}.jpg',type='jpeg',quality=93)
        br.close()
def effects(S,total):
    SR=vm.SR; x=np.zeros((int(SR*total)+SR,2)); rng=np.random.default_rng(3)
    def put(y,t,g,p=.5):
        s=int(t*SR); e=min(len(x),s+len(y)); x[s:e,0]+=g*y[:e-s]*(1-p); x[s:e,1]+=g*y[:e-s]*p
    def whoosh():
        n=int(SR*.55); t=np.arange(n)/SR; z=rng.standard_normal(n); k=np.ones(40)/40; z=np.convolve(np.convolve(z,k,'same'),k,'same'); return z/np.abs(z).max()*np.sin(np.pi*t/.55)**2
    def pop():
        t=np.arange(int(SR*.12))/SR; return np.sin(2*np.pi*(430*t+9*(1-np.exp(-t*50))))*np.exp(-t*42)*np.minimum(1,t/.002)
    def bell(m):
        t=np.arange(int(SR*.9))/SR; return (np.sin(2*np.pi*vm.f(m)*t)+.3*np.sin(4*np.pi*vm.f(m)*t))*np.exp(-t*5)*np.minimum(1,t/.004)
    t0=-.35  # the drawings start 0.35 s early, so that no scene opens on an empty screen
    for i,s in enumerate(S):
        if i: put(whoosh(),t0+.05,.30,.35+.3*(i%2))
        a,g=s.get('art'),s.get('args',{})
        if a=='flow': put(pop(),t0+.85,.35); put(bell(81 if g.get('back') or g.get('stop') is None else 69),t0+(2.55 if g.get('back') else 2.15),.13)
        if a=='timeline':
            n=len(g['points']); [put(pop(),t0+.25+1.5*(k/max(1,n-1)*.75+.12),.4,.3+.4*k/max(1,n-1)) for k in range(n)]
        if a=='papers': [(put(pop(),t0+.3+k*.55+.45,.3),put(bell(81 if q[1] else 69),t0+.3+k*.55+1.05,.11)) for k,q in enumerate(g['items'])]
        if a=='sketch': put(pop(),t0+.95,.3); put(bell(76),t0+1.9,.09)
        if a=='number': put(bell(81),t0+1.95,.13)
        if a=='chat': put(pop(),t0+1.85,.45); put(bell(86),t0+2.3,.11)
        t0+=s['seconds']
    return x[:int(SR*total)]
def main(spec,stills=False):
    S=spec['scenes']; m=re.search(sv.BANNED,' '.join(json.dumps(s) for s in S),re.I)
    if m: sys.exit(f'FAIL: not allowed in a video: {m.group(0)!r}')
    if not 3<=len(S)<=8: sys.exit('FAIL: use 3 to 8 scenes')
    total=sum(float(s['seconds']) for s in S)
    if total>60: sys.exit('FAIL: 60 seconds or less')
    ok=('flow','timeline','papers','number','sketch','chat')
    for i,c in enumerate(S,1):
        if c.get('art') not in ok or 'card' in c or 'num' in c: sys.exit(f"FAIL: scene {i}: give it an art ({', '.join(ok)}) and no card or num; the last scene is art chat with args send and to")
    if any(float(s['seconds'])<3.4 for s in S): sys.exit('FAIL: a scene needs 3.4 seconds or more, or its drawing is cut off')
    d=tempfile.mkdtemp(); path=f'{d}/p.html'; open(path,'w').write(html(spec))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        br=pw.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920}); errs=[]; pg.on('pageerror',lambda x:errs.append(str(x))); pg.goto('file://'+path); pg.evaluate('document.fonts.ready'); bad=errs or pg.evaluate(CHECK)
        if bad: sys.exit('FAIL: '+'; '.join(bad))
        if stills:
            t=0
            for i,s in enumerate(S): pg.evaluate(f'seek({t+s["seconds"]-.5})'); pg.screenshot(path=f'{os.path.splitext(spec["out"])[0]}-s{i+1}.png'); t+=s['seconds']
        br.close()
    if stills: return print('OK stills')
    n=int(round(total*FPS)); k=max(1,min(4,os.cpu_count() or 1)); c=[list(range(n))[j*n//k:(j+1)*n//k] for j in range(k)]
    with ProcessPoolExecutor(k) as ex: list(ex.map(work,[(path,q,d) for q in c]))
    x=vm.make(spec.get('track','calm'),total)*(.35 if spec.get('voice') else 1)+effects(S,total); x=x/max(1,np.abs(x).max()/.95); vm.save(x,f'{d}/a.wav')
    v=['-framerate',str(FPS),'-i',f'{d}/%05d.jpg']; tail=['-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-ar','44100','-movflags','+faststart','-t',str(total),spec['out']]
    if spec.get('voice'): sv.run(*v,'-i',spec['voice'],'-i',f'{d}/a.wav','-filter_complex','[1][2]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-16:TP=-2[a]','-map','0:v','-map','[a]',*tail)
    else: sv.run(*v,'-i',f'{d}/a.wav','-af','loudnorm=I=-18:TP=-2','-map','0:v','-map','1:a',*tail)
    shutil.rmtree(d); print('OK  ',spec['out'],f'{total:.1f} s')
if __name__=='__main__': main(json.load(open(sys.argv[1])),'--stills' in sys.argv)
