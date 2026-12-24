const {chromium}=require('playwright'),fs=require('fs');
const F=__dirname+'/../car/fonts/',O='/home/user/laddas-logo/PLAN/stories-new/';fs.mkdirSync(O,{recursive:true});
const b=(p,t='image/jpeg')=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');const im=k=>b(__dirname+'/img/'+k+'.jpg');
const at=(x,y,w,h,extra='')=>`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}`;
const T=(s,y,size,color,font='E',extra='')=>`<div style="position:absolute;left:0;width:1080px;top:${y}px;text-align:center;white-space:nowrap;font:${size}px/1.05 ${font};color:${color};${extra}">${s}</div>`;
const circle=(k,x,y,d)=>`<div style="${at(x,y,d,d,'border-radius:50%;border:16px solid #fff;overflow:hidden;box-shadow:0 34px 60px #5a1a0050')}"><img src="${im(k)}" style="width:100%;height:100%;object-fit:cover"></div>`;
const rays=(cx,cy,c)=>`<div style="position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at ${cx}px ${cy}px,${c} 0 7deg,transparent 7deg 15deg)"></div>`;
const S={
'2026-12-26':['#fff',`<div style="${at(0,0,1080,820,'background:#FFC629;border-radius:0 0 50% 50% / 0 0 16% 16%')}"></div>`
 +T('SACH BATAIYE',150,34,'#7A1012','J','letter-spacing:14px')+T('Aam ki',220,190,'#7A1012')+T('yaad aa rahi',430,128,'#fff','E','text-shadow:0 7px 0 #7A1012')+T('hai?',570,170,'#7A1012')
 +`<img src="${im('leaves')}" style="${at(30,850,1020,680,'object-fit:cover')}">`
 +T('Slider kheench ke batao ↓',1560,52,'#2E5A1E','J')],
'2026-12-28':['#4a0a10',`<img src="${im('plate')}" style="${at(0,640,1080,900,'object-fit:cover')}">`
 +`<div style="${at(0,600,1080,330,'background:linear-gradient(#4a0a10 25%,transparent)')}"></div><div style="${at(0,1360,1080,200,'background:linear-gradient(transparent,#4a0a10)')}"></div>`
 +T('Shhh…',150,110,'#FFC629')+T('KAL',290,330,'#fff','E','letter-spacing:6px')+T('kuch aa raha hai',625,92,'#FFC629','E','text-shadow:0 4px 24px #000a')
 +T('Kal, shaam 7 baje',1600,62,'#FFE7A8')],
'2026-12-30':['#FBF6EA',`<div style="${at(-200,1040,1500,1100,'background:#2E5A1E;border-radius:50% 50% 0 0')}"></div>`
 +T('NAYA POST LIVE',140,34,'#8a6a1f','J','letter-spacing:14px')+T('Dekha',205,230,'#7A1012')+T('aapne?',445,200,'#E8890B')
 +`<div style="${at(70,760,940,790,'background:#fff;padding:30px 30px 0;transform:rotate(-4deg);box-shadow:0 40px 70px #3a200055')}"><img src="${im('dark')}" style="width:880px;height:620px;object-fit:cover"><div style="font:64px/130px E;color:#2E5A1E;text-align:center">pehla aam, pehli nazar</div></div>`
 +`<div style="${at(420,718,260,70,'background:#FFC629cc;transform:rotate(3deg)')}"></div>`
 +T('Post yahan share kijiye ↓',1650,48,'#FFC629','J')]};
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1920}});
for(const [k,[bg,h]] of Object.entries(S)){await p.setContent(`<style>@font-face{font-family:E;src:url(${b(F+'elsie-swash-caps.woff2','font/woff2')})}@font-face{font-family:J;src:url(${b(F+'jost.woff2','font/woff2')})}body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:${bg}}</style>${h}`);
 await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(z=>z.decode())]));await p.screenshot({path:O+k+'-story.jpg',type:'jpeg',quality:93});}
await x.close()})();
