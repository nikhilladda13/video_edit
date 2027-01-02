import numpy as np,wave
SR=48000;B=60/128;N=int(SR*15);r=np.random.default_rng(7);mix=np.zeros(N+SR)
def put(x,t,g=1.0):
    i=int(t*SR); mix[i:i+len(x)]+=x*g
def env(n,d): return np.exp(-np.arange(n)/SR/d)
def bass():
    n=int(SR*.42);t=np.arange(n)/SR;f=58+75*np.exp(-t/.035)
    return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/SR))*env(n,.14)
def hp(x): return np.diff(x,prepend=0)
def na():
    n=int(SR*.16);t=np.arange(n)/SR
    return (hp(r.standard_normal(n))*.5+np.sin(2*np.pi*410*t)*.6+np.sin(2*np.pi*655*t)*.35)*env(n,.035)
def clap():
    n=int(SR*.18);x=hp(r.standard_normal(n))*env(n,.05)
    for k in (0,.009,.018): x[int(k*SR):int(k*SR)+200]*=2.2
    return x
def shaker(): n=int(SR*.06); return hp(hp(r.standard_normal(n)))*env(n,.018)
def crash(): n=int(SR*1.1); return hp(r.standard_normal(n))*env(n,.33)
def lead(f,d):
    n=int(SR*d);t=np.arange(n)/SR;v=1+.006*np.sin(2*np.pi*6*t)*np.minimum(t*6,1);p=2*np.pi*np.cumsum(f*v)/SR
    x=sum(np.sin(k*p)/k**1.1 for k in range(1,9));return x*np.minimum(t/.02,1)*env(n,d*.8)
# chaal rhythm, eight steps over two beats
for bar in range(16):
    t0=bar*2*B
    for s,k in enumerate(['D','.','n','n','n','D','D','n']):
        t=t0+s*B/4+(B/24 if s%2 else 0)
        if k=='D': put(bass(),t,.9); put(na(),t,.22)
        elif k=='n': put(na(),t,.38)
    for s in range(8): put(shaker(),t0+s*B/4,.10 if s%2 else .05)
    put(clap(),t0+B,.30)
# melody hook in Kafi
sc={'S':293.66,'R':329.63,'g':349.23,'P':440.0,'D':493.88,'n':523.25,'Z':587.33}
phrase=['P','P','D','n','Z','n','D','P','g','g','R','g','P','R','S','S']
for i,ch in enumerate(phrase*2):
    if i>=4: put(lead(sc[ch],B*.95),i*B,.075)
for b in (0,4,12,20,26): put(crash(),b*B,.22)
for i in range(16): put(na(),(18+i/8)*B,.12+i*.025)   # roll into the blast
x=mix[:N];x/=np.abs(x).max();x=np.tanh(1.5*x)/np.tanh(1.5)
x[-int(SR*.6):]*=np.linspace(1,0,int(SR*.6))
w=wave.open('dhol.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*30000).astype(np.int16).tobytes())
