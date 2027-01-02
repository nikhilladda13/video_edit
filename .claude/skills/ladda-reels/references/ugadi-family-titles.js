const {chromium}=require('playwright'),fs=require('fs');
const S=__dirname+'/../',b=(p,t)=>`data:${t||'font/woff2'};base64,`+fs.readFileSync(p).toString('base64');
const css=[['E','car/fonts/elsie-swash-caps.woff2'],['J','car/fonts/jost.woff2'],['G','ny/great-vibes.woff2'],['K','sk/kn.woff2'],['M','ug/mr.woff2']].map(([n,p])=>`@font-face{font-family:${n};src:url(${b(S+p)})}`).join('');
const sh='text-shadow:0 4px 22px #000d,0 2px 5px #000b';
const d=(t,x)=>`<div style="position:absolute;left:0;width:1080px;text-align:center;white-space:nowrap;line-height:1.15;top:${t}px;${x}</div>`;
const shade='<div style="position:absolute;left:0;top:0;width:1080px;height:800px;background:linear-gradient(#000c,#0008 55%,#0000)"></div>';
const logo=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg','image/jpeg');
const toran=fs.readFileSync(S+'sk/r.js','utf8').match(/ const toran=t=>\{[\s\S]*?\n  return `<g filter="url\(#sh\)">\$\{g\}<\/g>`\};/)[0];
const pages={
 a:shade.replace('#000c,#0008','#0009,#0006')+d(120,`font:170px G;color:#FFD98A;${sh}">Happy`)+d(300,`font:150px E;color:#FFF6DC;${sh}">Gudi Padwa`)+d(490,`font:54px M;color:#FFC629;${sh}">गुढी पाडव्याच्या हार्दिक शुभेच्छा`),
 r:shade+d(170,`font:170px G;color:#FFD98A;${sh}">Ugadi`)+d(380,`font:110px E;color:#FFF6DC;${sh}">begins with colour`)+d(540,`font:italic 52px J;color:#FFC629;${sh}">and little hands`),
 f:d(100,'font:170px G;color:#9c0f18">Happy')+d(285,'font:200px E;color:#4a0d10">Ugadi')+d(540,'font:56px K;color:#9c0f18">ಯುಗಾದಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು')+d(640,'font:italic 46px J;color:#4a0d10">to you and your family'),
 c:shade+d(230,`font:italic 60px J;color:#FFF6DC;${sh}">A new year begins`)+d(340,`font:108px E;color:#FFF6DC;${sh}">with the first`)+d(480,`font:130px E;color:#FFC629;${sh}">Alphonso.`),
 e:`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 36%,#FFFDF4 0,#FFF6D8 35%,#FFE58A 70%,#FFCF3F)"></div><svg width="1080" height="200" style="position:absolute;left:0;top:0" id="tor"></svg><div style="position:absolute;left:250px;top:300px;width:580px;height:580px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 24px 60px #8a450055"><img src="${logo}" style="position:absolute;width:605px;left:-12px;top:-26px"></div>`+d(970,'font:96px E;color:#6E0F12">Happy Ugadi')+d(1100,'font:96px E;color:#B5121B">&amp; Gudi Padwa')+d(1290,'font:56px J;color:#6E0F12">Order your Alphonso mangoes')+d(1375,'font:italic 46px J;color:#6E0F12">Home delivery in Gulbarga')+d(1500,'font:70px J;color:#B5121B">DM us to order')+d(1650,'font:36px J;color:#6E0F12">@ladda.alphonso.mangoes')};
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of Object.entries(pages)){await p.setContent(`<style>${css}body{margin:0;width:1080px;height:1920px;background:transparent}</style>${h}`);
 if(n==='e')await p.evaluate(src=>{eval(src.replace(' const toran=','window.toran='));document.getElementById('tor').innerHTML='<defs><filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#7a3d00" flood-opacity=".3"/></filter></defs>'+window.toran(1)},toran);
 await p.evaluate(()=>Promise.all([...[...document.fonts].map(f=>f.load()),...[...document.images].map(i=>i.decode())]));await p.screenshot({path:__dirname+`/${n}.png`,omitBackground:true})}
await br.close()})();
