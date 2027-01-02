const {chromium}=require('playwright'),fs=require('fs');
const S=__dirname+'/../',b=(p,t)=>`data:${t||'font/woff2'};base64,`+fs.readFileSync(p).toString('base64');
const css=[['E','car/fonts/elsie-swash-caps.woff2'],['J','car/fonts/jost.woff2'],['G','ny/great-vibes.woff2'],['K','sk/kn.woff2']].map(([n,p])=>`@font-face{font-family:${n};src:url(${b(S+p)})}`).join('');
const logo=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg','image/jpeg');
let seed=7;const R=()=>(seed=seed*16807%2147483647)/2147483647;
const g=(t,x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${t}</g>`;
// mango leaf pointing up from origin, length L
const leaf=(L,w=L*.2,c='lf')=>{let v='';for(let i=1;i<8;i++){const y=-L*i/9,k=w*.75*Math.sin(Math.PI*i/9);v+=`<path d="M0 ${y}q${k*.6} ${-L*.03} ${k} ${-L*.09}M0 ${y}q${-k*.6} ${-L*.03} ${-k} ${-L*.09}"/>`}
 return `<path d="M0 0C${w} ${-L*.22} ${w*1.15} ${-L*.62} 0 ${-L}C${-w*1.15} ${-L*.62} ${-w} ${-L*.22} 0 0Z" fill="url(#${c})"/><g stroke="#b9dc7a" stroke-width="${L/230}" fill="none" opacity=".6">${v}</g><path d="M0 0Q${L*.015} ${-L*.5} 0 ${-L*.96}" stroke="#cfe88f" stroke-width="${L/90}" fill="none"/>`};
const marigold=(r,c1='#ff9d0a',c2='#e96a00')=>{let o='';[[1,18,c2],[.8,16,c1],[.6,13,'#ffb21a'],[.4,9,c1],[.2,6,'#ffc633']].forEach(([k,n,c],j)=>{for(let i=0;i<n;i++){const a=i/n*6.283+j*.3;o+=`<circle cx="${Math.cos(a)*r*k*.82}" cy="${Math.sin(a)*r*k*.82}" r="${r*(.2+k*.07)}" fill="${c}" stroke="#c95300" stroke-width="${r*.018}"/>`}});return o};
const mango=(c='ripe')=>`<path d="M4 -118C56 -122 88 -76 82 -8C76 66 38 112 -4 122C-22 127 -30 116 -42 104C-76 72 -88 14 -74 -42C-62 -94 -36 -115 4 -118Z" fill="url(#${c})"/><ellipse cx="-32" cy="-44" rx="17" ry="42" transform="rotate(24 -32 -44)" fill="#fff" opacity=".28" filter="url(#soft)"/><path d="M4 -117q-2 -18 9 -28" stroke="#6b4a1c" stroke-width="9" fill="none" stroke-linecap="round"/>`+Array.from({length:46},()=>`<circle cx="${(R()-.5)*160}" cy="${(R()-.45)*160}" r="${R()*1.6+.4}" fill="#a35a00" opacity=".35"/>`).join('');
const lamp=()=>`<ellipse cx="0" cy="168" rx="62" ry="16" fill="url(#brass)"/><path d="M-14 166C-6 110 -26 96 -10 70C-2 52 -8 30 -10 20H10C8 30 2 52 10 70C26 96 6 110 14 166Z" fill="url(#brass)"/><ellipse cx="0" cy="72" rx="24" ry="9" fill="url(#brass)"/><path d="M-58 0Q-48 34 0 34Q48 34 58 0Z" fill="url(#brass)"/><ellipse rx="58" ry="11" fill="#7a4a06"/><ellipse rx="58" ry="11" fill="none" stroke="#ffe08a" stroke-width="4"/><circle cy="-40" r="66" fill="url(#glow)"/><path d="M0 -84C20 -52 24 -32 12 -18C6 -8 -6 -8 -12 -18C-24 -32 -14 -54 0 -84Z" fill="url(#flame)"/><path d="M0 -50C9 -36 9 -24 0 -18C-9 -24 -9 -36 0 -50Z" fill="#fff6c8"/>`;
const mandala=(r,o)=>{let s='';[[r,36,.16],[r*.74,24,.22],[r*.5,18,.3]].forEach(([k,n,w])=>{for(let i=0;i<n;i++)s+=`<path d="M0 ${-k*.62}C${k*w} ${-k*.75} ${k*w*.6} ${-k*.95} 0 ${-k}C${-k*w*.6} ${-k*.95} ${-k*w} ${-k*.75} 0 ${-k*.62}Z" transform="rotate(${i*360/n})"/>`;s+=`<circle r="${k*.6}"/>`});return `<g fill="none" stroke="#d9941c" stroke-width="2.4" opacity="${o}">${s}</g>`};
const toran=()=>{let s='<path d="M-10 22Q135 74 270 26Q405 74 540 26Q675 74 810 26Q945 74 1090 22" fill="none" stroke="#3d6b1e" stroke-width="7"/>';
 for(let i=0;i<=36;i++){const x=i*30,t=(x%270)/270,y=24+Math.sin(Math.PI*t)*25;s+=g(leaf(i%4==0?150:i%2?108:128),x,y,180+(R()-.5)*14)}
 for(let i=0;i<=36;i++){const x=i*30,t=(x%270)/270,y=24+Math.sin(Math.PI*t)*25;s+=g(marigold(i%9==0?38:22,i%2?'#ffc21a':'#ff9d0a',i%2?'#f09a00':'#e96a00'),x,y)}
 for(let k=0;k<=4;k++){const x=k*270;for(let j=1;j<=(k%4?2:5);j++)s+=g(marigold(22-j,j%2?'#ffc21a':'#ff9d0a'),x,34+j*40)}return s};
const banana=()=>{let v='';for(let x=-430;x<=430;x+=26)v+=`<path d="M${x} 0q22 ${-34} 58 ${-70+Math.abs(x)*.09}M${x} 0q22 34 58 ${70-Math.abs(x)*.09}"/>`;return `<clipPath id="bl"><path d="M-490 6C-330 -92 250 -116 500 -14C300 100 -280 112 -490 6Z"/></clipPath><path d="M-490 6C-330 -92 250 -116 500 -14C300 100 -280 112 -490 6Z" fill="url(#ban)"/><g clip-path="url(#bl)" stroke="#a9d466" stroke-width="2.5" fill="none" opacity=".45">${v}</g><path d="M-505 10Q0 -8 520 -16" stroke="#c4e27c" stroke-width="10" fill="none"/>`};
const kalash=()=>{let leaves='';[-78,-56,-36,-17,0,17,36,56,78].forEach(a=>leaves+=g(leaf(230-Math.abs(a)*.5,52,Math.abs(a)%2?'lf2':'lf'),a*1.15,-172,a));
 let fib='';for(let i=0;i<130;i++){const x=(R()-.5)*170,y=-262+(R()-.5)*190;fib+=`<path d="M${x} ${y}q${x*.04} -14 ${-x*.09} -30"/>`}
 let dots='';for(let i=-8;i<=8;i++){const a=i/9;dots+=`<circle cx="${a*176}" cy="${28+22*(1-a*a)}" r="8" fill="#fff3c4"/>`}
 let lotus='';for(let i=0;i<8;i++)lotus+=`<path d="M0 0C20 -18 18 -46 0 -60C-18 -46 -20 -18 0 0Z" transform="rotate(${i*45})" fill="#c8141c" stroke="#ffe08a" stroke-width="4"/>`;
 return leaves+`<clipPath id="co"><path d="M0 -376C62 -354 92 -292 82 -236C72 -180 -72 -180 -82 -236C-92 -292 -62 -354 0 -376Z"/></clipPath><path d="M0 -376C62 -354 92 -292 82 -236C72 -180 -72 -180 -82 -236C-92 -292 -62 -354 0 -376Z" fill="url(#coco)"/><g clip-path="url(#co)" stroke="#d6a562" stroke-width="2.6" fill="none" opacity=".55">${fib}</g>
 <path d="M-96 -182H96L84 -112H-84Z" fill="url(#brass)"/><ellipse cy="-182" rx="118" ry="24" fill="url(#brass)" stroke="#fff0b0" stroke-width="4"/>
 <path d="M-84 -116C-230 -76 -232 90 -132 142C-70 172 70 172 132 142C232 90 230 -76 84 -116Z" fill="url(#brass)"/>
 <path d="M-158 -52Q0 -12 158 -52L172 -26Q0 18 -172 -26Z" fill="#b3101a" stroke="#ffe08a" stroke-width="4"/>${g(lotus,0,60)}<circle cy="60" r="17" fill="#ffc21a"/>
 <g fill="none" stroke="#fff3c4" stroke-width="5" opacity=".85"><path d="M-178 22Q0 78 178 22"/></g>${dots}
 <path d="M-92 -104Q-172 -62 -160 34" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" opacity=".4" filter="url(#soft)"/>
 <path d="M-96 154H96L126 190H-126Z" fill="url(#brass)"/><ellipse cy="190" rx="126" ry="17" fill="url(#brass)"/>`};
const bowl=()=>{let n='';for(let i=0;i<34;i++){const x=(R()-.5)*140,y=(R()-.5)*22;n+=R()<.5?g([0,72,144,216,288].map(a=>`<ellipse cy="-7" rx="3.4" ry="7" fill="#fff" transform="rotate(${a})"/>`).join('')+'<circle r="3" fill="#f2b705"/>',x,y):`<rect x="${x}" y="${y}" width="17" height="10" rx="3" transform="rotate(${R()*90} ${x} ${y})" fill="${R()<.5?'#9bbf2f':'#8a4b12'}"/>`}
 return `<path d="M-108 0Q-96 82 0 82Q96 82 108 0Z" fill="url(#brass)"/><ellipse rx="108" ry="28" fill="#c88a2a"/>${n}<ellipse rx="108" ry="28" fill="none" stroke="#ffe08a" stroke-width="7"/>`};
const grad=(id,s,x='x2="0" y2="1"')=>`<linearGradient id="${id}" x1="0" y1="0" ${x}>${s.map((c,i)=>`<stop offset="${i/(s.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rad=(id,s,a='cx=".36" cy=".32" r=".75"')=>`<radialGradient id="${id}" ${a}>${s.map(([o,c,p])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${p??1}"/>`).join('')}</radialGradient>`;
const photo=(f,h)=>{const d=fs.readFileSync(__dirname+'/'+f),w=h*d.readUInt32BE(16)/d.readUInt32BE(20);return `<image href="data:image/png;base64,${d.toString('base64')}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"/>`};
const page=(H)=>{seed=7;const y=H-520;const defs=grad('lf',['#6fae2c','#2f7a1f','#17521a'])+grad('lf2',['#86c034','#3c8a22','#1d5e1c'])+grad('ban',['#6fae2c','#2c7424','#175318'])+
 grad('brass',['#7a4503','#d9961c','#ffe89a','#e7a826','#a86406','#6a3a02'],'x2="1" y2="0"')+rad('coco',[[0,'#b9813f'],[.6,'#7a4a1c'],[1,'#3f2309']])+
 rad('ripe',[[0,'#fff17a'],[.45,'#ffc61a'],[.82,'#f59300'],[1,'#d65f00']])+rad('raw',[[0,'#d8ee72'],[.55,'#86b81f'],[1,'#3f7412']])+
 rad('glow',[[0,'#ffd24a',.85],[1,'#ffd24a',0]],'cx=".5" cy=".5" r=".5"')+grad('flame',['#ff3d00','#ff9100','#ffd000'])+rad('bg',[[0,'#fffdf2'],[.6,'#ffecb3'],[1,'#f7bd3a']],'cx=".5" cy=".42" r=".72"')+
 '<filter id="soft"><feGaussianBlur stdDeviation="6"/></filter><filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="11" flood-color="#5a2a00" flood-opacity=".38"/></filter>';
 let petals='';for(let i=0;i<70;i++){const x=R()*1080,py=H-70+R()*70;petals+=`<ellipse cx="${x}" cy="${py}" rx="13" ry="7" fill="${['#ff9d0a','#ffc21a','#e96a00','#c8141c'][i%4]}" transform="rotate(${R()*180} ${x} ${py})"/>`}
 const art=g(banana(),540,y+352,0,1.04)+g(kalash(),540,y+180,0,.74)+g(lamp(),118,y+118,0,1.12)+g(lamp(),962,y+118,0,1.12)+
  g(leaf(150),268,y+300,-62)+g(leaf(150),812,y+300,62)+g(photo('l3.png',290),300,y+250,-14)+g(photo('r3.png',296),778,y+246,14)+
  g(bowl(),540,y+326,0,1.08)+g(marigold(40),150,y+340)+g(marigold(30,'#ffc21a','#f09a00'),215,y+384)+g(marigold(40),930,y+340)+g(marigold(30,'#ffc21a','#f09a00'),865,y+386)+g(marigold(30),420,y+392)+g(marigold(30),662,y+392);
 const t=(top,st,x)=>`<div style="position:absolute;left:0;width:1080px;text-align:center;white-space:nowrap;line-height:1.1;top:${top}px;${st}">${x}</div>`;
 const o=H>1500?240:0;
 return `<style>${css}body{margin:0;width:1080px;height:${H}px;overflow:hidden}</style><svg width="1080" height="${H}" style="position:absolute;left:0;top:0"><defs>${defs}</defs><rect width="1080" height="${H}" fill="url(#bg)"/>${g(mandala(380,.38),0,H*.42)+g(mandala(380,.38),1080,H*.42)+g(mandala(330,.5),540,y+40)}${petals}<g filter="url(#sh)" transform="${H>1500?'translate(-75.6 -290) scale(1.14)':''}">${art}</g><g filter="url(#sh)">${toran()}</g></svg>`+
 t(200+o,'font:600 44px J;letter-spacing:16px;color:#7a1a0c','HAPPY')+
 t(230+o,'font:300px G;color:#a3100f;text-shadow:0 3px 0 #ffd66b,0 10px 24px #7a3a0055','Ugadi')+
 t(575+o,'font:62px K;color:#4a0d10','ಯುಗಾದಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು')+
 t(665+o,'font:italic 40px J;color:#7a3a08','A sweet new year to you and your family')+
 `<img src="${logo}" style="position:absolute;left:36px;top:${196+o}px;width:150px;height:150px;object-fit:cover;border-radius:50%;box-shadow:0 6px 20px #5a2a0055">`};
(async()=>{const br=await chromium.launch();for(const [n,H,k] of [['post',1350,2],['story',1920,1]]){const p=await br.newPage({viewport:{width:1080,height:H},deviceScaleFactor:k});await p.setContent(page(H));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:`/home/user/laddas-logo/UGADI/Laddas-Ugadi-greeting-${n}.jpg`,type:'jpeg',quality:94});await p.close()}await br.close()})();
