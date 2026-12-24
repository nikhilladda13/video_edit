const {chromium}=require('playwright'),fs=require('fs');
const F=__dirname+'/../car/fonts/',b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const m=b(__dirname+'/m2.png','image/png');
const RED='#B5121B',MG='#FFB81C',GR='#2E5A1E';
const W=840,D=600,H=170;
const face=(w,h,tr,bg,inner)=>`<div style="position:absolute;left:${-w/2}px;top:${-h/2}px;width:${w}px;height:${h}px;transform:${tr};background:${bg};overflow:hidden;backface-visibility:hidden">${inner}</div>`;
const hole=(x,y)=>`<i style="position:absolute;left:${x}px;top:${y}px;width:46px;height:30px;border-radius:50%;background:#8a6a3a;box-shadow:inset 0 5px 8px #0008"></i>`;
const badge=(x,y,bg,t)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:112px;height:112px;border-radius:50%;background:${bg};color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font:600 21px/1.15 J">${t}</div>`;
const top=`<div style="position:absolute;left:190px;top:26px;width:460px;height:460px;border-radius:50%;background:${RED};box-shadow:0 0 0 10px #fff,0 0 0 16px ${MG};text-align:center;color:#fff">
 <div style="margin-top:34px;font:70px/1 E">Ladda’s</div><div style="font:600 19px J;letter-spacing:7px;color:${MG};margin-top:6px">PREMIUM HAPUS</div>
 <img src="${m}" style="width:310px;margin-top:14px;filter:drop-shadow(0 10px 10px #0006) saturate(1.1)"></div>
 <div style="position:absolute;left:0;width:${W}px;top:492px;text-align:center;font:600 54px/1 J;letter-spacing:3px;color:${RED}">ALPHONSO MANGOES</div>
 <div style="position:absolute;left:0;width:${W}px;top:552px;text-align:center;font:600 25px J;letter-spacing:9px;color:${GR}">RATNAGIRI · DEVGAD</div>
 ${hole(46,40)}${hole(748,40)}${hole(46,300)}${hole(748,300)}${badge(54,128,GR,'HOME<br>DELIVERY')}${badge(674,128,'#E8830C','7th<br>SEASON')}`;
const front=`<div style="text-align:center;color:#fff;font:600 46px/${H}px J;letter-spacing:8px">SEASON FEBRUARY SE</div>`;
const side=`<div style="text-align:center;color:${RED};font:80px/${H}px E">Ladda’s</div>`;
const h=`<style>@font-face{font-family:E;src:url(${b(F+'elsie-swash-caps.woff2','font/woff2')})}@font-face{font-family:J;src:url(${b(F+'jost.woff2','font/woff2')})}body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;background:${RED}}div,i{box-sizing:border-box}</style>
<div style="position:absolute;left:0;top:300px;width:1080px;height:1050px;background-image:radial-gradient(#ffffff2e 3px,transparent 3.5px);background-size:26px 26px;-webkit-mask-image:radial-gradient(ellipse 60% 48% at 50% 45%,#000,transparent)"></div>
<div style="position:absolute;top:0;left:0;width:1080px;height:1350px;background:radial-gradient(ellipse 80% 55% at 50% 72%,transparent 40%,#5d000840)"></div>
<div style="position:absolute;left:0;width:1080px;top:92px;text-align:center;color:#fff;font:190px/1.05 E">Ladda’s</div>
<div style="position:absolute;left:0;width:1080px;top:312px;text-align:center;color:${MG};font:600 44px J;letter-spacing:14px;text-indent:14px">ALPHONSO MANGOES</div>
<div style="position:absolute;left:470px;top:392px;width:140px;height:4px;background:#fff8"></div>
<div style="position:absolute;left:540px;top:880px;perspective:2600px">
 <div style="position:absolute;transform-style:preserve-3d;transform:rotateX(50deg) rotateZ(24deg)">
  <div style="position:absolute;left:${-W/2-20}px;top:${-D/2+20}px;width:${W+60}px;height:${D+40}px;background:#2a0003;opacity:.55;filter:blur(36px);transform:translateZ(${-H/2-4}px)"></div>
  ${face(W,D,`translateZ(${H/2}px)`,'#fffdf8',top)}
  ${face(W,H,`translateY(${D/2}px) rotateX(-90deg)`,'#E8A000',front)}
  ${face(D,H,`translateX(${W/2}px) rotateY(90deg) rotateZ(-90deg)`,'#e9e2d4',side)}
 </div></div>`;
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1350}});await p.setContent(h);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(z=>z.decode())]));
await p.screenshot({path:'/home/user/laddas-logo/PLAN/bold/post-box.jpg',type:'jpeg',quality:95});await x.close()})();
