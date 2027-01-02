const {chromium}=require('playwright'),fs=require('fs');
const D=__dirname+'/',S=D+'../',b=(p,m='image/jpeg')=>`data:${m};base64,`+fs.readFileSync(p).toString('base64');
const logo=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg');
const ph={F1:b(D+'F1.jpg'),F2:b(D+'F2.jpg'),F3:b(D+'F3.jpg'),boys:b(S+'holiv/boys.jpg')};
const font=(n,pkg,sub,w,r)=>{const d=S+'holiv/'+pkg+'/package/files/',f=fs.readdirSync(d).find(f=>f.includes(`-${sub}-${w}-normal.woff2`));return `@font-face{font-family:${n};src:url(${b(d+f,'font/woff2')});unicode-range:${r}}`};
const css=font('M','modak','devanagari',400,'U+0900-097F,U+200C-200D,U+25CC')+font('M','modak','latin',400,'U+0000-00FF')+font('B','baloo-2','devanagari',700,'U+0900-097F,U+200C-200D,U+25CC')+font('B','baloo-2','latin',700,'U+0000-00FF');
const B=60/128,cl=x=>Math.max(0,Math.min(1,x)),ez=x=>1-Math.pow(1-cl(x),3),bk=x=>{x=cl(x)-1;return 1+2.70158*x*x*x+1.70158*x*x};
const C=['#e6127a','#ffc400','#12a862','#0b8fd8','#7b2fbf','#ff6a13'];
const rn=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const fr=(d,t)=>{const n=fs.readdirSync(D+d).length;return b(D+d+'/'+String(Math.max(1,Math.min(n,Math.floor(t*30)+1))).padStart(3,'0')+'.jpg')};
const img=(h,x,y,w,ht,z=1,ox=x+w/2,oy=y+ht/2,par='xMidYMid')=>`<clipPath id="c${x}_${y}"><rect x="${x}" y="${y}" width="${w}" height="${ht}"/></clipPath><g clip-path="url(#c${x}_${y})"><image href="${h}" x="${x}" y="${y}" width="${w}" height="${ht}" preserveAspectRatio="${par} slice" transform="translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})"/></g>`;
// big sticker word that slams in
const W=(y,size,text,col,t,rot=0,f='M')=>t<0?'':`<g transform="translate(540 ${y}) rotate(${rot}) scale(${2.2-1.2*bk(t/.22)})" opacity="${cl(t/.08)}"><text y="12" text-anchor="middle" font-family="${f}" font-size="${size}" fill="#1a0526" stroke="#1a0526" stroke-width="30" stroke-linejoin="round" opacity=".45">${text}</text><text text-anchor="middle" font-family="${f}" font-size="${size}" fill="${col}" stroke="#fff" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${text}</text></g>`;
const LG=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="${r+7}" fill="#fff"/><clipPath id="lg${r}"><circle r="${r}"/></clipPath><image href="${logo}" x="${-r}" y="${-r*405/387}" width="${2*r}" height="${2*r*405/387}" clip-path="url(#lg${r})"/></g>`;
const powder=(c,t,op=1)=>t<0||t>3.1?'':`<image href="${fr('p'+c,t)}" x="0" y="0" width="1080" height="1920" opacity="${op}" style="mix-blend-mode:screen"/>`;
const punch=t=>1+.22*(1-ez(t/.22))+.03*t;
const dots=(t,n=60)=>{let o='';for(let i=0;i<n;i++){const y=((rn(i+5)*2100-t*(80+rn(i)*160))%2000+2000)%2000-40;o+=`<circle cx="${rn(i+9)*1080+Math.sin(t*2+i)*24}" cy="${y}" r="${3+rn(i+2)*7}" fill="${C[i%6]}" opacity=".85"/>`}return o};
const split=(top,bot,t,colr)=>img(top,0,0,1080,958,punch(t))+img(bot,0,962,1080,958,punch(Math.max(0,t-.06)))+`<rect y="952" width="1080" height="16" fill="${colr}"/>`;
function frame(T){const beat=T/B;let o='<rect width="1080" height="1920" fill="#0b0410"/>';const at=k=>T-k*B;
 if(beat<4){o+=powder('51820',at(0)+.35)+powder('51816',at(1)+.2,.9)+W(760,190,'बुरा ना मानो','#ffc400',at(.25),-4)+W(1120,330,'होली है!','#e6127a',at(2),-4)+LG(540,260,80,bk(at(.5)/.4))}
 else if(beat<10){o+=split(fr('kids',at(4)),fr('crowd',at(4)),at(beat<7?4:7),C[1])+W(1012,140,'रंग लगाओ!','#e6127a',at(5),-3)}
 else if(beat<14){o+=split(fr('hands',at(10)),fr('kids',at(10)+2.6),at(beat<12?10:12),C[0])+W(1012,140,'खुशियाँ बाँटो!','#0b8fd8',at(10.5),3)}
 else if(beat<20){o+=split(ph.F1,ph.F2,at(beat<17?14:17),C[2])+W(1012,130,'पूरे परिवार के साथ','#12a862',at(15),-3)+'<text x="1060" y="1896" text-anchor="end" font-family="B" font-size="30" fill="#fff" stroke="#000" stroke-width="5" paint-order="stroke">Photos: PL Tandon</text>'}
 else if(beat<26){const t=at(20);o+=img(ph.boys,0,0,1080,1920,1+.25*(1-ez(t/.25))+.018*t,0,1920,'xMinYMax')+W(360,240,'रंग भी,','#ff6a13',at(21),-5)+W(1580,300,'आम भी!','#e6127a',at(23),-4)+LG(955,150,66,bk(t/.4))+dots(t,34)}
 else{const t=at(26);o+='<rect width="1080" height="1920" fill="#fff7e8"/>';
  for(const [x,y,r,c] of [[0,90,430,C[0]],[1080,180,390,C[1]],[0,1840,420,C[3]],[1080,1800,430,C[2]]])o+=`<circle cx="${x}" cy="${y}" r="${r*ez(t/.5)}" fill="${c}" filter="url(#rough)"/>`;
  o+=LG(540,600,220,bk(t/.4))+W(1030,175,'होली मुबारक!','#e6127a',t-B,-3)
  +`<g opacity="${ez((t-2*B)/.25)}" font-family="B" text-anchor="middle"><text x="540" y="1190" font-size="60" fill="#2a0d04">Order your Alphonso mangoes</text><text x="540" y="1268" font-size="46" fill="#7a4a10">Home delivery in Gulbarga</text><rect x="280" y="1340" width="520" height="118" rx="59" fill="#e6127a"/><text x="540" y="1421" font-size="60" fill="#fff">DM us to order</text><text x="540" y="1560" font-size="42" fill="#4b1670">@ladda.alphonso.mangoes</text></g>`+dots(t)}
 // colour blast and flash on every scene change
 for(const [k,c] of [[4,'51817'],[10,'51816'],[14,'51820'],[20,'51817'],[26,'51816']]){o+=powder(c,at(k)+.3,1-cl((at(k)-.2)/.35));const d=at(k);if(d>=0&&d<.16)o+=`<rect width="1080" height="1920" fill="#fff" opacity="${(1-d/.16)*.8}"/>`}
 let sx=0,sy=0;for(const k of [2,4,20,26]){const d=at(k);if(d>=0&&d<.3){sx=Math.sin(d*90)*26*(1-d/.3);sy=Math.cos(d*70)*18*(1-d/.3)}}
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" style="background:#0b0410"><defs><filter id="rough" x="-40%" y="-40%" width="180%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="6"/><feDisplacementMap in="SourceGraphic" scale="110"/></filter></defs><g transform="translate(${sx} ${sy}) translate(540 960) scale(${sx||sy?1.06:1}) translate(-540 -960)">${o}</g></svg>`}
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<style>${css}body{margin:0;background:#000}</style><body><div style="font-family:M">होली a</div><div style="font-family:B">की a</div></body>`);await p.evaluate(async()=>{await document.fonts.ready});await p.waitForTimeout(400);
await p.evaluate(()=>{document.body.innerHTML='<div id="r"></div>'});
const shot=async(t,f)=>{await p.evaluate(async h=>{r.innerHTML=h;await Promise.all([...document.querySelectorAll('image')].map(i=>i.decode().catch(()=>0)))},frame(t));await p.screenshot({path:f,type:'jpeg',quality:92})};
const a=process.argv.slice(2);if(a.length){for(const t of a)await shot(+t,D+`v${t}.jpg`)}else{fs.mkdirSync(D+'f',{recursive:true});for(let i=0;i<450;i++)await shot(i/30,D+`f/${String(i).padStart(3,'0')}.jpg`)}
await br.close()})();
