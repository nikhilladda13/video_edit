const {chromium}=require('playwright'),fs=require('fs');
const F=__dirname+'/../car/fonts/',b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const css=`<style>@font-face{font-family:I;src:url(${b(F+'inter8.woff2','font/woff2')})}@font-face{font-family:E;src:url(${b(F+'elsie-swash-caps.woff2','font/woff2')})}@font-face{font-family:J;src:url(${b(F+'jost.woff2','font/woff2')})}body{margin:0;width:1080px;height:1920px;font-family:I;color:#fff;text-shadow:0 4px 18px #000a,0 2px 3px #0008}div{position:absolute;left:0;width:1080px;text-align:center;line-height:1.08;white-space:nowrap}</style>`;
const two=(a,z)=>`<div style="top:300px;font-size:76px">${a}</div><div style="top:386px;font-size:150px">${z}</div>`;
const L=(y,s,t)=>`<div style="top:${y}px;font-size:${s}px;left:80px;text-align:left">${t}</div>`;
const l1=L(290,92,'JUST'),l2=L(400,92,'THE FINEST'),l3=L(510,92,'MANGOES'),l4=L(628,58,'RATNAGIRI · DEVGAD');
const T={farm:two('FROM THE','FARM'),door:two('TO YOUR','DOOR'),no:`<div style="top:330px;font-size:70px">NO SHORTCUTS<br>NO COMPROMISES.</div>`,l1,l2,l3,l4};
const end=`<div style="top:0;height:1920px;background:#FFFBEE"></div><div style="top:690px;font:220px/1 E;color:#C4161C;text-shadow:none">Ladda’s</div><div style="top:940px;font:600 46px J;letter-spacing:14px;text-indent:14px;color:#2E5A1E;text-shadow:none">ALPHONSO MANGOES</div><div style="top:1070px;left:420px;width:240px;height:6px;background:#E8A91F"></div><div style="top:1130px;font:600 52px J;color:#7A1012;text-shadow:none">Season February se.<br>Follow kijiye!</div>`;
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1920}});
for(const [k,v] of Object.entries({...T,end})){await p.setContent(css+v);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:k+'.png',omitBackground:true});}
await x.close()})();
