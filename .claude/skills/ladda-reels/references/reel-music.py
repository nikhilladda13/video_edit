import numpy as np,wave
SR=44100;D=16.7;beat=0.6;m=np.zeros(int(SR*D));rng=np.random.default_rng(5)
def put(s,t,g):
    i=int(t*SR);j=min(len(m),i+len(s))
    if j>i:m[i:j]+=s[:j-i]*g
f=lambda n:440*2**((n-69)/12)
def pluck(n,d=.7):
    t=np.arange(int(SR*d))/SR;w=2*np.pi*f(n)*t
    return (np.sin(w)+.35*np.sin(4*w)*np.exp(-t*18)+.15*np.sin(2*w))*np.exp(-t*6)*np.minimum(1,t/.004)
def pad(n,d):
    t=np.arange(int(SR*d))/SR;w=2*np.pi*f(n)*t
    return (np.sin(w)+np.sin(w*1.004))*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)
def kick():
    t=np.arange(int(SR*.3))/SR;return np.sin(2*np.pi*np.cumsum(50+80*np.exp(-t*30))/SR)*np.exp(-t*11)
def shk():
    t=np.arange(int(SR*.08))/SR;n=rng.standard_normal(len(t));n=np.diff(n,prepend=0);return n*np.exp(-t*55)
chords=[(50,[66,69,74]),(45,[64,69,73]),(47,[66,71,74]),(43,[67,71,74])]
bar=4*beat
for k in range(8):
    t0=k*bar;root,ch=chords[k%4]
    for n in ch:put(pad(n-12,bar),t0,.05)
    put(pad(root,bar),t0,.09)
    for i,j in enumerate([0,1,2,1,0,2,1,2]):put(pluck(ch[j]+(12 if i in(2,5) else 0)),t0+i*beat/2,.2)
    for b in range(4):
        t=t0+b*beat
        if t>=2.4 and t<14.5:
            if b%2==0:put(kick(),t,.45)
            put(shk(),t+beat/2,.07)
for n in [74,78,81,86]:put(pluck(n,2.0),14.5,.2)
fade=np.minimum(1,(D-np.arange(len(m))/SR)/1.2);m*=fade;m/=np.abs(m).max()/.9
w=wave.open('music.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes());w.close()
