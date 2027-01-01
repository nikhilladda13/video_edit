import cv2,numpy as np,os
os.makedirs('s1',exist_ok=True)
SH,FE=420,150
rng=np.random.default_rng(5)
for i in range(1,94):
    im=cv2.resize(cv2.imread(f'f/{i:03d}.png'),(1098,1920),interpolation=cv2.INTER_LANCZOS4)[:,9:1089].astype(np.float32)
    row=cv2.GaussianBlur(np.median(im[2:14],axis=0)[None],(0,0),70)[0]
    t=np.linspace(0,1,SH+FE)[:,None,None]
    sky=row[None]*(.90+.10*np.minimum(t*(SH+FE)/SH,1))+rng.standard_normal((SH+FE,1080,1))*1.6
    out=np.zeros((1920,1080,3),np.float32); out[SH:]=im[:1920-SH]
    out[:SH]=sky[:SH]
    w=np.linspace(1,0,FE)[:,None,None]
    out[SH:SH+FE]=sky[SH:]*w+out[SH:SH+FE]*(1-w)
    cv2.imwrite(f's1/{i:03d}.png',np.clip(out,0,255).astype(np.uint8))
