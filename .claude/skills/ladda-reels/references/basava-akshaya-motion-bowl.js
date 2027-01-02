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
 const big=H>1500,base=big?H-140:H-112,k=big?1.38:.95;
 let mala='';for(let i=-6;i<=6;i++)mala+=g(marigold(17,i%2?'#ffc21a':'#ff9d0a',i%2?'#f09a00':'#e96a00'),i*17,-112+20*(1-(i/6)**2));
 const art=g(banana(),540,base-22,0,1.04)+g(lamp(),112,base-168*1.15,0,1.15)+g(lamp(),968,base-168*1.15,0,1.15)+
  g(kalash()+mala,540,base-190*k,0,k)+
  g(photo('b11.png',big?215:170),big?826:808,base-(big?62:48))+g(bowl(),big?250:272,base-(big?52:40),0,big?1.05:.88)+
  g(marigold(38),100,base+6)+g(marigold(30,'#ffc21a','#f09a00'),168,base+38)+g(marigold(38),980,base+6)+g(marigold(30,'#ffc21a','#f09a00'),912,base+38)+g(marigold(28),420,base+34)+g(marigold(28,'#ffc21a','#f09a00'),540,base+44)+g(marigold(28),660,base+34);
 const t=(top,st,x)=>`<div style="position:absolute;left:0;width:1080px;text-align:center;white-space:nowrap;line-height:1.1;top:${top}px;${st}">${x}</div>`;
 const o=H>1500?150:0;
 return `<style>${css}body{margin:0;width:1080px;height:${H}px;overflow:hidden}</style><svg width="1080" height="${H}" style="position:absolute;left:0;top:0"><defs>${defs}</defs><rect width="1080" height="${H}" fill="url(#bg)"/>${g(mandala(380,.38),0,H*.42)+g(mandala(380,.38),1080,H*.42)+g(mandala(H>1500?470:330,.5),540,H>1500?1420:1010)}${petals}<g filter="url(#sh)">${art}</g><g filter="url(#sh)">${toran()}</g></svg>`+
 t(200+o,'font:600 44px J;letter-spacing:16px;color:#7a1a0c','HAPPY')+
 t(230+o,'font:265px G;color:#a3100f;text-shadow:0 3px 0 #ffd66b,0 10px 24px #7a3a0055','Ugadi')+
 t(535+o,'font:62px K;color:#4a0d10','ಯುಗಾದಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು')+
 t(620+o,'font:italic 40px J;color:#7a3a08','A sweet new year to you and your family')+
 `<img src="${logo}" style="position:absolute;left:36px;top:${196+o}px;width:150px;height:150px;object-fit:cover;border-radius:50%;box-shadow:0 6px 20px #5a2a0055">`};

const ff=(n,p,sc,w,r)=>`@font-face{font-family:${n};src:url(${b(S+`ba/fonts/${p}/package/files/${p}-${sc}-${w}-normal.woff2`)});unicode-range:${r}}`;
const css2=css+ff('KB','noto-serif-kannada','kannada',700,'U+0C80-0CFF,U+200C-200D')+ff('HD','rozha-one','devanagari',400,'U+0900-097F,U+200C-200D,U+25CC');
const por=b(S+'ba/bhd.png','image/png');
const cl=v=>Math.max(0,Math.min(1,v)),ez=v=>{v=cl(v);return v*v*(3-2*v)},bk=v=>{v=cl(v);const c=1.5;return 1+(c+1)*(v-1)**3+c*(v-1)**2},rn=i=>{const v=Math.sin(i*91.7+3)*43758.5453;return v-Math.floor(v)};
const T=(y,size,font,fill,text,o=1,extra='')=>`<text x="540" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" fill="${fill}" opacity="${o}" ${extra}>${text}</text>`;
const halo='style="paint-order:stroke;stroke:#fff3c8;stroke-width:10px"';
const LG=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="${r+8}" fill="#fff" filter="url(#sh)"/><image href="${logo}" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" clip-path="circle(${r}px)"/></g>`;
const petalsFall=t=>{let o='';for(let i=0;i<34;i++){const y=(rn(i)*1900+t*(90+rn(i+50)*90))%1960-20,x=rn(i+9)*1080+Math.sin(t*1.4+i)*30;o+=`<ellipse cx="${x}" cy="${y}" rx="13" ry="7" fill="${['#ff9d0a','#ffc21a','#e96a00','#c8141c'][i%4]}" transform="rotate(${i*37+t*60} ${x} ${y})" opacity=".85"/>`}return o};
const coinAt=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.46}" fill="url(#brass)" stroke="#8a5a0a" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${r*.62}" ry="${r*.27}" fill="none" stroke="#fff0b0" stroke-width="2"/>`;
const back=(t)=>`<rect width="1080" height="1920" fill="url(#bg)"/>${g(mandala(640,1),540,900,t*3)}`;
const back2=(t)=>`<rect width="1080" height="1920" fill="url(#bg)"/><g transform="translate(540 900) rotate(${t*3})">${mandala(640,1)}</g>`;
const yt=ff('YT','yatra-one','devanagari',400,'U+0900-097F,U+200C-200D,U+25CC');
const diya=(x,y,t,i)=>`<g transform="translate(${x} ${y})"><circle r="${62+Math.sin(t*7+i)*5}" fill="url(#glow)"/><circle r="36" fill="url(#brass)" stroke="#ffe9a8" stroke-width="3"/><circle r="23" fill="#7a3a06"/><path d="M0 -38C14 -16 12 2 0 6C-12 2 -14 -16 0 -38Z" fill="url(#flame)" transform="scale(1 ${1+Math.sin(t*11+i*2)*.12})"/></g>`;
const statue=b(S+'ba/statue.jpg','image/jpeg'),aam=b(S+'ba/aam.jpg','image/jpeg');
const am=ff('AM','amita','devanagari',700,'U+0900-097F,U+200C-200D,U+25CC');
function s1(t){const z=1+ez(t/5.5)*.045;
 let o=`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f4f86"/><stop offset=".19" stop-color="#8fbbe4"/><stop offset="1" stop-color="#8fbbe4"/></linearGradient><linearGradient id="fi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".1" stop-color="#fff"/></linearGradient><mask id="top" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#fi)"/></mask><linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14070a" stop-opacity="0"/><stop offset=".55" stop-color="#14070a" stop-opacity=".82"/><stop offset="1" stop-color="#14070a" stop-opacity=".96"/></linearGradient><rect width="1080" height="1920" fill="url(#sky)"/>`;
 o+=`<g transform="translate(540 1100) scale(${z}) translate(-540 -1100)"><image href="${statue}" x="0" y="276" width="1080" height="1644" mask="url(#top)"/></g>`;
 o+=`<rect y="1230" width="1080" height="690" fill="url(#shade)"/>`;
 o+=T(325,132,'KB','#fff8e4','ಬಸವ ಜಯಂತಿ',ez(t/.5+.3),'style="filter:drop-shadow(0 5px 10px #0a1f3a)"')+T(405,52,'K','#fff8e4','ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು',ez((t-.5)/.6),'style="filter:drop-shadow(0 3px 8px #0a1f3a)"');
 o+=`<g opacity="${ez((t-1.6)/.8)}"><rect x="${540-150*ez((t-1.6)/1)}" y="1388" width="${300*ez((t-1.6)/1)}" height="3" fill="url(#brass)"/></g>`+T(1485,88,'KB','#ffd978','ಕಾಯಕವೇ ಕೈಲಾಸ',ez((t-1.8)/.8));
 return o+LG(540,160,58,bk(t/.7))}
const grp=b(S+'ba/group.png','image/png'),spn=b(S+'ba/spoon.png','image/png');
const ec=ff('EC','eczar','devanagari',800,'U+0900-097F,U+200C-200D,U+25CC')+ff('ECm','eczar','devanagari',600,'U+0900-097F,U+200C-200D,U+25CC');
const hang=(x,len,t,i)=>{const a=Math.sin(t*1.7+i)*3;return `<g transform="translate(${x} -6) rotate(${a})"><path d="M0 0V${len}" stroke="url(#brass)" stroke-width="3"/>${[...Array(Math.floor(len/34))].map((_,k)=>`<circle cy="${22+k*34}" r="6" fill="url(#brass)"/>`).join('')}<path d="M-26 ${len+34}Q-24 ${len} 0 ${len-4}Q24 ${len} 26 ${len+34}Z" fill="url(#brass)"/><circle cy="${len+46}" r="8" fill="url(#brass)"/></g>`};
function s2(t){let o=`<radialGradient id="parch" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#fffbef"/><stop offset=".65" stop-color="#f8e6bf"/><stop offset="1" stop-color="#e2b866"/></radialGradient><rect width="1080" height="1920" fill="url(#parch)"/>`;
 for(let i=0;i<260;i++){o+=`<circle cx="${rn(i+400)*1080}" cy="${rn(i+900)*1920}" r="${1+rn(i)*3}" fill="#c8922a" opacity="${(.15+.35*Math.abs(Math.sin(t*2+i)))*(rn(i+7))}"/>`}
 o+=`<g transform="translate(540 1030) rotate(${t*3})" opacity=".5">${mandala(620,1)}</g>`;
 o+=`<rect x="26" y="26" width="1028" height="1868" fill="none" stroke="url(#brass)" stroke-width="12"/><rect x="48" y="48" width="984" height="1824" fill="none" stroke="url(#brass)" stroke-width="3"/>`;
 o+=hang(110,150,t,0)+hang(190,70,t,1)+hang(970,150,t,2)+hang(890,70,t,3);
 // bowl, mangoes and leaves from the reference
 const inn=bk(t/1.1),W=1150,H=W*1050/1320,x=-40,y=640,k=W/1320,px=x+426*k,py=y+455*k;
 const stir=ez((t-1.2)/.5),a=Math.sin((t-1.2)*3.4)*9*stir,dx=Math.sin((t-1.2)*3.4)*26*stir,dy=(Math.cos((t-1.2)*3.4)-1)*8*stir;
 o+=`<g opacity="${ez(t/.4)}" transform="translate(${(1-inn)*-500} ${Math.sin(t*1.5)*4})"><ellipse cx="560" cy="1405" rx="470" ry="62" fill="#6a3a08" opacity=".35" filter="url(#soft)"/><image href="${grp}" x="${x}" y="${y}" width="${W}" height="${H}"/>`;
 // ripples round the spoon, then the spoon itself
 for(let i=0;i<3;i++){const p=((t*.9+i/3)%1);o+=`<ellipse cx="${px+dx}" cy="${py+8}" rx="${18+p*92}" ry="${7+p*36}" fill="none" stroke="#fff3b0" stroke-width="4" opacity="${(1-p)*.75*stir}"/>`}
 o+=`<g transform="translate(${dx} ${dy}) rotate(${a} ${px} ${py})"><image href="${spn}" x="${x}" y="${y}" width="${W}" height="${H}"/></g>`;
 // saffron strands dropping in
 for(let i=0;i<22;i++){const d=(t-1.4-i*.13)/.8;if(d<0)continue;const tx=x+(430+rn(i+11)*190)*k,ty=y+(500+rn(i+23)*130)*k,q=cl(d),X=tx+Math.sin(d*6+i)*30*(1-q),Y=ty-(1-q*q)*520;o+=`<path d="M${X-14} ${Y}q8 ${-10+rn(i)*20} 16 0t14 ${rn(i+2)*8-4}" transform="rotate(${rn(i)*180+(1-q)*200} ${X} ${Y})" fill="none" stroke="#c9300a" stroke-width="4" stroke-linecap="round"/>`}
 o+=`</g>`;
 for(let i=0;i<70;i++){const d=cl((t-.6-i*.02)/.5);if(!d)continue;const side=i%2?1:-1,row=Math.floor(rn(i+8)*3),cx=540+side*(150+rn(i+3)*(300-row*60)),cy=1500-row*16+rn(i+5)*16;o+=coinAt(cx,cy-(1-d*d)*90,30*d)}
 for(let i=0;i<12;i++){const sx=90+rn(i+31)*900,sy=620+rn(i+61)*800,v=Math.max(0,Math.sin(t*3+i*1.9));o+=`<path d="M${sx} ${sy-18}Q${sx} ${sy} ${sx+18} ${sy}Q${sx} ${sy} ${sx} ${sy+18}Q${sx} ${sy} ${sx-18} ${sy}Q${sx} ${sy} ${sx} ${sy-18}Z" fill="#fff" opacity="${v*ez((t-1)/.5)}"/>`}
 o+=LG(540,165,60)+T(395,142,'EC','#a3100f','अक्षय तृतीया',ez(t/.5+.2),'style="paint-order:stroke;stroke:#fff3c8;stroke-width:9px"')+T(495,56,'ECm','#7a3a08','की हार्दिक शुभकामनाएँ',ez((t-.5)/.6));
 o+=T(1610,66,'EC','#a3100f','शुभ शुरुआत, आमरस के साथ',ez((t-1.8)/.7));
 return o}
function s3(t){seed=7;let o=`<rect width="1080" height="1920" fill="url(#bg)"/>`+toran()+LG(540,640,215,.9+.1*bk(t/.8));
 o+=T(1010,80,'KB','#7a0f12','ಬಸವ ಜಯಂತಿ',ez(t/.5))+T(1115,82,'HD','#c8141c','& अक्षय तृतीया',ez((t-.25)/.5))
 +T(1240,50,'J','#4a0d10','Order your Alphonso mangoes',ez((t-.6)/.5),'font-weight="600"')+T(1305,40,'J','#4a0d10','Home delivery in Gulbarga',ez((t-.8)/.5),'font-style="italic"')
 +T(1415,58,'J','#c8141c','DM us to order',ez((t-1.1)/.5),'font-weight="600"')+T(1500,32,'J','#7a1a0c','@ladda.alphonso.mangoes',ez((t-1.3)/.5));
 return o+petalsFall(t+9)}
const DEFS=(()=>{const src=page(1350);return src.slice(src.indexOf('<defs>')+6,src.indexOf('</defs>'))})();
function frame(t){const cuts=[[0,s1],[5,s2],[10,s3]];let o='';for(const [at,f] of cuts){if(t<at)break;const a=at?ez((t-at)/.5):1;if(t>at+5.5&&at<10)continue;o+=`<g opacity="${a}">${f(t-at)}</g>`}
 return `<svg width="1080" height="1920" style="display:block"><defs>${DEFS}</defs>${o}</svg>`}
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(`<style>${css2}${yt}${am}${ec}body{margin:0;overflow:hidden}</style><span style="font-family:E">a</span><span style="font-family:J">a</span><span style="font-family:G">a</span><span style="font-family:K">ಅ</span><span style="font-family:KB">ಅ</span><span style="font-family:HD">अ</span><span style="font-family:EC">अ</span><span style="font-family:ECm">अ</span>`);await p.evaluate(()=>document.fonts.ready);
 const shot=async(t,f)=>{await p.evaluate(h=>{document.body.innerHTML=h},frame(t));await p.screenshot({path:f,type:'jpeg',quality:93})};
 const only=process.argv.slice(2);
 if(only.length){for(const t of only)await shot(+t,__dirname+`/q${t}.jpg`)}else{fs.mkdirSync(__dirname+'/mf',{recursive:true});for(let i=0;i<420;i++)await shot(i/30,__dirname+`/mf/${String(i).padStart(3,'0')}.jpg`)}
 await br.close()})();
