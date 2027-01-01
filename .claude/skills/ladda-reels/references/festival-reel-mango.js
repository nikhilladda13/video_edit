const {chromium}=require('playwright'),fs=require('fs');
const N=__dirname+'/',S=N+'../';
const b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const ff=(n,p)=>`@font-face{font-family:${n};src:url(${b(p,'font/woff2')})}`;
const css=ff('E',S+'car/fonts/elsie-swash-caps.woff2')+ff('J',S+'car/fonts/jost.woff2')+ff('G',S+'ny/great-vibes.woff2')+ff('K',N+'kn.woff2');
const A={logo:b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg','image/jpeg'),whole:b(N+'whole.png','image/png'),three:b(S+'bold/m2.png','image/png'),sky:b(N+'kite.jpg','image/jpeg'),fg:b(N+'fg.png','image/png'),pot:b(N+'pot.jpg','image/jpeg')};
const T=(a,z,s,top,style)=>`<div class="c t" data-a="${a}" data-z="${z}" style="top:${top}px;${style}">${s}</div>`;
const halo='text-shadow:0 0 24px #f3dcb8,0 0 8px #f3dcb8', dk='text-shadow:0 4px 22px #000d,0 2px 4px #000a';
const pos='left:-160px;top:990px;width:1400px';
const html=`<style>${css}body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:#000}div,img,svg{position:absolute}.s{left:0;top:0;width:1080px;height:1920px;overflow:hidden}.c{left:0;width:1080px;text-align:center;white-space:nowrap;line-height:1.15}.cam{left:0;top:0;width:1080px;height:1920px;transform-origin:50% 70%}</style>
<div class="s" id="s0" style="background:linear-gradient(#a98a7c 0,#c1a58d 25%,#ddc49c 59%,#e9cd9b 75%,#2a1a12 100%)">
 <div class="cam" id="cam">
  <img src="${A.sky}" style="${pos};-webkit-mask-image:linear-gradient(#0000,#000 22%)">
  <div id="glow" style="width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle,#fff2b8 0,#ffc24acc 22%,#ff9a1f55 42%,#ff8a0000 68%)"></div>
  <svg id="str" width="1080" height="1920" style="left:0;top:0"></svg>
  <img id="sun" src="${A.whole}">
  <img id="fg" src="${A.fg}" style="${pos}">
 </div>
 ${T(.5,2.9,'This Sankranti,',330,'font:italic 60px J;color:#4a0d10')}${T(1,2.9,'the sun looks',430,'font:110px E;color:#4a0d10')}${T(1.3,2.9,'a little sweeter.',570,'font:110px E;color:#9c0f18')}
 ${T(3.1,5.9,'Happy',290,'font:170px G;color:#9c0f18')}${T(3.4,5.9,'Makar Sankranti',465,'font:112px E;color:#4a0d10')}${T(3.9,5.9,'ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು',625,'font:56px K;color:#9c0f18')}
 ${T(6.6,10.9,'And the highest kite?',320,'font:italic 64px J;color:#4a0d10')}${T(8,10.9,'An Alphonso,',430,'font:130px E;color:#9c0f18')}${T(8.3,10.9,'of course.',590,'font:130px E;color:#4a0d10')}
</div>
<div class="s" id="s1" style="background:#140905">
 <div class="cam" id="cam2">
  <img src="${A.pot}" style="left:-150px;top:600px;width:1860px;max-width:none;-webkit-mask-image:linear-gradient(#0000 6%,#000 30%)">
  <div id="heap" style="left:0;top:0;width:1080px;height:1920px;clip-path:path('M0 0H1080V1000H830Q625 1100 420 1000H0Z')"></div>
  <div id="spill" style="left:0;top:0;width:1080px;height:1920px"></div>
 </div>
 <div style="left:0;top:1480px;width:1080px;height:440px;background:linear-gradient(#0000,#140905e6 60%)"></div>
 ${T(.3,9,'Happy',190,'font:170px G;color:#FFD98A')}${T(.6,9,'Pongal',360,'font:220px E;color:#FFF6DC')}${T(1.2,9,'Pongalo Pongal!',620,'font:italic 54px J;color:#FFC629;'+dk)}
 ${T(3,9,'This year, may your home',1600,'font:56px J;color:#FFF6DC;'+dk)}${T(3.3,9,'overflow with sweetness.',1678,'font:56px J;color:#FFC629;'+dk)}
</div>
<div class="s" id="s2" style="background:radial-gradient(circle at 50% 36%,#FFFDF4 0,#FFF6D8 35%,#FFE58A 70%,#FFCF3F)">
 <svg id="tor" width="1080" height="330" style="left:0;top:0"></svg>
 <div id="logo" style="left:250px;top:390px;width:580px;height:580px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 24px 60px #8a450055"><img src="${A.logo}" style="width:605px;left:-12px;top:-26px"></div>
 ${T(.6,9,'Happy Makar Sankranti',1065,'font:86px E;color:#6E0F12')}${T(.9,9,'&amp; Happy Pongal',1175,'font:86px E;color:#B5121B')}
 ${T(1.4,9,'Wishing you the sweetest year.',1320,'font:italic 50px J;color:#6E0F12')}${T(2,9,'Follow kijiye!',1465,'font:64px J;color:#B5121B')}${T(2.3,9,'@ladda.alphonso.mangoes · Gulbarga',1650,'font:36px J;color:#6E0F12')}
</div>`;
function setup(A){
 const cl=v=>Math.max(0,Math.min(1,v)),e=v=>1-Math.pow(1-cl(v),3),io=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2},lp=(a,b,k)=>a+(b-a)*k;
 const heap=document.getElementById('heap'),spill=document.getElementById('spill');
 const add=(par,src,w)=>{const i=new Image();i.src=src;i.style.width=w+'px';i.style.filter='drop-shadow(0 14px 16px #0009) brightness(.94)';par.appendChild(i);return i};
 // [x,y,width,rotation,delay,flip,hue]
 const H=[[505,945,190,-22,.9,1,0],[655,935,200,16,1.05,-1,6],[755,985,165,34,1.2,1,-4],[470,1010,165,-40,1.3,-1,5],[590,885,215,-6,1.45,-1,-3],[700,870,175,24,1.7,1,8],[530,845,170,-28,1.9,1,4],[630,800,200,6,2.1,1,0]];
 const hp=H.map(h=>add(heap,A.whole,h[2]));
 // mangoes that tumble out and land by the fire: [x,y,width,rotation,start]
 const Sp=[[250,1420,210,-70,2.4,1],[905,1395,200,75,2.8,-1],[170,1290,150,-110,3.3,-1]];
 const sp=Sp.map(h=>add(spill,A.whole,h[2]));
 const tor=t=>{let g=`<defs><filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#7a3d00" flood-opacity=".3"/></filter></defs><path d="M0 30Q135 120 270 40Q405 120 540 40Q675 120 810 40Q945 120 1080 30" fill="none" stroke="#3c6b24" stroke-width="7"/>`;
  for(let i=0;i<=32;i++){const x=i*33.75,u=(x%270)/270,y=40+4*u*(1-u)*80;g+=`<g transform="translate(${x} ${y}) rotate(${Math.sin(t*2+i)*4})">`+(i%2?`<path d="M0 6C26 34 20 84 0 112C-20 84 -26 34 0 6Z" fill="${i%4==1?'#3f7d2a':'#2E5A1E'}"/><path d="M0 14V100" stroke="#8fbf63" stroke-width="2"/>`:`<circle r="27" fill="#F58A07"/><circle r="19" fill="#FFB51E"/><circle r="11" fill="#F58A07"/>`)+`</g>`}
  [135,405,675,945].forEach((x,i)=>{g+=`<g transform="translate(${x} 105) rotate(${Math.sin(t*1.8+i*2)*7})"><path d="M0 0V52" stroke="#3c6b24" stroke-width="5"/><image href="${A.whole}" x="-58" y="40" width="130" height="136"/></g>`});
  return `<g filter="url(#sh)">${g}</g>`};
 const sun=document.getElementById('sun'),glow=document.getElementById('glow'),str=document.getElementById('str');
 const ratio=1352/1297;
 window.frame=t=>{
  const S=[['s0',0,11],['s1',11,17.4],['s2',17.4,99]];
  S.forEach(([id,a,z],k)=>{const el=document.getElementById(id),on=t>=a-.01&&t<z+.5;el.style.display=on?'block':'none';if(!on)return;
   el.style.opacity=k?cl((t-a)/.45):1;const lt=t-(k?a:0);
   el.querySelectorAll('.t').forEach(d=>{const q=e((lt-d.dataset.a)/.7),o=cl((d.dataset.z-lt)/.35);d.style.opacity=q*o;d.style.transform=`translateY(${(1-q)*36}px)`});});
  // scene 1: the mango rises as the sun, then flies as the kite
  const rise=io((t-.1)/3.2),fly=io((t-6)/2.4),zoom=io((t-10.3)/.75);
  let w=lp(430,500,rise),cx=lp(700,690,rise),cy=lp(2000,1440,rise);
  w=lp(w,350,fly);cx=lp(cx,720+Math.sin(t*1.6)*40*fly,fly);cy=lp(cy,1010+Math.sin(t*2.3)*26*fly,fly);
  w=lp(w,3600,zoom);cx=lp(cx,540,zoom);cy=lp(cy,960,zoom);
  const rot=fly*(8+Math.sin(t*2.1)*9)*(1-zoom);
  sun.style.cssText=`width:${w}px;left:${cx-w/2}px;top:${cy-w*ratio/2}px;transform:rotate(${rot}deg);filter:drop-shadow(0 0 ${lp(45,16,fly)}px #ffd26a)`;
  glow.style.left=cx-550+'px';glow.style.top=cy-550+'px';glow.style.opacity=(1-fly*.72)*cl(t/1.5)*(1+.06*Math.sin(t*3));
  document.getElementById('fg').style.zIndex=fly>.05?0:3;sun.style.zIndex=fly>.05?4:2;
  document.getElementById('cam').style.transform=`scale(${1+cl(t/11)*.06})`;
  let g='';const q=e((t-6.1)/1.1)*(1-zoom);
  if(q>0){const hx=252,hy=1436,tx=cx-w*.08,ty=cy+w*.3,mx=(hx+tx)/2+90,my=(hy+ty)/2+120;
   g+=`<path d="M${hx} ${hy}Q${mx} ${my} ${tx} ${ty}" fill="none" stroke="#2a1208" stroke-width="3.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-q}"/>`;
   // tail of mango leaves
   let px=cx+w*.02,py=cy+w*.44;for(let i=1;i<=9;i++){const nx=px+Math.sin(t*5-i*.8)*15+13,ny=py+44;g+=`<path d="M${px} ${py}L${nx} ${ny}" stroke="#4a2408" stroke-width="3" opacity="${q}"/><path d="M0 0C15 16 12 44 0 62C-12 44 -15 16 0 0Z" fill="${i%2?'#2E5A1E':'#4d8a2c'}" opacity="${q}" transform="translate(${nx} ${ny}) rotate(${(i%2?58:-58)+Math.sin(t*5-i)*18}) scale(${1-i*.045})"/>`;px=nx;py=ny}}
  str.innerHTML=g;str.style.zIndex=3;
  // scene 2: the pot overflows with mangoes
  const u=t-11;
  H.forEach(([x,y,wd,r,d,fx,hue],i)=>{const q=(u-d)/.8,k=cl(q),b=k<=0?0:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2),bob=k>=1?Math.sin(u*3+i)*5:0;
   hp[i].style.left=x-wd/2+'px';hp[i].style.top=lp(1130,y,b)-wd/2+bob+'px';hp[i].style.opacity=k>0?1:0;hp[i].style.transform=`rotate(${r}deg) scaleX(${fx})`;hp[i].style.filter=`drop-shadow(0 12px 14px #0009) hue-rotate(${hue}deg) brightness(.93)`;});
  Sp.forEach(([x,y,wd,r,d,fx],i)=>{const k=cl((u-d)/1),px=lp(625,x,k),py=lp(930,y,k*k)-Math.sin(k*3.1416)*200;
   sp[i].style.left=px-wd/2+'px';sp[i].style.top=py-wd/2+'px';sp[i].style.opacity=k>0?1:0;sp[i].style.transform=`rotate(${r*k}deg) scaleX(${fx})`;});
  document.getElementById('cam2').style.transform=`scale(${1+cl(u/7)*.06})`;
  document.getElementById('tor').innerHTML=tor(t);
  document.getElementById('logo').style.transform=`scale(${.85+.15*e((t-17.5)/.9)})`;
 };
}
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html);await p.evaluate(([A,src])=>{eval('('+src+')')(A)},[A,setup.toString()]);
await p.evaluate(()=>Promise.all([document.fonts.load('1em E'),document.fonts.load('1em J'),document.fonts.load('1em G'),document.fonts.load('1em K','ಸ'),...[...document.images].map(i=>i.decode())]));
fs.mkdirSync(N+'h',{recursive:true});
const only=process.argv.slice(2).map(Number);
const list=only.length?only.map(s=>Math.round(s*30)):[...Array(23*30).keys()];
for(const i of list){await p.evaluate(t=>window.frame(t),i/30);await p.screenshot({path:N+`h/${only.length?'t':''}${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:93});}
await x.close()})();
