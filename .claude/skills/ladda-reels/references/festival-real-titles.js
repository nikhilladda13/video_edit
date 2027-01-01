const {chromium}=require('playwright'),fs=require('fs');
const S=__dirname+'/../',b=p=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64');
const css=[['E','car/fonts/elsie-swash-caps.woff2'],['J','car/fonts/jost.woff2'],['G','ny/great-vibes.woff2'],['K','sk/kn.woff2']].map(([n,p])=>`@font-face{font-family:${n};src:url(${b(S+p)})}`).join('');
const sh='text-shadow:0 4px 22px #000c,0 2px 5px #000a';
const d=(t,x)=>`<div style="position:absolute;white-space:nowrap;line-height:1.15;color:#FFF6DC;${sh};top:${t}px;${x}</div>`;
const pages={a:d(1400,'left:60px;font:130px G;color:#FFD98A">Happy')+d(1535,'left:60px;font:72px E">Makar Sankranti')+d(1635,'left:62px;font:38px K">ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು'),
 b:d(200,'left:0;width:1080px;text-align:center;font:170px G;color:#FFD98A">Happy')+d(370,'left:0;width:1080px;text-align:center;font:200px E">Pongal')};
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
for(const [n,h] of Object.entries(pages)){await p.setContent(`<style>${css}body{margin:0;background:transparent}</style>${h}`);await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));await p.screenshot({path:__dirname+`/${n}.png`,omitBackground:true})}
await br.close()})();
