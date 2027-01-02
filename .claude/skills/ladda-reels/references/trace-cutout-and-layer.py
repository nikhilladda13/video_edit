import cv2,numpy as np
im=cv2.imread('crop4.jpg'); H,W=im.shape[:2]
P=lambda s:(np.array([tuple(map(int,p.split(','))) for p in s.split()])*2).astype(np.int32)
group=P("122,600 130,540 160,470 215,405 280,365 360,338 372,322 372,295 390,250 430,205 500,172 580,160 660,165 730,190 790,230 830,280 845,322 880,305 950,292 1030,298 1100,330 1150,385 1180,450 1185,520 1170,600 1130,670 1070,728 1095,745 1150,782 1205,797 1235,830 1242,890 1232,950 1240,975 1180,1000 1150,1005 1140,1046 1060,1048 960,1030 870,975 815,915 795,875 805,860 740,900 680,940 600,966 500,962 400,935 320,893 240,840 175,765 135,690")
spoon=P("260,150 272,132 292,138 314,166 336,200 342,240 364,290 397,375 434,452 422,460 384,388 350,302 322,258 300,236 282,200 262,180")
def mask(poly):
    m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[poly],255,cv2.LINE_AA); return cv2.GaussianBlur(m,(5,5),0)
def smooth(p,n=12):
    out=[];L=len(p)
    for i in range(L):
        a,b,c,d=[p[(i+k-1)%L].astype(float) for k in range(4)]
        for j in range(n):
            t=j/n; out.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(out).astype(np.int32)
group=smooth(group)
sm=mask(spoon)
cv2.imwrite('spoon.png',cv2.resize(np.dstack([im,sm]),(W//2,H//2),interpolation=cv2.INTER_AREA))
base=cv2.inpaint(im,cv2.dilate((sm>20).astype(np.uint8)*255,np.ones((11,11),np.uint8)),9,cv2.INPAINT_TELEA)
cv2.imwrite('group.png',cv2.resize(np.dstack([base,mask(group)]),(W//2,H//2),interpolation=cv2.INTER_AREA))
