const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const N=__dirname+'/',S=N+'../';
const b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const ff=(n,p)=>`@font-face{font-family:${n};src:url(${b(p,'font/woff2')})}`;
const css=ff('E',S+'car/fonts/elsie-swash-caps.woff2')+ff('J',S+'car/fonts/jost.woff2')+ff('G',S+'ny/great-vibes.woff2')+ff('K',N+'kn.woff2');
const mango=b(S+'bold/m2.png','image/png'),logo=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg','image/jpeg');
const DUR=23;
function page(){
 const W=1080,H=1920,M='#6E0F12',R='#B5121B',G='#E8A91F';
 const cl=v=>Math.max(0,Math.min(1,v)),e=v=>1-Math.pow(1-cl(v),3),back=v=>{v=cl(v);return v<=0?0:1+2.4*Math.pow(v-1,3)+1.4*Math.pow(v-1,2)};
 let r=11;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
 const dots=Array.from({length:60},()=>[rnd()*W,rnd()*H,2+rnd()*5,rnd()*6]);
 const txt=(x,y,s,font,fill,t,a,extra='')=>{const k=e((t-a)/.6);return `<text x="${x}" y="${y+(1-k)*40}" text-anchor="middle" font-family="${font}" font-size="${s}" fill="${fill}" opacity="${k}" ${extra}>${t>=0?'':''}`};
 const T=(s,y,size,font,fill,t,a,x=540,extra='')=>{const k=e((t-a)/.6);return `<text x="${x}" y="${y+(1-k)*40}" text-anchor="middle" font-family="${font}" font-size="${size}" fill="${fill}" opacity="${k}" ${extra}>${s}</text>`};
 const sky=`<defs><radialGradient id="sky" cx="50%" cy="58%" r="75%"><stop offset="0" stop-color="#FFFDF4"/><stop offset=".4" stop-color="#FFF3CC"/><stop offset=".75" stop-color="#FFE17A"/><stop offset="1" stop-color="#FFC536"/></radialGradient>
 <radialGradient id="sun"><stop offset="0" stop-color="#FFE9A0"/><stop offset=".6" stop-color="#FFB51E"/><stop offset="1" stop-color="#F58A07"/></radialGradient>
 <linearGradient id="pot" x1="0" x2="1"><stop offset="0" stop-color="#7d2f12"/><stop offset=".35" stop-color="#C85A24"/><stop offset=".55" stop-color="#E0793A"/><stop offset="1" stop-color="#6f270f"/></linearGradient>
 <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#7a3d00" flood-opacity=".32"/></filter></defs><rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 const twinkle=t=>dots.map(([x,y,s,p])=>`<path d="M${x} ${y-s*2}Q${x} ${y} ${x+s*2} ${y}Q${x} ${y} ${x} ${y+s*2}Q${x} ${y} ${x-s*2} ${y}Q${x} ${y} ${x} ${y-s*2}Z" fill="${G}" opacity="${.08+.5*Math.pow(.5+.5*Math.sin(t*3+p*3),3)}"/>`).join('');
 const toran=t=>{let g=`<path d="M0 30Q135 120 270 40Q405 120 540 40Q675 120 810 40Q945 120 1080 30" fill="none" stroke="#3c6b24" stroke-width="7"/>`;
  for(let i=0;i<=32;i++){const x=i*33.75,u=(x%270)/270,y=40+4*u*(1-u)*80,sw=Math.sin(t*2+i)*4;
   g+=`<g transform="translate(${x} ${y}) rotate(${sw})">`+(i%2?`<path d="M0 6C26 34 20 84 0 112C-20 84 -26 34 0 6Z" fill="${i%4==1?'#3f7d2a':'#2E5A1E'}"/><path d="M0 14V100" stroke="#8fbf63" stroke-width="2"/>`
   :`<circle r="27" fill="#F58A07"/><circle r="19" fill="#FFB51E"/><circle r="11" fill="#F58A07"/><circle r="5" fill="#FFD23F"/>`)+`</g>`}
  return `<g filter="url(#sh)">${g}</g>`};
 const kite=(x,y,s,rot,c1,c2,t,ph)=>{let tail=`M0 150`;for(let i=1;i<=24;i++)tail+=` L${Math.sin(i*.55-t*6+ph)*i*1.9} ${150+i*13}`;
  let bows='';for(let i=5;i<24;i+=6){const bx=Math.sin(i*.55-t*6+ph)*i*1.9,by=150+i*13;bows+=`<path d="M${bx} ${by}l-20 -11v22zl20 -11v22z" fill="${c2}"/>`}
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#sh)"><path d="${tail}" fill="none" stroke="${M}" stroke-width="3"/>${bows}<path d="M0 -150L120 0L0 150L-120 0Z" fill="${c1}"/><path d="M0 -150L120 0L0 0Z" fill="${c2}"/><path d="M0 150L-120 0L0 0Z" fill="${c2}"/><circle r="30" fill="#FFF6D8"/><circle r="15" fill="${c1}"/><path d="M0 -150V150M-120 0Q0 -95 120 0" stroke="#4a1a08" stroke-width="4" fill="none"/></g>`};
 const hills=(t,y)=>{let g=`<path d="M0 ${y+60}C220 ${y-70} 420 ${y-10} 560 ${y+40}S900 ${y-90} 1080 ${y-10}V1920H0Z" fill="#8FAE3E" filter="url(#sh)"/><path d="M0 ${y+200}C260 ${y+80} 430 ${y+230} 700 ${y+150}S980 ${y+130} 1080 ${y+170}V1920H0Z" fill="#5E8A2C" filter="url(#sh)"/><path d="M0 ${y+340}C300 ${y+270} 620 ${y+420} 1080 ${y+290}V1920H0Z" fill="#2E5A1E" filter="url(#sh)"/>`;
  for(let i=0;i<46;i++){const x=i*24+6,base=y+455+Math.sin(i*1.7)*30,sw=Math.sin(t*2.2+i*.5)*9;g+=`<path d="M${x} ${base+70}Q${x} ${base} ${x+sw} ${base-60}" stroke="#E8B53A" stroke-width="5" fill="none"/>`;for(let j=0;j<4;j++)g+=`<ellipse cx="${x+sw+(j%2?9:-9)}" cy="${base-62+j*13}" rx="6" ry="11" fill="#FFCF3F" transform="rotate(${j%2?35:-35} ${x+sw+(j%2?9:-9)} ${base-62+j*13})"/>`}
  return g};
 const rays=(x,y,t,o)=>{let g='';for(let i=0;i<24;i++){const a=i/24*6.283+t*.15;g+=`<path d="M${x} ${y}L${x+Math.cos(a-.05)*1300} ${y+Math.sin(a-.05)*1300}L${x+Math.cos(a+.05)*1300} ${y+Math.sin(a+.05)*1300}Z" fill="#fff" opacity="${o}"/>`}return g};
 const sc1=t=>{const sy=1420-e(t/2.5)*330;return sky+rays(540,sy,t,.22)+`<circle cx="540" cy="${sy}" r="230" fill="url(#sun)" filter="url(#sh)"/>`+hills(t,1270)
  +kite(200+Math.sin(t*1.4)*28,1200-e((t-.4)/2.2)*420,.78,-14+Math.sin(t*2)*6,R,'#FFB51E',t,0)+kite(880+Math.sin(t*1.2+2)*30,1250-e((t-.9)/2.4)*360,.62,16+Math.sin(t*1.7)*6,'#2E5A1E','#F58A07',t,2)+toran(t)
  +T('A new sun. A new harvest.',330,54,'J',M,t,.7,540,'font-style="italic"')+T('Happy',470,150,'G',R,t,1.3)+T('Makar Sankranti',610,118,'E',M,t,1.8)+T('ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು',705,50,'K',R,t,2.5)};
 const sc2=t=>{const boil=e((t-1.2)/1.6);let kolam='';for(let k=0;k<3;k++){const n=[8,12,16][k],R0=[190,300,400][k];for(let i=0;i<n;i++){const a=i/n*360+t*(k%2?-6:6);kolam+=`<path d="M0 0C${R0*.32} ${-R0*.55} ${R0*.16} ${-R0} 0 ${-R0}C${-R0*.16} ${-R0} ${-R0*.32} ${-R0*.55} 0 0" fill="none" stroke="${['#B5121B','#F58A07','#2E5A1E'][k]}" stroke-width="5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-e((t-.1-k*.35)/1.4)}" transform="rotate(${a})"/>`}}
  let foam='';for(let i=0;i<15;i++){const x=392+i*21,d=boil*(40+((i*53)%90)+12*Math.sin(t*4+i));foam+=`<path d="M${x-17} 1060V${1060+d}a17 17 0 0 0 34 0V1060Z" fill="#FFFDF4"/>`}
  let bub='';for(let i=0;i<22;i++){const q=(t*.7+i*.137)%1;bub+=`<circle cx="${410+((i*97)%260)}" cy="${1040-boil*30-q*70}" r="${(10+(i%4)*8)*(1-q*.5)}" fill="#FFFDF4" opacity="${boil*(1-q*.6)}"/>`}
  let steam='';for(let i=0;i<3;i++){const x=450+i*90,o=.75*boil;let d=`M${x} 990`;for(let j=1;j<10;j++)d+=` Q${x+(j%2?40:-40)+Math.sin(t*2+i+j)*14} ${990-j*34+17} ${x+Math.sin(t*2+i+j)*10} ${990-j*34}`;steam+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity="${o*(.6+.4*Math.sin(t*3+i))}"/>`}
  const flame=(x,s,p)=>`<g transform="translate(${x} 1520) scale(${s} ${s*(1+.16*Math.sin(t*11+p))})"><path d="M0 0C-48 -20 -34 -70 -6 -108C-4 -70 40 -66 32 -30C28 -8 14 0 0 0Z" fill="#F55F07"/><path d="M0 -4C-24 -14 -14 -42 0 -62C8 -40 22 -34 16 -16C12 -6 8 -4 0 -4Z" fill="#FFD23F"/></g>`;
  let mirror='';for(let i=0;i<11;i++)mirror+=`<circle cx="${360+i*36}" cy="${1262+Math.sin(i/10*3.14)*26}" r="10" fill="#FFF6D8"/>`;
  return sky+rays(540,1180,t,.2)+toran(t)+`<g transform="translate(540 1470) scale(1.05 .33)" opacity=".9">${kolam}</g>`+steam
  +`<g filter="url(#sh)"><path d="M405 1070C300 1120 290 1210 300 1290C320 1420 430 1470 540 1470S760 1420 780 1290C790 1210 780 1120 675 1070Z" fill="url(#pot)"/><rect x="385" y="1032" width="310" height="52" rx="26" fill="url(#pot)"/></g>`
  +`<path d="M318 1200Q540 1290 762 1200M312 1330Q540 1420 768 1330" stroke="#FFD23F" stroke-width="12" fill="none"/>${mirror}${[-3,-2,-1,0,1,2,3].map(i=>`<path transform="translate(${540+i*46} ${1090+(9-i*i)*5}) rotate(${-i*14})" d="M0 0C20 24 16 68 0 92C-16 68 -20 24 0 0Z" fill="${i%2?'#3f7d2a':'#2E5A1E'}"/>`).join('')}<path d="M395 1095Q540 1150 685 1095" stroke="#FFD23F" stroke-width="10" fill="none"/><path d="M340 1350l34 40l34-34l34 48l34-36l34 50l34-48l34 48l34-44l34 36l34-40l30 24" stroke="#FFF6D8" stroke-width="7" fill="none"/>`
  +`<ellipse cx="540" cy="1052" rx="150" ry="${26+boil*22}" fill="#FFFDF4"/>`+bub+foam+flame(430,1,0)+flame(540,1.2,2)+flame(650,1,4)
  +`<path d="M340 1520h400" stroke="#6b2a10" stroke-width="30" stroke-linecap="round"/>`
  +T('Happy',330,140,'G',R,t,.3)+T('Pongal',500,175,'E',M,t,.7)+T('Pongalo Pongal!',590,52,'J',R,t,1.9,540,'font-style="italic"')
  +T('May your home overflow',1625,52,'J',M,t,2.4)+T('with health and happiness.',1693,52,'J',M,t,2.6)};
 const sc3=t=>{const y=1900-e(t/2.2)*760+Math.sin(t*1.8)*16,x=540+Math.sin(t*1.1)*22;
  const k1=[250+Math.sin(t*1.5)*20,y-470],k2=[830+Math.sin(t*1.3+1)*20,y-540],k3=[560+Math.sin(t*1.7+2)*18,y-520];
  const str=[k1,k2,k3].map(([a,c])=>`<path d="M${x} ${y-110}Q${(x+a)/2+30} ${(y+c)/2} ${a} ${c+60}" stroke="${M}" stroke-width="3" fill="none"/>`).join('');
  return sky+rays(540,1100,t,.22)+hills(t,1520)+str+kite(k1[0],k1[1],.62,-18+Math.sin(t*2)*5,R,'#FFB51E',t,1)+kite(k2[0],k2[1],.6,18+Math.sin(t*2.3)*5,'#2E5A1E','#F58A07',t,3)+kite(k3[0],k3[1],.5,Math.sin(t*1.9)*7,'#F58A07',R,t,5)
  +`<image href="${MANGO}" x="${x-390}" y="${y-170}" width="780" height="520" preserveAspectRatio="xMidYMid meet" filter="url(#sh)"/>`
  +T('Let the kites fly high…',250,62,'J',M,t,.3,540,'font-style="italic"')+T('the sweetest season',380,92,'E',R,t,1.6)+T('is on its way.',490,92,'E',R,t,2)+toran(t).replace(/^/,'<g opacity="0">')+'</g>'};
 const sc4=t=>{const s=back((t-.1)/.8);return sky+rays(540,620,t,.25)+toran(t)
  +`<g transform="translate(540 620) scale(${s})" filter="url(#sh)"><circle r="285" fill="#fff"/><clipPath id="c"><circle r="285"/></clipPath><image href="${LOGO}" x="-297.5" y="-311" width="594.9" height="622.5" clip-path="url(#c)"/></g>`
  +T('Happy Makar Sankranti',1080,88,'E',M,t,.7)+T('&amp; Happy Pongal',1190,88,'E',R,t,1)
  +T('Wishing you a sweet and prosperous year.',1290,44,'J',M,t,1.5,540,'font-style="italic"')
  +`<g opacity="${e((t-2.1)/.6)}"><rect x="220" y="1400" width="640" height="104" rx="52" fill="${R}" filter="url(#sh)"/></g>`+T('Season February se',1469,48,'J','#FFF6D8',t,2.2)+T('Follow kijiye!',1580,52,'J',M,t,2.6)+T('@ladda.alphonso.mangoes · Gulbarga',1670,34,'J',M,t,2.8)
  +kite(110,1560,.42,-20+Math.sin(t*2)*6,R,'#FFB51E',t,0)+kite(975,1520,.38,20+Math.sin(t*2.2)*6,'#2E5A1E','#F58A07',t,2)};
 const scenes=[[0,6,sc1],[6,12,sc2],[12,17,sc3],[17,23,sc4]];
 window.frame=t=>{let i=scenes.findIndex(s=>t<s[1]);if(i<0)i=3;const [a,,f]=scenes[i];
  let g=f(t-a)+twinkle(t);
  // a kite-shaped wipe between scenes
  for(const c of [6,12,17]){const q=(t-(c-.35))/.7;if(q>0&&q<1){const sz=2300*(q<.5?e(q*2):1-Math.pow(q*2-1,3));g+=`<path d="M540 ${960-sz}L${540+sz*.8} 960L540 ${960+sz}L${540-sz*.8} 960Z" fill="${c==12?'#F58A07':'#B5121B'}"/><path d="M540 ${960-sz*.8}L${540+sz*.64} 960L540 ${960+sz*.8}L${540-sz*.64} 960Z" fill="#FFB51E"/>`}}
  document.getElementById('s').innerHTML=g};
}
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<style>${css}body{margin:0}</style><svg id="s" width="1080" height="1920"></svg><div style="position:absolute;opacity:0"><span style="font-family:E">a</span><span style="font-family:J">a</span><span style="font-family:G">a</span><span style="font-family:K">ಸ</span></div>`);
await p.evaluate(([m,l,src])=>{window.MANGO=m;window.LOGO=l;eval('('+src+')')()},[mango,logo,page.toString()]);
await p.evaluate(()=>document.fonts.ready);
const only=process.argv.slice(2).map(Number);
fs.mkdirSync(N+'f',{recursive:true});
const list=only.length?only.map(s=>Math.round(s*30)):[...Array(DUR*30).keys()];
for(const i of list){await p.evaluate(t=>window.frame(t),i/30);await p.screenshot({path:N+`f/${only.length?'t':''}${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:93});}
await x.close()})();
