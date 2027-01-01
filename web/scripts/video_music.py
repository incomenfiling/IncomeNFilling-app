"""Original background tracks for Income N Filing videos. Every note is made here in code: no samples, no library, no song."""
import numpy as np, wave, sys
SR=44100
f=lambda m:440*2**((m-69)/12)
def pluck(m,d,br=.5):
    n=int(SR*d); t=np.arange(n)/SR; x=np.zeros(n); fr=f(m)
    for h in range(1,9): x+=np.sin(2*np.pi*fr*h*t*(1+.0003*h*h))*np.exp(-t*(2.2+h*1.5))*br**(h-1)
    return x*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.05)
def pad(ms,d):
    n=int(SR*d); t=np.arange(n)/SR; x=np.zeros((n,2))
    for m in ms:
        for k,(dt,p) in enumerate(((-.0018,0),(0,.5),(.0018,1))):
            s=np.sin(2*np.pi*f(m)*(1+dt)*t+k)+.25*np.sin(4*np.pi*f(m)*(1+dt)*t); x[:,0]+=s*(1-p); x[:,1]+=s*p
    return x*(np.minimum(1,t/.7)*np.minimum(1,(d-t)/.7))[:,None]/len(ms)
def kick():
    t=np.arange(int(SR*.28))/SR; return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*28))))*np.exp(-t*14)
def shaker(rng):
    n=int(SR*.07); x=np.diff(rng.standard_normal(n+1)); return x*np.exp(-np.arange(n)/SR*60)
def room(x,rng,w):
    n=int(SR*1.3); ir=rng.standard_normal((n,2))*np.exp(-np.arange(n)/SR*4.5)[:,None]
    k=np.ones(18)/18; ir=np.stack([np.convolve(ir[:,c],k,'same') for c in(0,1)],1); ir/=np.sqrt((ir**2).sum(0))
    L=len(x)+n; W=np.fft.irfft(np.fft.rfft(x,L,axis=0)*np.fft.rfft(ir,L,axis=0),L,axis=0)[:len(x)]
    return x+w*W
T={'calm':(84,[(57,60,64),(53,57,60),(48,52,55),(55,59,62)],[0,2,1,2,0,2,1,2],0,0),
   'bright':(100,[(60,64,67),(55,59,62),(57,60,64),(53,57,60)],[0,1,2,3,2,1,2,1],1,1),
   'steady':(92,[(62,65,69),(58,62,65),(53,57,60),(60,64,67)],[0,None,2,1,None,2,3,None],1,0)}
def make(name,dur):
    bpm,ch,pat,beat,sh=T[name]; rng=np.random.default_rng(7); b=60/bpm; N=int(SR*dur); out=np.zeros((N+SR*4,2)); dry=np.zeros_like(out)
    def add(o,x,t,g,p=.5):
        s=int(t*SR)
        if s>=N: return
        if x.ndim==1: x=np.stack([x*(1-p)*1.4,x*p*1.4],1)
        e=min(len(o),s+len(x)); o[s:e]+=g*x[:e-s]
    bars=int(dur/(4*b))+1
    for i in range(bars):
        c=ch[i%4]; t0=i*4*b; add(out,pad([c[0]-12]+list(c),4*b+.6),t0,.16); add(out,pluck(c[0]-24+12*(c[0]<50),2*b,.25),t0,.30); add(out,pluck(c[0]-24+12*(c[0]<50),2*b,.25),t0+2*b,.22)
        for k,q in enumerate(pat):
            if q is None: continue
            m=(list(c)+[c[0]+12])[q]+12; add(out,pluck(m,1.3),t0+k*b/2,.17*(1+.15*(k%4==0))*(1+.06*rng.standard_normal()),.3+.4*(k%2))
        if beat and i>0:
            for k in range(4): add(dry,kick(),t0+k*b,.22 if k%2==0 else .12)
        if sh and i>0:
            for k in range(8): add(dry,shaker(rng),t0+k*b/2,.035 if k%2 else .018,.65)
    x=room(out,rng,.35)+dry; x=x[:N]; t=np.arange(N)/SR
    x*=(np.minimum(1,t/.25)*np.minimum(1,(dur-t)/1.8))[:,None]; x=np.tanh(x/np.abs(x).max()*1.15); x=x/np.abs(x).max()*.5
    return x
def save(x,p):
    w=wave.open(p,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
if __name__=='__main__':
    for n in T: save(make(n,60),f'{n}.wav')
