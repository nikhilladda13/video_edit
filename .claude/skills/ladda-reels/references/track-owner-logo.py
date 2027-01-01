import cv2,glob,numpy as np
CX,CY,R=337,365,106
lg=cv2.imread('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg')
k=lg.shape[1]/605; lx,ly,lr=302*k,316*k,290*k
S=600; M=np.float32([[S/2/lr,0,S/2-lx*S/2/lr],[0,S/2/lr,S/2-ly*S/2/lr]])
logo=cv2.warpAffine(lg,M,(S,S),flags=cv2.INTER_LANCZOS4,borderValue=(255,255,255))
logo=np.clip(logo*1.0+(logo-cv2.GaussianBlur(logo,(0,0),2.0).astype(float))*.6,0,255).astype(np.float32)
yy,xx=np.indices((S,S)); rr=np.hypot(xx-S/2,yy-S/2)
alpha=np.clip(S/2-1.5-rr,0,1).astype(np.float32)
spine=1-.07*np.exp(-((xx-S/2)/5.0)**2)
grain=1+cv2.GaussianBlur(np.random.default_rng(3).standard_normal((S,S)).astype(np.float32),(0,0),1.3)*.035
logo*= (spine*grain*(1-.05*(xx-S/2)/(S/2)))[...,None]
files=sorted(glob.glob('f/*.png'))[:174]
sift=cv2.SIFT_create(contrastThreshold=.02)
ref=cv2.imread(files[0]); m=np.zeros(ref.shape[:2],np.uint8); cv2.circle(m,(CX,CY),R,255,-1)
kr,dr=sift.detectAndCompute(cv2.cvtColor(ref,cv2.COLOR_BGR2GRAY),m)
bf=cv2.BFMatcher(); As=[]; bad=[]
for i,f in enumerate(files):
    g=cv2.imread(f,0); kp,d=sift.detectAndCompute(g,None)
    good=[a for a,b in bf.knnMatch(dr,d,k=2) if a.distance<.75*b.distance]
    A=None
    if len(good)>=8:
        A,inl=cv2.estimateAffine2D(np.float32([kr[a.queryIdx].pt for a in good]),np.float32([kp[a.trainIdx].pt for a in good]),ransacReprojThreshold=2.0)
        if A is not None and inl.sum()<8: A=None
    if A is None: bad.append(i); A=As[-1]
    As.append(A)
As=np.array(As); sm=As.copy()
for s,e in ((0,93),(93,174)):
    for i in range(s,e): sm[i]=As[max(s,i-2):min(e,i+3)].mean(0)
print('frames without a match:',len(bad),bad[:10])
ring=lambda im:None
for i,f in enumerate(files):
    im=cv2.imread(f); H,W=im.shape[:2]; A=sm[i]
    D=np.float32([[R/(S/2),0,CX-R],[0,R/(S/2),CY-R]])
    T=(np.vstack([A,[0,0,1]])@np.vstack([D,[0,0,1]]))[:2]
    big=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); T2=T*2
    al=cv2.warpAffine(alpha,T2,(W*2,H*2),flags=cv2.INTER_AREA if False else cv2.INTER_LINEAR)
    px=big[al>.9].astype(np.float32); bright=px[(px.min(1)>120)]
    cream=np.percentile(bright,75,axis=0) if len(bright)>100 else np.array([190,222,238])
    wl=cv2.warpAffine(logo,T2,(W*2,H*2),flags=cv2.INTER_LINEAR,borderValue=(255,255,255))
    wl=cv2.GaussianBlur(wl,(0,0),.6)*(np.clip(cream/250,0,1)[None,None,:])
    a=al[...,None]; out=(big*(1-a)+wl*a).astype(np.uint8)
    cv2.imwrite(f,cv2.resize(out,(W,H),interpolation=cv2.INTER_AREA))
