const {chromium}=require('playwright'),fs=require('fs');
const N=__dirname+'/',S=N+'../';
const b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const ff=(n,p)=>`@font-face{font-family:${n};src:url(${b(p,'font/woff2')})}`;
const css=ff('E',S+'car/fonts/elsie-swash-caps.woff2')+ff('J',S+'car/fonts/jost.woff2')+ff('G',S+'ny/great-vibes.woff2')+ff('K',N+'kn.woff2');
const j=p=>b(p,'image/jpeg');
const logo=j('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg');
const toranSrc=fs.readFileSync(N+'r.js','utf8').match(/ const toran=t=>\{[\s\S]*?\n  return `<g filter="url\(#sh\)">\$\{g\}<\/g>`\};/)[0];
const t_=(id,s,top,style)=>`<div class="c t" data-a="${id}" style="top:${top}px;${style}">${s}</div>`;
const shadowD='text-shadow:0 4px 22px #000c,0 2px 4px #0009';
const html=`<style>${css}body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:#000}div,img,svg{position:absolute}.s{left:0;top:0;width:1080px;height:1920px;overflow:hidden}.c{left:0;width:1080px;text-align:center;white-space:nowrap;line-height:1.15}</style>
<div class="s" id="s0" style="background:linear-gradient(#a98a7c 0,#c1a58d 25%,#ddc49c 59%,#e9cd9b 75%,#2a1a12 100%)">
 <img class="z" src="${j(N+'kite.jpg')}" style="left:-160px;top:990px;width:1400px;-webkit-mask-image:linear-gradient(#0000,#000 22%)">
 ${t_(.4,'A new sun. A new harvest.',300,'font:italic 52px J;color:#4a0d10')}${t_(.9,'Happy',395,'font:170px G;color:#9c0f18')}${t_(1.4,'Makar',570,'font:170px E;color:#4a0d10')}${t_(1.6,'Sankranti',750,'font:170px E;color:#4a0d10')}${t_(2.3,'ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು',975,'font:56px K;color:#9c0f18')}
</div>
<div class="s" id="s1" style="background:#140905">
 <img class="z" src="${j(N+'pot.jpg')}" style="left:-150px;top:600px;width:1860px;max-width:none;-webkit-mask-image:linear-gradient(#0000 6%,#000 30%)">
 <div style="left:0;top:1420px;width:1080px;height:500px;background:linear-gradient(#0000,#140905e6 55%)"></div>
 ${t_(.3,'Happy',250,'font:180px G;color:#FFD98A')}${t_(.7,'Pongal',440,'font:230px E;color:#FFF6DC')}${t_(1.4,'Pongalo Pongal!',725,'font:italic 56px J;color:#FFC629;'+shadowD)}
 ${t_(2.4,'May your home overflow',1600,'font:56px J;color:#FFF6DC;'+shadowD)}${t_(2.7,'with health and happiness.',1678,'font:56px J;color:#FFF6DC;'+shadowD)}
</div>
<div class="s" id="s2">
 <img id="vid" style="width:1080px;height:1920px;object-fit:cover">
 <div style="left:0;top:0;width:1080px;height:820px;background:linear-gradient(#140905e6,#14090599 55%,#0000)"></div>
 ${t_(.3,'From our festivals',260,'font:italic 60px J;color:#FFF6DC;'+shadowD)}${t_(1.1,'to your favourite',370,'font:105px E;color:#FFF6DC;'+shadowD)}${t_(1.6,'season.',495,'font:130px E;color:#FFC629;'+shadowD)}
</div>
<div class="s" id="s3" style="background:radial-gradient(circle at 50% 36%,#FFFDF4 0,#FFF6D8 35%,#FFE58A 70%,#FFCF3F)">
 <svg id="tor" width="1080" height="200"></svg>
 <div id="logo" style="left:240px;top:330px;width:600px;height:600px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 24px 60px #8a450055"><img src="${logo}" style="width:626px;left:-12.5px;top:-27px"></div>
 ${t_(.6,'Happy Makar Sankranti',1045,'font:86px E;color:#6E0F12')}${t_(.9,'&amp; Happy Pongal',1155,'font:86px E;color:#B5121B')}
 ${t_(1.4,'Wishing you a sweet and prosperous year.',1300,'font:italic 44px J;color:#6E0F12')}${t_(2,'Follow kijiye!',1450,'font:64px J;color:#B5121B')}${t_(2.3,'@ladda.alphonso.mangoes · Gulbarga',1650,'font:36px J;color:#6E0F12')}
</div>`;
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html);
await p.evaluate(src=>{eval(src.replace(' const toran=','window.toran='))},toranSrc);
await p.evaluate(()=>Promise.all([document.fonts.load('1em E'),document.fonts.load('1em J'),document.fonts.load('1em G'),document.fonts.load('1em K','ಸ'),...[...document.images].filter(i=>i.src).map(i=>i.decode())]));
fs.mkdirSync(N+'g',{recursive:true});
const only=process.argv.slice(2).map(Number);
const list=only.length?only.map(s=>Math.round(s*30)):[...Array(23*30).keys()];
for(const i of list){const t=i/30;
 const vi=Math.max(1,Math.min(150,Math.floor((t-12)*30)+1));
 const vsrc=t>=11.4&&t<17.2?j(N+`u/${String(vi).padStart(3,'0')}.jpg`):null;
 await p.evaluate(async([t,vsrc])=>{
  const cl=v=>Math.max(0,Math.min(1,v)),e=v=>1-Math.pow(1-cl(v),3),starts=[0,6,12,17,99];
  if(vsrc){const v=document.getElementById('vid');v.src=vsrc;await v.decode()}
  for(let k=0;k<4;k++){const el=document.getElementById('s'+k),lt=t-starts[k];
   const on=t>=starts[k]-.01&&t<starts[k+1]+.5;el.style.display=on?'block':'none';if(!on)continue;
   el.style.opacity=k?cl(lt/.5):1;
   el.querySelectorAll('.t').forEach(d=>{const q=e((lt-d.dataset.a)/.7);d.style.opacity=q;d.style.transform=`translateY(${(1-q)*36}px)`});
   el.querySelectorAll('.z').forEach(d=>{d.style.transform=`scale(${1+cl(lt/6.5)*.07})`;d.style.transformOrigin='50% 70%'});}
  document.getElementById('tor').innerHTML=`<defs><filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#7a3d00" flood-opacity=".3"/></filter></defs>`+window.toran(t);
  const s=e((t-17.1)/.9);document.getElementById('logo').style.transform=`scale(${.85+.15*s})`;
 },[t,vsrc]);
 await p.screenshot({path:N+`g/${only.length?'t':''}${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:93});}
await x.close()})();
