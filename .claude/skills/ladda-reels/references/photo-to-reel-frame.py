import cv2,numpy as np,sys
def sharp(a): return np.clip(a+(a-cv2.GaussianBlur(a,(0,0),2.0).astype(float))*.45,0,255).astype(np.float32)
def place(crop,out,FE,sig,flat=False):
    h=int(round(crop.shape[0]*1080/crop.shape[1])); im=sharp(cv2.resize(crop,(1080,h),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)); SH=1920-h
    if flat:
        row=cv2.GaussianBlur(np.median(im[4:40],axis=0)[None],(0,0),90)[0]; top=np.repeat(row[None],SH+FE,0)
    else: top=cv2.GaussianBlur(cv2.resize(im[:90],(1080,SH+FE)),(0,0),sig)
    top=top+np.random.default_rng(1).standard_normal((SH+FE,1080,1))*1.5
    o=np.zeros((1920,1080,3),np.float32); o[SH:]=im; o[:SH]=top[:SH]; w=np.linspace(1,0,FE)[:,None,None]
    o[SH:SH+FE]=top[SH:]*w+o[SH:SH+FE]*(1-w); cv2.imwrite(out,np.clip(o,0,255).astype(np.uint8)); print(out,SH)
place(cv2.imread(sys.argv[1])[:,328:928],'rang.png',260,35)
place(cv2.imread(sys.argv[2]),'fam.png',120,0,True)
