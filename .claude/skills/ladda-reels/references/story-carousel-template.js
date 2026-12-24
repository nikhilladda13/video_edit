const {chromium}=require('playwright'),fs=require('fs');
const F=__dirname+'/../car/fonts/',b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const m=b(__dirname+'/../bold/m2.png','image/png'),ph=k=>b(__dirname+'/'+k+'.jpg','image/jpeg');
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

const grain=`<svg width="0" height="0"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 5.6"/><feComposite in="SourceGraphic" operator="in"/></filter></svg>`;
const brand=`<div style="position:absolute;left:0;width:1080px;top:52px;text-align:center;color:#fff;text-shadow:0 3px 18px #0009"><div style="font:80px/1 E">Ladda’s</div><div style="font:600 20px J;letter-spacing:9px;text-indent:9px;margin-top:6px">ALPHONSO MANGOES</div></div>`;
const head=(a,c,sub,y)=>`<div style="position:absolute;left:0;width:1080px;top:${y}px;text-align:center;font:104px/1.06 S;color:#FFC629;letter-spacing:1px"><div style="filter:url(#g)">${a}<br>${c}</div></div><div style="position:absolute;left:0;width:1080px;top:${y+240}px;text-align:center;font:40px J;color:#fff">${sub}</div>`;
const full=(k,pos)=>`<img src="${ph(k)}" style="position:absolute;width:1080px;height:1350px;object-fit:cover;object-position:${pos}"><div style="position:absolute;inset:0;background:linear-gradient(#0009 0,#0000 20%,#0000 50%,#1c0c00d9 76%,#1c0c00f5)"></div>`;
const S=[
 `<div style="position:absolute;inset:0;background:#B5121B;"></div><svg width="1080" height="1350" style="position:absolute"><path d="M-20 560C120 700 260 640 250 570S150 560 190 660S520 700 1100 520" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 16" opacity=".75"/></svg><div style="position:absolute;inset:0;transform:scale(.9);transform-origin:540px 640px"><div style="position:absolute;left:540px;top:610px;perspective:2600px">
 <div style="position:absolute;transform-style:preserve-3d;transform:rotateX(50deg) rotateZ(24deg)">
  <div style="position:absolute;left:${-W/2-20}px;top:${-D/2+20}px;width:${W+60}px;height:${D+40}px;background:#2a0003;opacity:.55;filter:blur(36px);transform:translateZ(${-H/2-4}px)"></div>
  ${face(W,D,`translateZ(${H/2}px)`,'#fffdf8',top)}
  ${face(W,H,`translateY(${D/2}px) rotateX(-90deg)`,'#E8A000',front)}
  ${face(D,H,`translateX(${W/2}px) rotateY(90deg) rotateZ(-90deg)`,'#e9e2d4',side)}
 </div></div></div>`+brand+head('Dabbe se pehle,','ek safar.','Konkan se Gulbarga tak.',965),
 full('farm','50% 40%')+brand+head('Safar se pehle,','ek baagh.','Ratnagiri aur Devgad.',950),
 full('hand','50% 40%')+brand+head('Baagh ke baad,','parakhne wale haath.','Jinki mehnat har aam mein hai.',950),
 full('crate','50% 45%')+brand+head('Ladda’s','Alphonso.','Season February se. Follow kijiye!',950)+`<div style="position:absolute;left:0;width:1080px;top:1308px;text-align:center;font:17px J;color:#ffffffb0">Orchard photo (edited): Ana Rodríguez Carrington, CC BY 2.0, via Flickr</div>`];
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<4;i++){await p.setContent(`<style>@font-face{font-family:E;src:url(${b(F+'elsie-swash-caps.woff2','font/woff2')})}@font-face{font-family:J;src:url(${b(F+'jost.woff2','font/woff2')})}@font-face{font-family:S;src:url(${b(F+'st.woff2','font/woff2')})}body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative}div,i{box-sizing:border-box}</style>${grain}${S[i]}`);
 await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(z=>z.decode())]));await p.screenshot({path:`/home/user/laddas-logo/PLAN/story/slide-${i+1}.jpg`,type:'jpeg',quality:94});}
await x.close()})();
