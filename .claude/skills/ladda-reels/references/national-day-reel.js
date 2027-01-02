const {chromium}=require('playwright'),fs=require('fs');
const S=__dirname+'/../',b=(p,t)=>`data:${t||'font/woff2'};base64,`+fs.readFileSync(p).toString('base64');
const css=[['E','car/fonts/elsie-swash-caps.woff2'],['J','car/fonts/jost.woff2'],['G','ny/great-vibes.woff2'],['K','sk/kn.woff2']].map(([n,p])=>`@font-face{font-family:${n};src:url(${b(S+p)})}`).join('');
const logo=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg','image/jpeg'),basket=b(__dirname+'/b.png','image/png');
const out='/home/user/laddas-logo/NATIONAL/';
function page(kind,H,t){
 const rd=kind==='rd',big=H>1500,g=(x,X,Y,s=1,r=0)=>`<g transform="translate(${X} ${Y}) rotate(${r}) scale(${s})">${x}</g>`;
 const cl=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=cl(v);return v*v*(3-2*v)};
 const ground=big?1650:1195;
 // monument, drawn with its base at 0,0
 const gate=()=>{const st='stroke="#a9773c" stroke-width="3"';let o=`<path d="M-250 0V-400H250V0H105V-235C105 -295 60 -340 0 -340C-60 -340 -105 -295 -105 -235V0Z" fill="url(#stone)" ${st}/>`;
  [[-285,-430,570,30],[-262,-470,524,40],[-215,-545,430,75],[-232,-562,464,17],[-160,-592,320,30],[-100,-616,200,24]].forEach(([x,y,w,h])=>o+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#stone)" ${st}/>`);
  o+=`<path d="M-70 -616Q0 -668 70 -616Z" fill="url(#stone)" ${st}/><text x="0" y="-493" text-anchor="middle" font-family="J" font-weight="700" font-size="52" letter-spacing="14" fill="#8a5a22">INDIA</text><path d="M-130 0V-240C-130 -310 -72 -366 0 -366C72 -366 130 -310 130 -240V0" fill="none" ${st}/>`;
  [-178,178].forEach(x=>{o+=`<path d="M${x-40} -40V-150C${x-40} -205 ${x+40} -205 ${x+40} -150V-40Z" fill="#b9874a"/><circle cx="${x}" cy="-305" r="30" fill="none" ${st}/><circle cx="${x}" cy="-305" r="14" fill="#b9874a"/>`});return o};
 const fort=()=>{const st='stroke="#6e1f12" stroke-width="3"';const chh=(x,y,s)=>g(`<path d="M-42 0V-50H-30V-4H-6V-50H6V-4H30V-50H42V0Z" fill="#f6ead7"/><path d="M-52 -50H52V-60H-52Z" fill="#f6ead7" ${st}/><path d="M-44 -60C-48 -96 -18 -104 0 -124C18 -104 48 -96 44 -60Z" fill="#fbf4e6" ${st}/><path d="M0 -124V-142" stroke="#c8941c" stroke-width="6"/>`,x,y,s);
  const cren=(x,y,w)=>{let o='';for(let i=0;i<w;i+=34)o+=`<path d="M${x+i} ${y}v-18q11 -16 22 0v18Z" fill="url(#red)" ${st}/>`;return o};
  let o=`<rect x="-520" y="-210" width="1040" height="210" fill="url(#red)" ${st}/>`+cren(-515,-210,1030)+`<rect x="-200" y="-360" width="400" height="360" fill="url(#red)" ${st}/>`+cren(-195,-360,390);
  [-245,245].forEach(x=>{o+=`<path d="M${x-58} 0V-400H${x+58}V0Z" fill="url(#red)" ${st}/><rect x="${x-66}" y="-418" width="132" height="20" fill="#f6ead7" ${st}/>`+chh(x,-418,1.15);[-300,-220,-140].forEach(y=>o+=`<rect x="${x-58}" y="${y}" width="116" height="9" fill="#f6ead7" opacity=".8"/>`)});
  for(let i=-3;i<=3;i++)o+=chh(i*46,-378,.42);
  o+=`<path d="M-105 0V-170C-105 -235 -45 -255 0 -296C45 -255 105 -235 105 -170V0Z" fill="#f6ead7" ${st}/><path d="M-80 0V-160C-80 -210 -35 -228 0 -262C35 -228 80 -210 80 -160V0Z" fill="#5a170d"/>`;
  [-420,-340,340,420].forEach(x=>o+=`<path d="M${x-26} -40V-110C${x-26} -140 ${x} -145 ${x} -165C${x} -145 ${x+26} -140 ${x+26} -110V-40Z" fill="#7d2415" stroke="#f6ead7" stroke-width="4"/>`);return o};
 // waving flag, top-left at 0,0
 const flag=(w,h)=>{const N=36,wy=x=>Math.sin(x/w*7-t*5.2)*h*.07*(x/w),band=(y0,y1,c)=>{let a='',z='';for(let i=0;i<=N;i++){const x=w*i/N;a+=`${x},${y0+wy(x)} `;z=`${x},${y1+wy(x)} `+z}return `<polygon points="${a+z}" fill="${c}"/>`};
  const cx=w/2,cy=h/2+wy(w/2),r=h/6*.9;let sp='';for(let i=0;i<24;i++){const a=i*Math.PI/12;sp+=`<path d="M${cx} ${cy}L${cx+Math.cos(a)*r} ${cy+Math.sin(a)*r}"/>`}
  let sh='';for(let i=0;i<N;i++){const x=w*i/N,k=Math.cos((x+w/N/2)/w*7-t*5.2)*.22*(x/w+.2);sh+=`<polygon points="${x},${wy(x)} ${x+w/N+.6},${wy(x+w/N)} ${x+w/N+.6},${h+wy(x+w/N)} ${x},${h+wy(x)}" fill="${k>0?'#fff':'#000'}" opacity="${Math.abs(k)}"/>`}
  return band(0,h/3,'#ff9933')+band(h/3,2*h/3,'#ffffff')+band(2*h/3,h,'#138808')+`<g stroke="#000080" stroke-width="${h*.008}" fill="none">${sp}<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="${h*.018}"/></g><circle cx="${cx}" cy="${cy}" r="${r*.16}" fill="#000080"/>`+sh};
 // school child seen from behind, feet at 0,0, saluting with the right hand
 const child=(girl,up)=>{const skin='#a8693f',hair='#1c1210',el=[70+38*up,-232+(-58)*up],ha=[66+(-12)*up,-170+(-192)*up];
  const leg=x=>`<path d="M${x-15} -120L${x-13} -14H${x+13}L${x+15} -120Z" fill="${skin}"/><path d="M${x-14} -52H${x+14}V-12H${x-14}Z" fill="#fff"/><path d="M${x-19} -16q19 -8 38 0l2 16h-42Z" fill="#17151a"/>`;
  let o=leg(-26)+leg(26)+(girl?`<path d="M-56 -170L-78 -84Q0 -66 78 -84L56 -170Z" fill="#1f3a6e"/><path d="M-30 -166L-42 -80M0 -166V-76M30 -166L42 -80" stroke="#142a54" stroke-width="5"/>`:`<path d="M-56 -170L-58 -88H-8L0 -126L8 -88H58L56 -170Z" fill="#1f3a6e"/>`);
  o+=`<path d="M-52 -268C-84 -250 -84 -200 -80 -158" stroke="#eef1f5" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="-79" cy="-148" r="14" fill="${skin}"/>`;
  o+=`<path d="M-62 -262Q-40 -284 0 -282Q40 -284 62 -262L56 -164H-56Z" fill="#fdfdfd"/><path d="M-56 -178H56V-162H-56Z" fill="#20242e"/><path d="M0 -270V-180" stroke="#dfe3ea" stroke-width="4"/>`;
  o+=`<path d="M52 -266L${el[0]} ${el[1]}" stroke="#f4f6f9" stroke-width="32" stroke-linecap="round"/><path d="M${el[0]} ${el[1]}L${ha[0]} ${ha[1]}" stroke="${skin}" stroke-width="21" stroke-linecap="round"/>`;
  o+=`<ellipse cx="${ha[0]-2*up}" cy="${ha[1]}" rx="18" ry="12" fill="${skin}" transform="rotate(${-28*up} ${ha[0]} ${ha[1]})"/>`;o+=`<rect x="-14" y="-302" width="28" height="28" fill="${skin}"/><circle cx="-47" cy="-334" r="10" fill="${skin}"/><circle cx="47" cy="-334" r="10" fill="${skin}"/><ellipse cx="0" cy="-340" rx="48" ry="52" fill="${hair}"/><path d="M-22 -378q26 -14 46 8" stroke="#5a4038" stroke-width="7" fill="none" opacity=".6" stroke-linecap="round"/>`;
  if(girl)[-1,1].forEach(s=>{o+=`<path d="M${s*30} -306q${s*26} 24 ${s*16} 72" stroke="${hair}" stroke-width="22" fill="none" stroke-linecap="round"/>`+g(`<path d="M0 0l-18 -11v22ZM0 0l18 -11v22Z" fill="#ff8a00"/><circle r="5" fill="#e06a00"/>`,s*46,-240)});
  return o};
 const kite=(c1,c2)=>`<path d="M0 -70L52 0L0 74L-52 0Z" fill="${c1}"/><path d="M0 -70L52 0H-52Z" fill="${c2}"/><path d="M0 -70V74M-52 0Q0 -30 52 0" stroke="#5a3a1a" stroke-width="3" fill="none"/><path d="M0 74q-22 30 4 56t-6 58" stroke="${c1}" stroke-width="5" fill="none"/>`;
 const up=ease((t-2.1)/.8),rise=ease((t-1.4)/3.1);
 const back=v=>{v=cl(v);const c=1.9;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
 const sink=(1-back((t-.15)/1.2))*560,rnd=i=>{const v=Math.sin(i*127.1+(rd?3:11))*43758.5453;return v-Math.floor(v)};
 const ms=big?1:.72,poleTop=rd?(big?760:600):(big?700:450),fw=big?330:250,fh=fw*2/3,fortTop=ground-360*ms*.98,fy=poleTop+14+(1-rise)*(rd?(big?520:330):ground-560*ms-fh-10-poleTop-14);
 let air='';
 if(rd){const p=ease((t-3)/3.4),y0=big?735:520;['#ff9933','#ffffff','#138808'].forEach((c,i)=>{const x=-160+p*1500,y=y0+i*34-p*150;air+=`<path d="M-200 ${y0+i*34+22}L${x} ${y}" stroke="url(#tr${i})" stroke-width="22" stroke-linecap="round" opacity=".92"/>`+g(`<path d="M46 0L6 -7L-12 -34H-20L-12 -7L-34 -5L-44 -18H-50L-44 0L-50 18H-44L-34 5L-12 7L-20 34H-12L6 7Z" fill="#3b4356"/>`,x+24,y-2,.9,-6)})}
 else{[[150,big?800:560,.9,-14,'#ff9933','#138808'],[940,big?760:540,1.05,16,'#138808','#ff9933'],[880,big?1010:720,.62,-8,'#ff9933','#ffffff'],[215,big?1060:760,.55,12,'#ffffff','#138808']].forEach(([x,y,s,r,c1,c2],i)=>air+=g(kite(c1,c2),x+(x<540?-1:1)*(1-back((t-1-i*.18)/1.3))*420+Math.sin(t*1.6+i*2)*24,y+Math.cos(t*2+i)*18,s,r+Math.sin(t*2+i)*5))}
 const sky=rd?['#bfe0fb','#eaf5ff','#fff6e4']:['#ffb86b','#ffdd9c','#fff3d6'];
 let rays='';if(!rd)for(let i=0;i<28;i++){const a=i*Math.PI/14+t*.03;rays+=`<path d="M540 ${ground-300}L${540+Math.cos(a)*1500} ${ground-300+Math.sin(a)*1500}L${540+Math.cos(a+.1)*1500} ${ground-300+Math.sin(a+.1)*1500}Z"/>`}
 const clouds=[[140,big?640:420,1],[900,big?560:380,.8]].map(([x,y,s])=>g('<path d="M-90 20q-6 -40 36 -40q10 -38 56 -26q36 -20 54 20q44 -2 38 46Z" fill="#fff" opacity=".8"/>',x+t*6,y,s)).join('');
 const kh=big?1.12:.8,kids=[[big?152:160,0,kh*1.06,0],[big?318:316,1,kh*.9,1],[big?772:768,0,kh*.9,0],[big?928:920,1,kh*1.06,1]].map(([x0,f,s,gl],i)=>{const x=x0+(x0<540?-1:1)*(1-back((t-.5-(i%2)*.25)/1.1))*620,hop=-Math.abs(Math.sin(t*9+i))*14*(1-ease((t-1.5)/.4));return `<ellipse cx="${x}" cy="${ground+58}" rx="${90*s}" ry="16" fill="#000" opacity=".2"/>`+g(child(gl,up),x,ground+56+hop,s)}).join('');
 const bw=big?250:180;
 let fx='';const cols=['#ff9933','#ffffff','#138808','#ffb21a'];
 const px=546,py=poleTop+30,dt=t-4.5;
 if(dt>0){for(let i=0;i<110;i++){const a=rnd(i)*6.283,v=120+rnd(i+200)*420,x=px+fw*.45+Math.cos(a)*v*(1-Math.exp(-dt*1.6))+Math.sin(dt*3+i)*14,y=py+Math.sin(a)*v*.7*(1-Math.exp(-dt*1.6))+dt*dt*(22+rnd(i+400)*26),o=cl((6-dt)/1.6);
   if(y<H)fx+=`<ellipse cx="${x}" cy="${y}" rx="${9+rnd(i+7)*7}" ry="${5+rnd(i+9)*3}" fill="${i%4===1?'#e8546b':cols[i%4]}" opacity="${o}" transform="rotate(${i*37+dt*(90+i%90)} ${x} ${y})"/>`}}
 let fire='';[[190,big?800:520,3.4],[900,big?720:480,4.6],[230,big?640:440,5.9],[860,big?900:600,7.0],[150,big?900:580,8.0],[930,big?640:440,8.7]].forEach(([x,y,t0],k)=>{const d=t-t0;if(d<0||d>1.5)return;const r=(1-Math.exp(-d*3.2))*(big?150:110),o=cl((1.5-d)/.8);const c=['#e4570f','#138808','#ffffff'][k%3];
   for(let i=0;i<18;i++){const a=i*.349+k;fire+=`<path d="M${x+Math.cos(a)*r*.55} ${y+Math.sin(a)*r*.55+d*d*18}L${x+Math.cos(a)*r} ${y+Math.sin(a)*r+d*d*30}" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity="${o}"/><circle cx="${x+Math.cos(a+.17)*r*.7}" cy="${y+Math.sin(a+.17)*r*.7+d*d*30}" r="4" fill="#ffd21a" opacity="${o}"/>`}});
 let birds='';for(let i=0;i<6;i++){const x=-120+(t-1.5-i*.22)*190-i*26,y=(big?690:470)+(i%3)*44+Math.sin(t*2+i)*8,f=Math.sin(t*11+i)*11;if(x>-40&&x<1120)birds+=`<path d="M${x-20} ${y-f}Q${x-8} ${y-9} ${x} ${y}Q${x+8} ${y-9} ${x+20} ${y-f}" stroke="#4a3a34" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 const zoom=1+.045*ease(t/10);
 const svg=`<svg width="1080" height="${H}" style="position:absolute;left:0;top:0"><defs>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".5" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
 <linearGradient id="stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9a863"/><stop offset=".5" stop-color="#f3d197"/><stop offset="1" stop-color="#cf9a54"/></linearGradient>
 <linearGradient id="red" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#93301c"/><stop offset=".5" stop-color="#c24a2c"/><stop offset="1" stop-color="#8c2c19"/></linearGradient>
 ${['#ff9933','#ffffff','#138808'].map((c,i)=>`<linearGradient id="tr${i}" gradientUnits="userSpaceOnUse" x1="0" x2="1080"><stop offset="0" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}
 <filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#3a2408" flood-opacity=".3"/></filter></defs>
 <rect width="1080" height="${H}" fill="url(#sky)"/><g transform="translate(540 ${ground}) scale(${zoom}) translate(-540 ${-ground})"><g fill="#fff" opacity=".22">${rays}</g>${clouds}
 ${rd?'':`<g transform="translate(0 ${sink})"><rect x="534" y="${poleTop}" width="12" height="${fortTop-poleTop+30}" fill="#7d828c"/><circle cx="540" cy="${poleTop-6}" r="15" fill="#d9a42a"/><g filter="url(#sh)">${g(flag(fw,fh),546,fy)}</g></g>`}
 <g filter="url(#sh)" transform="translate(0 ${sink})">${g(rd?gate():fort(),540,ground,rd?ms:ms*.98)}</g>
 <rect y="${ground}" width="1080" height="${H-ground}" fill="${rd?'#c9a26a':'#b98a55'}"/><path d="M0 ${ground}H1080" stroke="#8a6636" stroke-width="6"/><path d="M430 ${ground}L250 ${H}H830L650 ${ground}Z" fill="#fff" opacity=".18"/>
 ${rd?`<rect x="533" y="${poleTop}" width="14" height="${ground+40-poleTop}" fill="#6b6f78"/><rect x="536" y="${poleTop}" width="4" height="${ground+40-poleTop}" fill="#d9dde4"/><circle cx="540" cy="${poleTop-6}" r="15" fill="#d9a42a"/>
 <rect x="488" y="${ground+26}" width="104" height="26" rx="4" fill="#8d8f96"/><rect x="458" y="${ground+50}" width="164" height="28" rx="4" fill="#a7a9b0"/>
 <g filter="url(#sh)">${g(flag(fw,fh),547,fy)}</g>`:''}${birds}${fire}${air}<g filter="url(#sh)">${kids}</g></g>${fx}</svg>`;
 const tx=(top,st,x,sc=1,o=1,dy=0)=>`<div style="position:absolute;left:0;width:1080px;text-align:center;white-space:nowrap;line-height:1.15;top:${top+dy}px;opacity:${o};transform:scale(${sc});${st}">${x}</div>`;
 const drop=(str,d)=>[...str].map((c,i)=>{const v=(t-d-i*.05)/.5,shine=Math.max(0,1-Math.abs((t-6.2)*14-i));return `<span style="display:inline-block;white-space:pre;opacity:${cl(v*2)};transform:translateY(${(1-back(v))*-90-shine*14}px) scale(${1+shine*.08})">${c}</span>`}).join('');
 const o=big?110:0,main=rd?'#0d2c6b':'#7a1408';
 return svg+tx(48+o,`font:${big?150:118}px G;color:#c65a00`,'Happy',.5+.5*back((t-.2)/.8),ease((t-.2)/.5))+
 tx(big?320:180,`font:${rd?(big?122:104):(big?104:90)}px E;color:${main}`,drop(rd?'Republic Day':'Independence Day',.7))+
 tx(big?485:316,`font:600 38px J;letter-spacing:${10+(1-ease((t-1.6)/.8))*30}px;color:#0b6b2a`,rd?'26 JANUARY':'15 AUGUST',1,ease((t-1.6)/.8))+
 `<img src="${logo}" style="position:absolute;left:34px;top:${big?96:34}px;width:${big?150:128}px;height:${big?150:128}px;object-fit:cover;border-radius:50%;transform:scale(${back((t-.1)/.7)});box-shadow:0 5px 18px #00000040">`}
(async()=>{const br=await chromium.launch(),mode=process.argv[2];
for(const kind of (process.argv[3]||'rd,id').split(',')){for(const H of [1920,1350]){const p=await br.newPage({viewport:{width:1080,height:H},deviceScaleFactor:H===1350&&mode==='still'?2:1});
 await p.setContent(`<style>${css}body{margin:0;width:1080px;height:${H}px;overflow:hidden}</style><div style="font-family:G">a</div><div style="font-family:E">a</div><div style="font-family:J">a</div><div style="font-family:K">ಅ</div><div id="r"></div>`);await p.evaluate(()=>document.fonts.ready);
 const shot=async(t,path)=>{await p.evaluate(h=>{document.body.innerHTML=h},page(kind,H,t));await p.screenshot({path,type:'jpeg',quality:93})};
 const name=kind==='rd'?'Republic-Day':'Independence-Day';
 if(mode==='still'){await shot(9.9,out+`Laddas-${name}-${H===1350?'post':'story'}.jpg`)}
 else if(H===1920){fs.mkdirSync(__dirname+'/f_'+kind,{recursive:true});for(let i=0;i<300;i++)await shot(i/30,__dirname+`/f_${kind}/${String(i).padStart(3,'0')}.jpg`)}
 await p.close()}}await br.close()})();
