const {chromium}=require('playwright'),fs=require('fs');
const F=__dirname+'/../car/fonts/',b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const T=(s,y,size,font,extra='')=>`<div style="position:absolute;left:0;width:1080px;top:${y}px;text-align:center;white-space:nowrap;font:${size}px/1.2 ${font};${extra}">${s}</div>`;
const gold='background:linear-gradient(178deg,#fff3c4 8%,#f2c14e 45%,#c98a1c 68%,#f6d27a 92%);-webkit-background-clip:text;color:transparent;';
const sh=(x,y,w,h,o)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:50%;background:#140002;opacity:${o};filter:blur(${h/3}px)"></div>`;
const m=b(__dirname+'/m2.png','image/png');
const h=`<style>@font-face{font-family:E;src:url(${b(F+'elsie-swash-caps.woff2','font/woff2')})}@font-face{font-family:J;src:url(${b(F+'jost.woff2','font/woff2')})}body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;
background:radial-gradient(ellipse 62% 40% at 50% 62%,#8e1a1f 0,#5d0b12 55%,#36040a 100%)}</style>
<div style="position:absolute;inset:38px;border:1.5px solid #d9a93a99"></div><div style="position:absolute;inset:50px;border:1px solid #d9a93a44"></div>
${T('THE KING OF MANGOES',104,27,'J','color:#e6bd62;letter-spacing:13px;text-indent:13px')}
${T('Raja',150,330,'E',gold+'padding:0 0 10px')}
${T('aa raha hai',520,66,'E','color:#FBF1DC;letter-spacing:3px')}
${sh(210,1065,400,56,.75)}${sh(470,1145,400,56,.8)}
<div style="position:absolute;left:180px;top:590px;width:720px;height:583px">
 <img src="${m}" style="position:absolute;width:100%;filter:saturate(1.1) contrast(1.06) drop-shadow(0 18px 22px #0007)">
 <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 35% 18%,#fff3 0,transparent 45%),linear-gradient(165deg,transparent 45%,#3a0a0088);mix-blend-mode:soft-light;-webkit-mask:url(${m}) 0 0/100% 100%"></div></div>
<div style="position:absolute;left:500px;top:1245px;width:80px;height:1.5px;background:#d9a93a"></div>
${T('LADDA’S ALPHONSO MANGOES',1254,23,'J','color:#e6bd62;letter-spacing:7px;text-indent:7px')}
${T('SEASON FEBRUARY SE',1208,23,'J','color:#FBF1DC;letter-spacing:7px;text-indent:7px')}`;
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1350}});await p.setContent(h);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(z=>z.decode())]));
await p.screenshot({path:'/home/user/laddas-logo/PLAN/bold/post-1-raja-v2.jpg',type:'jpeg',quality:95});await x.close()})();
