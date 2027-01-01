import numpy as np,wave
SR=44100;D=23.0;beat=60/108;m=np.zeros(int(SR*D));rng=np.random.default_rng(9)
def put(s,t,g):
    i=int(t*SR);j=min(len(m),i+len(s))
    if 0<=i<j:m[i:j]+=s[:j-i]*g
f=lambda n:440*2**((n-69)/12)
def pluck(n,d=.6):
    t=np.arange(int(SR*d))/SR;w=2*np.pi*f(n)*t
    return (np.sin(w)+.5*np.sin(2*w)*np.exp(-t*9)+.25*np.sin(3*w)*np.exp(-t*14))*np.exp(-t*6.5)*np.minimum(1,t/.003)
def flute(n,d):
    t=np.arange(int(SR*d))/SR;w=2*np.pi*f(n)*t+.06*np.sin(2*np.pi*5.5*t)*f(n)/40
    return (np.sin(w)+.18*np.sin(2*w))*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.15)
def dha():
    t=np.arange(int(SR*.35))/SR;return np.sin(2*np.pi*np.cumsum(70+70*np.exp(-t*22))/SR)*np.exp(-t*10)
def tin():
    t=np.arange(int(SR*.14))/SR;return (np.sin(2*np.pi*330*t)+.6*np.sin(2*np.pi*497*t))*np.exp(-t*32)+.25*rng.standard_normal(len(t))*np.exp(-t*90)
def bell():
    t=np.arange(int(SR*.5))/SR;return (np.sin(2*np.pi*2093*t)+.5*np.sin(2*np.pi*3136*t))*np.exp(-t*9)
bar=4*beat
# D major pentatonic
phr=[[74,76,78,81,78,76,74,76],[78,81,83,81,78,76,78,81],[83,81,78,76,78,76,74,71],[74,76,78,76,74,71,74,74]]
for k in range(int(D/bar)+1):
    t0=k*bar
    for i,n in enumerate(phr[k%4]):put(pluck(n),t0+i*beat/2,.22)
    put(flute([69,71,74,69][k%4],bar*.95),t0,.07);put(flute([50,47,43,45][k%4],bar),t0,.1)
    if t0>=2.0 and t0<D-4:
        for off,s,g in [(0,dha,.5),(.75,tin,.16),(1,tin,.2),(1.5,dha,.3),(2,dha,.45),(2.75,tin,.16),(3,tin,.22),(3.5,tin,.14)]:put(s(),t0+off*beat,g)
for x in [0,6,12,17]:put(bell(),x+.05,.08)
m*=np.minimum(1,(D-np.arange(len(m))/SR)/1.6);m/=np.abs(m).max()/.9
w=wave.open('music.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes());w.close()
