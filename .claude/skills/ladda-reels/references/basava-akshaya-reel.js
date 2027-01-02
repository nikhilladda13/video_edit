const {chromium}=require('playwright'),fs=require('fs');
const D=__dirname+'/',b=(p,t)=>`data:${t||'font/woff2'};base64,`+fs.readFileSync(p).toString('base64');
const F=(p,s)=>b(D+`fonts/${p}/package/files/${p}-${s}-400-normal.woff2`);
const css=[['KN','tiro-kannada','kannada'],['HD','rozha-one','devanagari'],['HT','tiro-devanagari-hindi','devanagari'],['HT','tiro-devanagari-hindi','latin'],['MR','marcellus','latin']].map(([n,p,s])=>`@font-face{font-family:${n};src:url(${F(p,s)});unicode-range:${s==='latin'?'U+0000-024F,U+2000-206F':s==='kannada'?'U+0C80-0CFF,U+200C-200D':'U+0900-097F,U+200C-200D,U+25CC'}}`).join('');
const logo=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg','image/jpeg'),bust=b(D+'basava.png','image/png'),mg=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/'+fs.readdirSync('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20').find(f=>f.startsWith('7173ac1c')),'image/jpeg');
const cl=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=cl(v);return v*v*(3-2*v)},back=v=>{v=cl(v);const c=1.6;return 1+(c+1)*(v-1)**3+c*(v-1)**2},rnd=i=>{const v=Math.sin(i*127.1+5)*43758.5453;return v-Math.floor(v)};
const txt=(y,size,font,fill,s,extra='',o=1,reveal=1)=>`<g opacity="${o}" ${reveal<1?`clip-path="url(#rv${Math.round(reveal*100)})"`:''}><text x="540" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" fill="${fill}" ${extra}>${s}</text></g>`;
const star=(x,y,r,o)=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="#fff3c0" opacity="${o}"/>`;
function halo(cx,cy,t){let o='';const line=(d,p,w=3)=>`<path d="${d}" pathLength="1" fill="none" stroke="url(#gold)" stroke-width="${w}" stroke-dasharray="1 1" stroke-dashoffset="${1-p}"/>`;
 const circ=r=>`M${cx} ${cy-r}A${r} ${r} 0 1 1 ${cx-.1} ${cy-r}`;
 o+=line(circ(330),ease((t-.1)/1.8),6)+line(circ(356),ease((t-.5)/1.8),2)+line(circ(474),ease((t-1.1)/1.8),2);
 let pet='';for(let i=0;i<32;i++){const a=i*Math.PI/16+t*.06,P=(r,d)=>`${cx+Math.cos(a+d)*r} ${cy+Math.sin(a+d)*r}`;pet+=line(`M${P(356,-.09)}Q${P(430,-.1)} ${P(466,0)}Q${P(430,.1)} ${P(356,.09)}`,ease((t-.6-i*.025)/1),2.5)}
 return o+pet}
function sceneA(t){let s=`<rect width="1080" height="1920" fill="url(#night)"/>`;
 for(let i=0;i<70;i++){const x=rnd(i)*1080,y=(rnd(i+90)*1920-t*(12+rnd(i+5)*30)+1920)%1920;s+=`<circle cx="${x}" cy="${y}" r="${1+rnd(i+33)*3}" fill="#ffd97a" opacity="${.2+.5*Math.abs(Math.sin(t*2+i))}"/>`}
 s+=`<circle cx="540" cy="1010" r="${330*ease(t/1.2)}" fill="url(#sun)"/>`+halo(540,1010,t);
 const k=ease((t-.5)/1.4);
 s+=`<clipPath id="med"><circle cx="540" cy="1010" r="322"/></clipPath><g opacity="${k}"><circle cx="540" cy="1010" r="322" fill="url(#maroon)"/><g clip-path="url(#med)"><image href="${bust}" x="255" y="${704+(1-k)*80}" width="570" height="640" preserveAspectRatio="xMidYMin meet"/></g><circle cx="540" cy="1010" r="322" fill="none" stroke="url(#gold)" stroke-width="12"/></g>`;
 s+=`<g transform="translate(0 ${(1-back((t-1.6)/1))*520})"><path d="M190 1470H890L935 1505H145Z" fill="url(#gold)"/><rect x="170" y="1505" width="740" height="215" rx="6" fill="#14123a" stroke="url(#gold)" stroke-width="5"/><path d="M130 1720H950L975 1760H105Z" fill="url(#gold)"/>`+
  txt(1605,76,'KN','url(#gold)','ಕಾಯಕವೇ ಕೈಲಾಸ','',ease((t-2.7)/.7))+txt(1682,40,'KN','#f3e3bd','— ಬಸವಣ್ಣ','',ease((t-3.2)/.7))+`</g>`;
 s+=txt(330+(1-back((t-.9)/.9))*-60,168,'KN','url(#gold)','ಬಸವ ಜಯಂತಿ','style="filter:drop-shadow(0 6px 14px #000a)"',ease((t-.9)/.6))+
  txt(440,58,'KN','#fff4d6','ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು','',ease((t-1.8)/.7));
 s+=`<g transform="translate(105 105) scale(${back((t-.2)/.7)})"><circle r="68" fill="#fff"/><image href="${logo}" x="-64" y="-64" width="128" height="128" clip-path="circle(64px)"/></g>`;
 return s}
function sceneB(t){let s=`<rect width="1080" height="1920" fill="url(#velvet)"/>`;
 let rays='';for(let i=0;i<22;i++){const a=i*Math.PI/11+t*.08;rays+=`<path d="M540 1120L${540+Math.cos(a)*1400} ${1120+Math.sin(a)*1400}L${540+Math.cos(a+.12)*1400} ${1120+Math.sin(a+.12)*1400}Z"/>`}
 const o=ease((t-1.1)/1.5),th=o*1.75;
 s+=`<g fill="#ffd877" opacity="${.07*o}">${rays}</g><ellipse cx="540" cy="1100" rx="${620*o}" ry="${520*o}" fill="url(#sun)"/>`;
 // lid
 const hy=1230,yE=hy+170*Math.cos(th)-520*Math.sin(th),wE=420-o*25,inside=th>.33;
 const lid=`M160 ${hy}L920 ${hy}L${540+wE} ${yE}L${540-wE} ${yE}Z`;
 if(inside){const m=(hy+yE)/2,sy=cl((hy-yE)/520);
  s+=`<path d="${lid}" fill="url(#satin)" stroke="url(#gold)" stroke-width="16" stroke-linejoin="round"/><path d="M196 ${hy-22*sy}L884 ${hy-22*sy}L${540+wE-36} ${yE+30*sy}L${540-wE+36} ${yE+30*sy}Z" fill="none" stroke="url(#gold)" stroke-width="3"/>`+
  `<g transform="translate(540 ${yE+135*sy}) scale(1 ${sy})"><circle r="98" fill="#fff" stroke="url(#gold)" stroke-width="7"/><image href="${logo}" x="-90" y="-90" width="180" height="180" clip-path="circle(90px)"/></g>`}
 // coins
 for(let i=0;i<46;i++){const d=t-2-rnd(i)*3;if(d<0)continue;const left=i%2,x=left?40+rnd(i+1)*230:810+rnd(i+1)*230,yy=640+d*d*420+d*120,floor=1620+rnd(i+2)*110,y=Math.min(yy,floor),spin=yy<floor?Math.abs(Math.cos(d*7+i)):.42;
  s+=`<g opacity="${cl(d*5)}" transform="translate(${x} ${y})"><ellipse rx="34" ry="${34*Math.max(.12,spin)}" fill="url(#gold)" stroke="#7a4a05" stroke-width="3"/><ellipse rx="23" ry="${23*Math.max(.12,spin)}" fill="none" stroke="#8a5a0a" stroke-width="3"/></g>`}
 s+=`<ellipse cx="540" cy="1672" rx="500" ry="44" fill="#000" opacity=".45"/>`;
 // inside of base
 s+=`<path d="M160 ${hy}H920L960 1400H120Z" fill="url(#satin)" stroke="url(#gold)" stroke-width="10" stroke-linejoin="round"/>`;
 if(inside){const r=ease((t-1.5)/1.3),w=740,h=493,x=170,y=905;
  s+=`<g opacity="${ease((t-1.35)/.5)}" transform="translate(0 ${(1-back(r))*90})"><clipPath id="win"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#win)"><image href="${mg}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" filter="url(#pop2)"/></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="none" stroke="url(#gold)" stroke-width="12"/></g>`}
 // front face
 s+=`<path d="M120 1400H960L940 1640Q540 1668 140 1640Z" fill="url(#box)" stroke="url(#gold)" stroke-width="10" stroke-linejoin="round"/><path d="M160 1440H920L908 1606Q540 1628 172 1606Z" fill="none" stroke="url(#gold)" stroke-width="3"/><rect x="495" y="1390" width="90" height="52" rx="10" fill="url(#gold)"/><circle cx="540" cy="1418" r="9" fill="#5a3505"/>`+
  txt(1545,58,'HT','url(#gold)','असली सोना · हापुस आम','',1);
 if(!inside)s+=`<path d="${lid}" fill="url(#box)" stroke="url(#gold)" stroke-width="10" stroke-linejoin="round"/><path d="M${540-wE} ${yE}H${540+wE}v${46*(1-o*3)}H${540-wE}Z" fill="url(#box)" stroke="url(#gold)" stroke-width="6"/><circle cx="540" cy="${(hy+yE)/2}" r="44" fill="none" stroke="url(#gold)" stroke-width="7"/>`;
 for(let i=0;i<30;i++){const x=120+rnd(i+50)*840,y=690+rnd(i+150)*760,v=Math.max(0,Math.sin(t*3.5+i*1.7));if(t>2.2)s+=star(x,y,8+rnd(i)*20,v*ease((t-2.2)/.5))}
 s+=txt(300+(1-back((t-.35)/.9))*-70,158,'HD','url(#gold)','अक्षय तृतीया','style="filter:drop-shadow(0 6px 14px #0009)"',ease((t-.35)/.5))+
  txt(420,62,'HT','#fff1d2','की हार्दिक शुभकामनाएँ','',ease((t-1)/.6))+
  txt(550,44,'HT','#ffd98a','✦  सुख, समृद्धि और मिठास आपके घर आए  ✦','',ease((t-3.2)/.7))+
  txt(1790,48,'HT','#fff1d2','इस अक्षय तृतीया, घर लाइए सुनहरे आम','',ease((t-3.9)/.7))+
  txt(1862,38,'HT','#ffd98a','गुलबर्गा में होम डिलीवरी · ऑर्डर के लिए DM करें','',ease((t-4.4)/.7));
 return s}
const grad=(id,c,x='x2="0" y2="1"')=>`<linearGradient id="${id}" ${x}>${c.map((v,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
const defsx=grad('maroon',['#7a1730','#2c0612']),defs=defsx+grad('gold',['#fff2b8','#f2c14e','#c98a1b','#ffe08a','#a86a0c'],'x1="0" y1="0" x2="1" y2="1"').replace('<linearGradient id="gold"','<linearGradient id="gold" gradientUnits="objectBoundingBox"')+
 grad('night',['#0c0b2b','#26215e','#0c0b2b'])+grad('box',['#8e1430','#5c0a1e','#3a0512'])+grad('satin',['#fff6df','#f0d9ac'])+
 `<radialGradient id="velvet" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#8a1430"/><stop offset="1" stop-color="#22020b"/></radialGradient><radialGradient id="sun"><stop offset="0" stop-color="#ffd56a" stop-opacity=".95"/><stop offset=".55" stop-color="#e9961f" stop-opacity=".45"/><stop offset="1" stop-color="#e9961f" stop-opacity="0"/></radialGradient>`+
 '<filter id="rim" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="-5" dy="-2" stdDeviation="4" flood-color="#ffcf5a" flood-opacity="1"/><feDropShadow dx="6" dy="0" stdDeviation="9" flood-color="#ffb12e" flood-opacity=".8"/></filter><filter id="pop" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#3a1500" flood-opacity=".55"/></filter>';
function page(t){const T=5.8;let body;
 if(t<T)body=sceneA(t);else{const p=ease((t-T)/.8),r=p*1500;body=p<1?sceneA(t)+`<clipPath id="iris"><circle cx="540" cy="1010" r="${r}"/></clipPath><g clip-path="url(#iris)">${sceneB(t-T)}</g><circle cx="540" cy="1010" r="${r}" fill="none" stroke="#ffd877" stroke-width="${26*(1-p)+4}"/>`:sceneB(t-T)}
 return `<svg width="1080" height="1920" style="display:block"><defs>${defs}</defs>${body}</svg>`}
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(`<style>${css}body{margin:0;overflow:hidden}</style><span style="font-family:KN">ಅ</span><span style="font-family:HD">अ</span><span style="font-family:HT">अ a</span><div></div>`);await p.evaluate(()=>document.fonts.ready);
 const shot=async(t,f)=>{await p.evaluate(h=>{document.body.innerHTML=h},page(t));await p.screenshot({path:f,type:'jpeg',quality:93})};
 const only=process.argv.slice(2);
 if(only.length){for(const t of only)await shot(+t,D+`t${t}.jpg`)}else{fs.mkdirSync(D+'f',{recursive:true});for(let i=0;i<390;i++)await shot(i/30,D+`f/${String(i).padStart(3,'0')}.jpg`)}
 await br.close()})();
