import cv2,numpy as np
a=cv2.imread('/home/user/laddas-logo/FINAL-CROWN/emb0.png',-1); H,W=a.shape[:2]
rgb=a[...,:3].astype(np.float32); al=a[...,3]
def poly(p):
    m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.array(p,np.int32)],255); return m
cube=poly([(0,960),(90,790),(270,650),(415,585),(470,615),(590,660),(640,635),(770,712),(745,770),(800,800),(845,790),(915,945),(880,995),(935,995),(955,1130),(985,1215),(960,1300),(900,1360),(700,1410),(0,1410)])
body=poly([(1135,150),(1000,128),(880,145),(760,220),(660,330),(595,460),(568,570),(570,660),(590,790),(640,940),(720,1095),(830,1240),(940,1325),(1060,1352),(1200,1322),(1340,1235),(1450,1090),(1530,920),(1570,750),(1580,620),(1900,800),(1900,0),(1240,0),(1190,0)])
vis=((al>128)&(body>0)&(cv2.dilate(cube,np.ones((9,9)))==0)).astype(np.uint8)
occ=((body>0)&(cv2.dilate(cube,np.ones((9,9)))>0)&(np.indices((H,W))[1]<1300)).astype(np.uint8)
# colour of hidden skin: quadratic fit on the visible skin beside it
y,x=np.nonzero(vis&(np.indices((H,W))[1]<1250)&(np.indices((H,W))[0]>400)); idx=np.random.default_rng(1).choice(len(x),20000,replace=False); y,x=y[idx],x[idx]
A=lambda x,y:np.stack([np.ones_like(x),x,y,x*x,y*y,x*y],-1)
xn,yn=x/1000.,y/1000.; oy,ox=np.nonzero(occ); rng=np.random.default_rng(2)
grain=cv2.GaussianBlur(rng.standard_normal((H,W)).astype(np.float32),(0,0),2.2)*14
for c in range(3):
    co=np.linalg.lstsq(A(xn,yn),rgb[y,x,c],rcond=None)[0]
    rgb[oy,ox,c]=np.clip(A(ox/1000.,oy/1000.)@co+grain[oy,ox],0,255)
# fill the hidden part with real skin texture and blend the join
hole=(cv2.dilate(cube,np.ones((41,41)))>0).astype(np.uint8)
base=rgb.copy(); ay,ax=np.nonzero((body==0)|(hole>0))
for c in range(3):
    co=np.linalg.lstsq(A(xn,yn),rgb[y,x,c],rcond=None)[0]
    base[ay,ax,c]=np.clip(A(ax/1000.,ay/1000.)@co,0,255)
base=base.astype(np.uint8)
src=np.roll(a[...,:3],(-60,-300),axis=(0,1)).copy(); ok=np.roll(cv2.erode(((al>200)&(body>0)).astype(np.uint8),np.ones((25,25))),(-60,-300),axis=(0,1)); src[ok==0]=base[ok==0]
cm=((hole>0)&(cv2.dilate(body,np.ones((15,15)))>0)).astype(np.uint8)*255
cm[:, 1120:]=0; cm[1370:]=0
bx0,by0,bw0,bh0=cv2.boundingRect(cm)
rgb=cv2.seamlessClone(src,base,cm,(bx0+bw0//2,by0+bh0//2),cv2.NORMAL_CLONE).astype(np.float32)
band=cv2.GaussianBlur(((cv2.dilate(cm,np.ones((61,61)))>0)&(cv2.erode(cm,np.ones((61,61)))==0)).astype(np.float32),(0,0),14)[...,None]
sm_=cv2.GaussianBlur(rgb,(0,0),17)+grain[...,None]*.7
rgb=rgb*(1-band)+sm_*band
m=np.where(occ>0,255,np.where(vis>0,al,0)).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((11,11)))
m=cv2.erode(m,np.ones((3,3))); sm=((cv2.GaussianBlur(m,(0,0),9)>127)*255).astype(np.uint8); m[:, :1300]=np.where(np.indices(m.shape)[0][:, :1300]>120, sm[:, :1300], m[:, :1300]); m=cv2.GaussianBlur(m,(0,0),1.5)
out=np.dstack([np.clip(rgb,0,255).astype(np.uint8),m]); bx,by,bw,bh=cv2.boundingRect((m>15).astype(np.uint8))
cv2.imwrite('whole.png',cv2.resize(out[by:by+bh,bx:bx+bw],None,fx=.6,fy=.6,interpolation=cv2.INTER_AREA)); print(bw,bh)
k=cv2.imread('kite.jpg'); g=cv2.cvtColor(k,cv2.COLOR_BGR2GRAY)
f=((g<105)*255).astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats(f)
f=np.isin(l,[i for i in range(1,n) if st[i,4]>250]).astype(np.uint8)*255
cv2.imwrite('fg.png',np.dstack([k,cv2.GaussianBlur(f,(0,0),.8)]))
bg=np.full(out.shape[:2]+(3,),(60,90,40),np.float32); al2=out[...,3:]/255.
cv2.imwrite('chk.jpg',cv2.resize((out[...,:3]*al2+bg*(1-al2)).astype(np.uint8),None,fx=.4,fy=.4))
