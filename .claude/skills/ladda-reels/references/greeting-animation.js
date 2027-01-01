const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');
const b=(p,t)=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const C=__dirname+'/../car/fonts/',N=__dirname+'/';
const font=(n,p)=>`@font-face{font-family:${n};src:url(${b(p,'font/woff2')})}`;
let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
const stars=Array.from({length:46},()=>[rnd()*1080,rnd()*1300,2+rnd()*4,rnd()*6]);
const html=`<style>${font('E',C+'elsie-swash-caps.woff2')}${font('J',C+'jost.woff2')}${font('H',N+'jost.woff2')}${font('G',N+'great-vibes.woff2')}
body{margin:0;width:1080px;height:1350px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 50%,#FFFDF4 0,#FFF6D8 38%,#FFE58A 72%,#FFCF3F);color:#6E0F12}
div,svg,img{position:absolute}.c{left:0;width:1080px;text-align:center;white-space:nowrap}</style>
<svg id="bg" width="1080" height="1350"></svg>
<div id="logo" style="left:421px;top:22px;width:238px;height:238px;border-radius:50%;overflow:hidden;box-shadow:0 10px 26px #8a450055;background:#fff"><img src="${b(__dirname+'/owner-logo.jpg','image/jpeg')}" style="width:248.4px;left:-5px;top:-11px"></div>
<div class="c" id="tag" style="top:268px;font:italic 38px J">A new year. A new season. The same sweetness.</div>
<div id="hello" style="left:150px;top:350px;font:170px/1 G;color:#B5121B">Hello!</div>
<div id="d1" style="left:132px;top:515px;width:230px;text-align:center;font:330px/1 H">2</div>
<img id="mango" src="${b(N+'mango.png','image/png')}" style="left:345px;top:510px;width:250px;height:335px;object-fit:contain;filter:drop-shadow(0 18px 20px #8a450066)">
<div id="d2" style="left:570px;top:515px;width:390px;text-align:center;font:330px/1 H">27</div>
<div class="c" id="hny" style="top:915px"><div style="left:90px;top:22px;width:180px;height:3px;background:linear-gradient(90deg,transparent,#B5121B)"></div><div class="c" style="font:600 40px J;letter-spacing:8px;text-indent:8px">HAPPY NEW YEAR</div><div style="left:810px;top:22px;width:180px;height:3px;background:linear-gradient(90deg,#B5121B,transparent)"></div></div>
<div class="c" id="wish" style="top:1015px;font:italic 40px/1.4 J;white-space:normal">Here’s to good health, happy homes<br>and the sweetest summer ahead.</div>
<div class="c" id="foot" style="top:1262px;font:30px J;color:#6E0F12">@ladda.alphonso.mangoes · Gulbarga</div>`;
(async()=>{const x=await chromium.launch(),p=await x.newPage({viewport:{width:1080,height:1350}});
await p.setContent(html);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
await p.evaluate(stars=>{window.stars=stars;window.frame=t=>{
 const cl=v=>Math.max(0,Math.min(1,v)),e=v=>1-Math.pow(1-cl(v),3);
 const show=(id,a,dy=30)=>{const k=e((t-a)/.6),el=document.getElementById(id);el.style.opacity=k;el.style.transform=`translateY(${(1-k)*dy}px)`};
 show('tag',.2);show('hello',.6);show('d1',1,60);show('d2',1.15,60);show('hny',2.1);show('wish',2.6);
 const k=cl((t-1.4)/.7),s=k<=0?0:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2),m=document.getElementById('mango');
 m.style.opacity=cl(k*3);m.style.transform=`scale(${s}) rotate(${(1-k)*-25+(t>2.1?Math.sin((t-2.1)*2.4)*2.5:0)}deg)`;
 let g='';for(let i=1;i<6;i++)g+=`<circle cx="90" cy="1330" r="${i*45}" fill="none" stroke="#E8A91F" opacity=".3" stroke-width="2"/><circle cx="1000" cy="1330" r="${i*45}" fill="none" stroke="#E8A91F" opacity=".3" stroke-width="2"/>`;
 for(const [x,y,r,ph] of window.stars){const o=.15+.75*Math.pow(.5+.5*Math.sin(t*3+ph*3),3);g+=`<path d="M${x} ${y-r*2}Q${x} ${y} ${x+r*2} ${y}Q${x} ${y} ${x} ${y+r*2}Q${x} ${y} ${x-r*2} ${y}Q${x} ${y} ${x} ${y-r*2}Z" fill="#E8A91F" opacity="${o}"/>`}
 for(const [cx,cy,start,col] of [[150,190,.8,'#B5121B'],[925,230,1.7,'#fff'],[960,420,3,'#B5121B'],[120,860,3.6,'#fff'],[170,200,4.6,'#fff'],[930,190,5.1,'#B5121B']]){const q=(t-start)/1.2;if(q<0||q>1)continue;
  for(let i=0;i<20;i++){const a=i/20*6.283,R=20+95*e(q),L=R*.45;g+=`<line x1="${cx+Math.cos(a)*(R-L*(1-q))}" y1="${cy+Math.sin(a)*(R-L*(1-q))}" x2="${cx+Math.cos(a)*R}" y2="${cy+Math.sin(a)*R}" stroke="${col==='#fff'?'#E8A91F':col}" stroke-width="3" stroke-linecap="round" opacity="${1-q*q}"/>`}}
 document.getElementById('bg').innerHTML=g;}},stars);
fs.mkdirSync(N+'f',{recursive:true});
for(let i=0;i<210;i++){await p.evaluate(t=>window.frame(t),i/30);await p.screenshot({path:N+`f/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:95});}
await x.close()})();
