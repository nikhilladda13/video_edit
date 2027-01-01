const {chromium}=require('playwright'),fs=require('fs');
const N=__dirname+'/',S=N+'../';
const b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const ff=(n,p)=>`@font-face{font-family:${n};src:url(${b(p,'font/woff2')})}`;
const css=ff('E',S+'car/fonts/elsie-swash-caps.woff2')+ff('J',S+'car/fonts/jost.woff2')+ff('G',S+'ny/great-vibes.woff2')+ff('K',N+'kn.woff2');
const A={logo:b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg','image/jpeg'),whole:b(N+'whole.png','image/png'),basket:b(N+'basket.png','image/png'),sil:b(N+'sil.png','image/png'),sky:b(N+'kite.jpg','image/jpeg'),fg:b(N+'fg.png','image/png'),pot:b(N+'pot.jpg','image/jpeg')};
const T=(a,z,s,top,style)=>`<div class="c t" data-a="${a}" data-z="${z}" style="top:${top}px;${style}">${s}</div>`;
const halo='text-shadow:0 0 24px #f3dcb8,0 0 8px #f3dcb8', dk='text-shadow:0 4px 22px #000d,0 2px 4px #000a';

const html=`<style>${css}body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:#000}div,img,svg{position:absolute}.s{left:0;top:0;width:1080px;height:1920px;overflow:hidden}.c{left:0;width:1080px;text-align:center;white-space:nowrap;line-height:1.15}.cam{left:0;top:0;width:1080px;height:1920px;transform-origin:50% 70%}</style>
<div class="s" id="s0" style="background:linear-gradient(#b9998a 0,#dcbc96 30%,#f0d09f 55%,#f2c987 75%,#c89256 100%)">
 <div id="sky" style="left:0;top:0;width:1080px;height:1920px"><svg width="1080" height="1920"><g fill="#8a2a14" opacity=".55"><path d="M150 760l26 28-26 34-26-34z"/><path d="M955 690l18 20-18 24-18-24z"/><path d="M900 1420l14 15-14 19-14-19z"/></g></svg></div>
 <div style="left:0;top:1500px;width:1080px;height:420px;background:linear-gradient(#0000,#b57a3f)"></div>
 <img src="${A.sil}" style="left:-60px;top:991px;width:1400px;max-width:none">
 <svg id="str" width="1080" height="1920" style="left:0;top:0"></svg>
 <svg id="kite" width="640" height="760" viewBox="0 0 640 760" style="left:0;top:0;overflow:visible">
  <defs>
   <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE45C"/><stop offset="1" stop-color="#FFB30F"/></linearGradient>
   <linearGradient id="pr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC21F"/><stop offset="1" stop-color="#F58200"/></linearGradient>
   <clipPath id="kc"><path d="M320 6Q480 140 636 292Q470 500 320 712Q170 500 4 292Q160 140 320 6Z"/></clipPath>
   <filter id="pg"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .22  0 0 0 0 0  0 0 0 .22 0"/></filter>
  </defs>
  <g clip-path="url(#kc)">
   <rect width="320" height="760" fill="url(#pl)"/><rect x="320" width="320" height="760" fill="url(#pr)"/>
   <path d="M4 292Q170 500 320 712L320 560Q200 430 130 292Z" fill="#C8141B"/><path d="M636 292Q470 500 320 712L320 560Q440 430 510 292Z" fill="#9E0D13"/>
   <rect width="640" height="760" filter="url(#pg)"/>
  </g>
  <path d="M320 6V712" stroke="#7a4a1c" stroke-width="7" fill="none"/>
  <path d="M4 292Q320 70 636 292" stroke="#7a4a1c" stroke-width="7" fill="none"/>
  <path d="M320 6Q480 140 636 292Q470 500 320 712Q170 500 4 292Q160 140 320 6Z" fill="none" stroke="#8a1a0c" stroke-width="5"/>
  <circle cx="320" cy="310" r="192" fill="#fff"/>
  <clipPath id="lc"><circle cx="320" cy="310" r="186"/></clipPath>
  <image href="${A.logo}" x="124.5" y="105" width="391" preserveAspectRatio="xMidYMin" clip-path="url(#lc)"/>
  <path d="M320 700L268 762Q320 744 372 762Z" fill="#C8141B"/>
 </svg>
 ${T(.6,99,'Happy',230,'font:170px G;color:#9c0f18')}${T(1,99,'Makar Sankranti',405,'font:112px E;color:#4a0d10')}${T(1.6,99,'ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು',560,'font:56px K;color:#9c0f18')}
</div>
<div class="s" id="s1" style="background:#140905">
 <div class="cam" id="cam2">
  <img src="${A.pot}" style="left:-330px;top:560px;width:1860px;max-width:none;-webkit-mask-image:linear-gradient(#0000 6%,#000 30%)">
  <div style="left:0;top:1500px;width:1080px;height:420px;background:linear-gradient(#0000,#140905cc 70%)"></div>
  <div id="shadow" style="left:330px;top:1725px;width:760px;height:110px;border-radius:50%;background:radial-gradient(closest-side,#000d,#0000)"></div>
  <img id="basket" src="${A.basket}" style="left:350px;top:1300px;width:720px;filter:brightness(.97) drop-shadow(0 16px 22px #000b)">
 </div>
 ${T(.3,9,'Happy',190,'font:170px G;color:#FFD98A')}${T(.6,9,'Pongal',360,'font:220px E;color:#FFF6DC')}${T(1.2,9,'Pongalo Pongal!',625,'font:italic 54px J;color:#FFC629;'+dk)}
</div>
<div class="s" id="s2" style="background:radial-gradient(circle at 50% 36%,#FFFDF4 0,#FFF6D8 35%,#FFE58A 70%,#FFCF3F)">
 <svg id="tor" width="1080" height="330" style="left:0;top:0"></svg>
 <div id="logo" style="left:250px;top:390px;width:580px;height:580px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 24px 60px #8a450055"><img src="${A.logo}" style="width:605px;left:-12px;top:-26px"></div>
 ${T(.6,9,'Happy Makar Sankranti',1065,'font:86px E;color:#6E0F12')}${T(.9,9,'&amp; Happy Pongal',1175,'font:86px E;color:#B5121B')}
 ${T(1.4,9,'Wishing you the sweetest year.',1320,'font:italic 50px J;color:#6E0F12')}${T(2,9,'Follow kijiye!',1465,'font:64px J;color:#B5121B')}${T(2.3,9,'@ladda.alphonso.mangoes · Gulbarga',1650,'font:36px J;color:#6E0F12')}
</div>`;
function setup(A){
 const cl=v=>Math.max(0,Math.min(1,v)),e=v=>1-Math.pow(1-cl(v),3),io=v=>{v=cl(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2},lp=(a,b,k)=>a+(b-a)*k;
  const tor=t=>{let g=`<defs><filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#7a3d00" flood-opacity=".3"/></filter></defs><path d="M0 30Q135 120 270 40Q405 120 540 40Q675 120 810 40Q945 120 1080 30" fill="none" stroke="#3c6b24" stroke-width="7"/>`;
  for(let i=0;i<=32;i++){const x=i*33.75,u=(x%270)/270,y=40+4*u*(1-u)*80;g+=`<g transform="translate(${x} ${y}) rotate(${Math.sin(t*2+i)*4})">`+(i%2?`<path d="M0 6C26 34 20 84 0 112C-20 84 -26 34 0 6Z" fill="${i%4==1?'#3f7d2a':'#2E5A1E'}"/><path d="M0 14V100" stroke="#8fbf63" stroke-width="2"/>`:`<circle r="27" fill="#F58A07"/><circle r="19" fill="#FFB51E"/><circle r="11" fill="#F58A07"/>`)+`</g>`}
  
  return `<g filter="url(#sh)">${g}</g>`};
 const kite=document.getElementById('kite'),str=document.getElementById('str');
 window.frame=t=>{
  [['s0',0,11],['s1',11,17.4],['s2',17.4,99]].forEach(([id,a,z],k)=>{const el=document.getElementById(id),on=t>=a-.01&&t<z+.5;el.style.display=on?'block':'none';if(!on)return;
   el.style.opacity=k?cl((t-a)/.45):1;const lt=t-a;
   el.querySelectorAll('.t').forEach(d=>{const q=e((lt-d.dataset.a)/.7);d.style.opacity=q;d.style.transform=`translateY(${(1-q)*36}px)`});});
  const up=io((t-.2)/3.8);
  const sw=Math.sin(t*1.35),w=lp(150,650,up),cx=lp(330,610,up)+sw*34*up,cy=lp(1420,1030,up)+Math.sin(t*2.1)*20*up;
  const k=w/640,rot=lp(28,7,up)+Math.sin(t*1.7)*6;
  kite.style.transformOrigin='0 0';
  kite.style.transform=`translate(${cx}px,${cy}px) rotate(${rot}deg) scale(${k*(1-.05*Math.abs(Math.sin(t*1.1)))},${k}) translate(-320px,-340px)`;
  kite.style.filter='drop-shadow(0 18px 24px #5a2a0055)';
  const r=rot*Math.PI/180,pt=(x,y)=>{const dx=(x-320)*k,dy=(y-340)*k;return[cx+dx*Math.cos(r)-dy*Math.sin(r),cy+dx*Math.sin(r)+dy*Math.cos(r)]};
  const hx=150,hy=1493,[bx,by]=pt(320,520);
  let g=`<path d="M${hx} ${hy}Q${(hx+bx)/2+70} ${(hy+by)/2+110} ${bx} ${by}" fill="none" stroke="#3a1c0a" stroke-width="3"/>`;
  let [px,py]=pt(320,740);let d=`M${px} ${py}`,bows='';
  for(let i=1;i<=11;i++){const nx=px+(Math.sin(t*5-i*.75)*22+16)*k*1.3,ny=py+52*k*1.15;d+=`L${nx} ${ny}`;if(i%2==0)bows+=`<path d="M0 0L-26 -13V13ZM0 0L26 -13V13Z" fill="${i%4?'#C8141B':'#F58200'}" transform="translate(${nx} ${ny}) rotate(${Math.sin(t*5-i)*30}) scale(${k})"/>`;px=nx;py=ny}
  str.innerHTML=g+`<path d="${d}" fill="none" stroke="#7a1410" stroke-width="3"/>`+bows;
  document.getElementById('sky').style.transform=`scale(${1+cl(t/11)*.05})`;
  const u=t-11,q=e((u-1.6)/1);const bk=document.getElementById('basket');
  bk.style.opacity=cl((u-1.6)/.4);bk.style.transform=`translateY(${(1-q)*160}px)`;document.getElementById('shadow').style.opacity=q;
  document.getElementById('cam2').style.transform=`scale(${1+cl(u/7)*.05})`;
  document.getElementById('tor').innerHTML=tor(t);
  document.getElementById('logo').style.transform=`scale(${.85+.15*e((t-17.5)/.9)})`;
 };
}
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html);await p.evaluate(([A,src])=>{eval('('+src+')')(A)},[A,setup.toString()]);
await p.evaluate(()=>Promise.all([document.fonts.load('1em E'),document.fonts.load('1em J'),document.fonts.load('1em G'),document.fonts.load('1em K','ಸ'),...[...document.images].map(i=>i.decode())]));
fs.mkdirSync(N+'i',{recursive:true});
const only=process.argv.slice(2).map(Number);
const list=only.length?only.map(s=>Math.round(s*30)):[...Array(23*30).keys()];
for(const i of list){await p.evaluate(t=>window.frame(t),i/30);await p.screenshot({path:N+`i/${only.length?'t':''}${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:93});}
await x.close()})();
