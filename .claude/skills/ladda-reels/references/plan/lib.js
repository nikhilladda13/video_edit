const fs=require('fs');
const F=__dirname+'/../car/fonts/';
const b=(p,t='image/jpeg')=>`data:${t};base64,`+fs.readFileSync(p).toString('base64');
const C={cr:'#FBF6EA',rd:'#7A1012',gr:'#2E5A1E',gd:'#D9A93A',gk:'#8a6a1f',mg:'#FFE7A8',wh:'#fff'};
const themes={cream:{bg:C.cr,k:C.gk,h1:C.rd,h2:C.gr,s:C.gr},maroon:{bg:C.rd,k:'#f0c96a',h1:C.cr,h2:'#FFC629',s:C.cr},mango:{bg:C.mg,k:C.gk,h1:C.gr,h2:C.rd,s:C.gr}};
const css=(w,h,bg)=>`<style>@font-face{font-family:E;src:url(${b(F+'elsie-swash-caps.woff2','font/woff2')})}@font-face{font-family:J;src:url(${b(F+'jost.woff2','font/woff2')})}*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden;position:relative;background:${bg};font-family:J;text-align:center}.f{position:absolute;inset:30px;border:2px solid ${C.gd};border-radius:28px}.col{position:absolute;left:90px;right:90px;display:flex;flex-direction:column;align-items:center;justify-content:center}.k{font:27px J;letter-spacing:10px;text-transform:uppercase}.h{font:96px/1.14 E}.h2{font:76px/1.15 E;margin-bottom:8px}.s{font:36px/1.45 J;margin-top:22px}.br{position:absolute;left:0;right:0;font:24px J;letter-spacing:8px}</style>`;
const leaf=(x,y,r,len,fill,rib)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C${len*.22} ${len*.2} ${len*.2} ${len*.68} 0 ${len}C${-len*.2} ${len*.68} ${-len*.22} ${len*.2} 0 0Z" fill="${fill}"/><path d="M0 4C3 ${len*.35} 2 ${len*.7} 0 ${len-8}" stroke="${rib}" stroke-width="2" fill="none"/></g>`;
// a mango-leaf toran hung across the top
function toran(){let o='';const yy=x=>46+Math.sin(((x-46)%247)/247*Math.PI)*30;
 for(let x=66,i=0;x<=1014;x+=43,i++){o+=leaf(x,yy(x),(i%2?-7:7),i%2?104:128,i%2?'#4f7a2f':'#2E5A1E','#c9d99a')+`<circle cx="${x+21}" cy="${yy(x+21)+6}" r="8" fill="#E8A91F"/>`;}
 let d='M46 46';for(let x=46;x<=1034;x+=13)d+=`L${x} ${yy(x)}`;
 return `<svg width="1080" height="260" style="position:absolute;left:0;top:0"><path d="${d}" stroke="${C.gd}" stroke-width="4" fill="none"/>${o}</svg>`;}
const arch=(y,h,c)=>`<svg width="1080" height="${y+h+10}" style="position:absolute;left:0;top:0"><path d="M130 ${y+h}V${y+410}A410 410 0 0 1 950 ${y+410}V${y+h}Z" fill="none" stroke="${C.gd}" stroke-width="2"/><path d="M148 ${y+h-18}V${y+410}A392 392 0 0 1 932 ${y+410}V${y+h-18}Z" fill="${c}" stroke="${C.gd}66" stroke-width="1.5"/></svg>`;
// slide: {theme,k,h1,h2,photo,fit,list,big,sub}
function post(o,i,n){const t=themes[o.theme||'cream'];
 const head=`<div class=k style="color:${t.k}">${o.k}</div><div class=h style="color:${t.h1};margin-top:18px">${o.h1}</div>${o.h2?`<div class=h2 style="color:${t.h2}">${o.h2}</div>`:''}`;
 let body;
 if(o.photo) body=`<div class=col style="top:60px;height:310px">${head}</div><div style="position:absolute;left:100px;top:390px;width:880px;height:690px;border:12px solid #fff;border-radius:200px 200px 28px 28px;background:#fff;overflow:hidden;box-shadow:0 28px 55px #3a200030"><img src="${b(__dirname+'/img/'+o.photo+'.jpg')}" style="width:100%;height:100%;object-fit:${o.fit||'cover'};object-position:${o.pos||'50% 50%'}"></div><div class=col style="top:1095px;height:100px"><div class=s style="color:${t.s};margin:0">${o.sub||''}</div></div>`;
 else body=toran()+arch(225,930,t.bg===C.rd?'#ffffff0a':'#ffffff66')+`<div class=col style="top:330px;height:790px;left:160px;right:160px">${o.big?`<div style="font:200px/1 E;color:${t.h2};margin-bottom:6px">${o.big}</div>`:''}${head}<div style="width:150px;height:3px;background:${C.gd};margin-top:34px"></div>${o.list?`<div style="margin-top:30px">${o.list.map(x=>`<div class=s style="color:${t.s};font-size:40px">${x}</div>`).join('')}</div>`:''}${o.sub?`<div class=s style="color:${t.s};margin-top:34px">${o.sub}</div>`:''}</div>`;
 const dots=n>1?`<div style="position:absolute;left:0;right:0;top:1265px;display:flex;justify-content:center;gap:14px">${Array.from({length:n},(_,j)=>`<i style="width:${j==i?44:14}px;height:14px;border-radius:7px;background:${j==i?t.h1:C.gd+'88'}"></i>`).join('')}</div>`:'';
 return css(1080,1350,t.bg)+`<div class=f></div>${body}<div class=br style="top:1208px;color:${t.k}">LADDA’S · ALPHONSO MANGOES</div>${dots}`;}
function story(o){const t=themes[o.theme];
 return css(1080,1920,t.bg)+`<div class=f></div>`+toran()+arch(300,860,t.bg===C.rd?'#ffffff0a':'#ffffff66')+`<div class=col style="top:430px;height:680px;left:165px;right:165px"><div class=k style="color:${t.k}">${o.k}</div><div class=h style="color:${t.h1};margin-top:40px;font-size:96px">${o.h1}</div><div class=h2 style="color:${t.h2};font-size:76px">${o.h2}</div><div style="width:150px;height:3px;background:${C.gd};margin-top:40px"></div></div><div class=br style="top:1770px;color:${t.k}">LADDA’S · ALPHONSO MANGOES</div>`;}
module.exports={post,story};
