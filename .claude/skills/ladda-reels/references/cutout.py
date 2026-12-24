import cv2,numpy as np
from rembg import remove,new_session
a=cv2.imread('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/fd929665-image.jpg')
big=cv2.resize(a,None,fx=3,fy=3,interpolation=cv2.INTER_LANCZOS4); big=cv2.bilateralFilter(big,7,18,7); big=cv2.addWeighted(big,1.45,cv2.GaussianBlur(big,(0,0),2.2),-.45,0)
m=remove(big,session=new_session('isnet-general-use'),only_mask=True,post_process_mask=True)
m=cv2.GaussianBlur(cv2.erode(m,np.ones((5,5),np.uint8)),(0,0),1.0)
x,y,w,h=cv2.boundingRect((m>15).astype(np.uint8))
cv2.imwrite('m2.png',np.dstack([big,m])[y:y+h,x:x+w]); print(big.shape,w,h)
