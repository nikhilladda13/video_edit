const {chromium}=require('playwright'),fs=require('fs');
const C=__dirname+'/img/',F=__dirname+'/../car/fonts/',O='/home/user/laddas-logo/CONTENT/post-istock-template/';
fs.mkdirSync(O,{recursive:true});
const b=(p,t='image/jpeg')=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const G='#D9A93A',CR='#FBF6EA',RD='#7A1012',GR='#2E5A1E',GD='#8a6a1f';
const t=(s,y,size,color,font='E',extra='')=>`<div style="position:absolute;left:0;width:1080px;top:${y}px;text-align:center;white-space:nowrap;font:${size}px/1.15 ${font};color:${color};${extra}">${s}</div>`;
// one template: kicker, two-line headline, arched photo frame, one subline, footer with page dots
const S=[
 ['a','THE KING OF MANGOES','Alphonso,','naam hi kaafi hai','Ratnagiri · Devgad','cover','0% 60%'],
 ['b','GHAR KI RASOI','Aamras-puri','wale din','Ghar ka swaad, Alphonso ke saath','cover','50% 55%'],
 ['c','THE UNBOXING','Dabba khula,','dil khush','Khushboo se ghar bhar jaaye','cover','50% 50%'],
 ['d','COMING SOON','Season','February se','Follow kijiye! Home delivery across Gulbarga','contain','50% 50%']];
const page=([k,kick,h1,h2,sub,fit,pos],i)=>
 `<div style="position:absolute;inset:30px;border:2px solid ${G};border-radius:28px"></div>`
 +t(kick,84,27,GD,'J','letter-spacing:11px')+t(h1,132,100,RD)+t(h2,248,80,GR)
 +`<div style="position:absolute;left:100px;top:390px;width:880px;height:690px;box-sizing:border-box;border:12px solid #fff;border-radius:200px 200px 28px 28px;background:#fff;overflow:hidden;box-shadow:0 28px 55px #5a3a0030">
   <img src="${b(C+k+'.jpg')}" style="width:100%;height:100%;object-fit:${fit};object-position:${pos}"></div>`
 +t(sub,1118,36,GR,'J')+`<div style="position:absolute;left:465px;top:1185px;width:150px;height:2px;background:${G}"></div>`
 +t('LADDA’S · ALPHONSO MANGOES',1208,24,GD,'J','letter-spacing:8px')
 +`<div style="position:absolute;left:0;width:1080px;top:1265px;display:flex;justify-content:center;gap:14px">${S.map((_,n)=>`<i style="width:${n==i?44:14}px;height:14px;border-radius:7px;background:${n==i?RD:'#d9c9a3'}"></i>`).join('')}</div>`;
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<S.length;i++){await p.setContent(`<style>@font-face{font-family:E;src:url(${b(F+'elsie-swash-caps.woff2','font/woff2')})}@font-face{font-family:J;src:url(${b(F+'jost.woff2','font/woff2')})}body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;background:${CR}}</style>${page(S[i],i)}`);
 await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(z=>z.decode())]));await p.screenshot({path:O+`slide-${i+1}.jpg`,type:'jpeg',quality:94});}
await x.close()})();
