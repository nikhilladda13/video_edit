const {chromium}=require('playwright'),fs=require('fs');
const D=__dirname+'/', b=(p,m='image/jpeg')=>`data:${m};base64,`+fs.readFileSync(p).toString('base64');
const logo=b('/root/.claude/uploads/00f4818c-279a-5e81-bac7-b86cc8dd7a20/87d73521-image.jpg');
const fam1=b(D+'fam1.jpg'),fam2=b(D+'fam2.jpg'),boys=b(D+'boys.jpg');
const font=(n,pkg,sub,w,r)=>{const f=fs.readdirSync(D+pkg+'/package/files').find(f=>f.includes(`-${sub}-${w}-normal.woff2`));return `@font-face{font-family:${n};src:url(${b(D+pkg+'/package/files/'+f,'font/woff2')});unicode-range:${r}}`};
const css=['devanagari:U+0900-097F,U+200C-200D,U+25CC','latin:U+0000-00FF'].map(s=>{const [sub,r]=[s.split(':')[0],s.slice(s.indexOf(':')+1)];return font('M','modak',sub,400,r)+font('B','baloo-2',sub,700,r)}).join('');
const cl=x=>Math.max(0,Math.min(1,x)),ez=x=>1-Math.pow(1-cl(x),3),bk=x=>{x=cl(x)-1;return 1+2.70158*x*x*x+1.70158*x*x};
const rn=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const C=['#e6127a','#ffc400','#12a862','#0b8fd8','#7b2fbf','#ff6a13'];
const T=(y,size,f,fill,text,o=1,x=540,extra='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="${f}" font-size="${size}" fill="${fill}" opacity="${cl(o)}" ${extra}>${text}</text>`;
const OUT='style="paint-order:stroke;stroke:#fff;stroke-width:14px;stroke-linejoin:round"';
// gulal burst: soft cloud, ragged blob and flying specks
function burst(x,y,r,col,t,seed,op=1){const p=ez(t/.9);if(t<=0)return'';let o=`<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${r*1.45*p}" fill="url(#g${C.indexOf(col)})"/>`;
 let d='';for(let i=0;i<=36;i++){const a=i*Math.PI/18,q=r*p*(.42+.42*rn(seed+i%36));d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}
 o+=`<path d="${d}Z" fill="${col}" opacity=".55" filter="url(#rough)"/>`;
 for(let i=0;i<70;i++){const a=rn(seed+i*3)*6.283,q=r*(.6+1.1*rn(seed+i*5))*p,fall=Math.max(0,t-.5)*40*rn(seed+i*7);o+=`<circle cx="${x+Math.cos(a)*q}" cy="${y+Math.sin(a)*q+fall}" r="${2+rn(seed+i*11)**3*15}" fill="${col}" opacity=".85"/>`}
 return o+'</g>'}
const dust=(t,n=110)=>{let o='';for(let i=0;i<n;i++){const y=((rn(i+5)*2100-t*(40+rn(i)*90))%2000+2000)%2000-40;o+=`<circle cx="${rn(i+9)*1080+Math.sin(t+i)*18}" cy="${y}" r="${2+rn(i+2)*6}" fill="${C[i%6]}" opacity="${.3+rn(i+3)*.5}"/>`}return o};
const LG=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="${r+8}" fill="#fff"/><clipPath id="lg${r}"><circle r="${r}"/></clipPath><image href="${logo}" x="${-r}" y="${-r*405/387}" width="${2*r}" height="${2*r*405/387}" clip-path="url(#lg${r})"/></g>`;
const card=(img,w,h,cx,cy,rot,p)=>p<=0?'':`<g opacity="${cl(p*3)}" transform="translate(${cx} ${cy-(1-bk(p))*260}) rotate(${rot*bk(p)}) scale(${1.25-.25*ez(p)})"><rect x="${-w/2-18}" y="${-h/2-18}" width="${w+36}" height="${h+36}" rx="10" fill="#fff" filter="url(#sh)"/><image href="${img}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></g>`;
const bg=`<rect width="1080" height="1920" fill="#fff8ec"/>`;
const vf=(d,t)=>b(D+d+'/'+String(Math.max(1,Math.min(150,Math.floor(t*30)+1))).padStart(3,'0')+'.jpg');
function s1(t){let o=bg+burst(90,300,330,C[0],t+.5,11)+burst(1010,420,300,C[3],t+.4,41)+burst(60,1500,340,C[2],t+.3,71)+burst(1020,1620,360,C[1],t+.2,91);
 o+=card(vf('va',t),920,518,540,830,-2,cl((t-.3)/.6))+card(vf('vb',t),880,612,540,1450,2,cl((t-.7)/.6));
 o+=T(390,230,'M','#e6127a','होली',ez(t/.3+.3),540,OUT+` transform="translate(540 320) scale(${bk(t/.6)*.35+.65}) translate(-540 -320)"`)+T(492,66,'B','#4b1670','की हार्दिक शुभकामनाएँ',ez((t-.4)/.5),540,OUT);
 return o+LG(950,190,62,bk((t-.8)/.6))+dust(t)}
function sF(t){let o=bg+burst(90,300,330,C[0],t,11)+burst(1010,420,300,C[3],t-.15,41)+burst(60,1500,340,C[2],t-.3,71)+burst(1020,1620,360,C[1],t-.45,91);
 o+=card(fam1,920,636,525,880,-3,cl((t-.1)/.6))+card(fam2,760,530,600,1400,4,cl((t-.6)/.6));
 o+=T(390,230,'M','#e6127a','होली',ez(t/.3+.3),540,OUT+` transform="translate(540 320) scale(${bk(t/.6)*.35+.65}) translate(-540 -320)"`)+T(492,66,'B','#4b1670','की हार्दिक शुभकामनाएँ',ez((t-.4)/.5),540,OUT);
 return o+LG(930,1750,66,bk((t-.8)/.6))+dust(t)}
function s2(t){const z=1+ez(t/5)*.06;let o=bg+burst(80,560,360,C[1],t,201)+burst(1000,1330,380,C[0],t-.2,231)+burst(120,1640,260,C[3],t-.35,261);
 o+=`<clipPath id="bc"><rect x="150" y="421" width="780" height="1118" rx="14"/></clipPath><g transform="translate(0 ${(1-ez(t/.6))*140})"><rect x="132" y="403" width="816" height="1154" rx="30" fill="#fff" filter="url(#sh)"/><g clip-path="url(#bc)"><image href="${boys}" x="150" y="421" width="780" height="1118" transform="translate(150 1539) scale(${z}) translate(-150 -1539)"/></g></g>`;
 o+=T(300,150,'M','#ff6a13','रंग भी,',ez(t/.5),540,OUT)+T(1712,165,'M','#e6127a','आम भी!',ez((t-.8)/.4),540,OUT+` transform="translate(540 1650) scale(${.6+.4*bk((t-.8)/.6)}) translate(-540 -1650)"`);
 return o+LG(930,240,60)+dust(t+5)}
function s3(t){let o=bg+burst(0,120,330,C[0],t,301,.9)+burst(1080,150,300,C[1],t-.1,331,.9)+burst(0,1830,340,C[3],t-.2,361,.9)+burst(1080,1800,340,C[2],t-.3,391,.9);
 o+=LG(540,560,210,.85+.15*bk(t/.7))+T(960,150,'M','#e6127a','होली मुबारक!',ez((t-.2)/.5),540,OUT)
 +T(1110,58,'B','#3a1206','Order your Alphonso mangoes',ez((t-.5)/.5))+T(1190,46,'B','#7a4a10','Home delivery in Gulbarga',ez((t-.7)/.5))
 +`<g opacity="${ez((t-1)/.4)}"><rect x="290" y="1270" width="500" height="112" rx="56" fill="#e6127a"/>`+T(1347,58,'B','#fff','DM us to order')+`</g>`+T(1480,40,'B','#4b1670','@ladda.alphonso.mangoes',ez((t-1.2)/.4));
 return o+dust(t+10)}
// each new scene opens through a splash of gulal
function frame(t){const cuts=[[0,s1],[4.8,sF],[8.2,s2],[11.5,s3]];let i=cuts.length-1;while(cuts[i][0]>t)i--;let o=cuts[i][1](t-cuts[i][0]);
 const defs=C.map((c,i)=>`<radialGradient id="g${i}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".6" stop-color="${c}" stop-opacity=".28"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><defs>${defs}<filter id="rough" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="70"/></filter><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="18" flood-opacity=".3"/></filter></defs>${o}</svg>`}
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<style>${css}body{margin:0}</style><body><div style="font-family:M">होली a</div><div style="font-family:B">की a</div></body>`);await p.evaluate(async()=>{await document.fonts.ready});await p.waitForTimeout(400);
await p.evaluate(()=>{document.body.innerHTML='<div id="r"></div>'});
const shot=async(t,f)=>{await p.evaluate(async h=>{r.innerHTML=h;await Promise.all([...document.querySelectorAll('image')].map(i=>i.decode().catch(()=>0)))},frame(t));await p.screenshot({path:f,type:'jpeg',quality:92})};
const a=process.argv.slice(2);if(a.length){for(const t of a)await shot(+t,D+`v${t}.jpg`)}else{fs.mkdirSync(D+'f',{recursive:true});for(let i=0;i<450;i++)await shot(i/30,D+`f/${String(i).padStart(3,'0')}.jpg`)}
await br.close()})();
