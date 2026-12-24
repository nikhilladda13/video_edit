const {chromium}=require('playwright'),D=require('./data');
const day=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});
const cal=[
 {date:'2026-12-29',type:'Carousel',name:'Alphonso, naam hi kaafi hai',files:'2026-12-29-launch-1 to 4'},
 {date:'2027-01-01',type:'Reel',name:'Season jald aa raha hai',files:'Ready (sent earlier)'},
 ...D.posts.map(p=>({date:p.date,type:p.slides.length>1?'Carousel':'Post',name:p.slides.filter(s=>s.h1)[p.slides.length>1&&p.slides[0].big?1:0].h1+' '+(p.slides[p.slides.length>1&&p.slides[0].big?1:0].h2||''),files:`${p.date}-${p.name}`})),
 ...D.reels.map(r=>({date:r.date,type:'Reel',name:r.title,files:'Script below'}))].sort((a,b)=>a.date<b.date?-1:1);
const caps=[{date:'2026-12-29',cap:'Alphonso, naam hi kaafi hai. Aamras-puri ke din aane wale hain. Season February se. Follow kijiye!'},{date:'2027-01-01',cap:'Use the caption sent with the reel.'},...D.posts];
const h=`<style>@page{size:A4;margin:14mm}body{font:11.5pt/1.45 sans-serif;color:#2a1a12}h1{color:#7A1012;font-size:21pt;margin:0 0 4px}h2{color:#7A1012;border-bottom:2px solid #D9A93A;padding-bottom:3px;margin-top:22px;break-after:avoid}h3{color:#2E5A1E;margin:14px 0 4px}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #e5d8b8;padding:5px 6px;text-align:left;vertical-align:top}.box{break-inside:avoid;margin-bottom:10px}.n{color:#7A1012}ul{margin:4px 0;padding-left:18px}</style>
<h1>Ladda's Alphonso Mangoes: content plan</h1><div>29 December 2026 to 28 February 2027. Posts Tuesday, reels Friday, around 7 PM. Stories Monday, Wednesday, Saturday.</div>
<h2>Calendar</h2><table><tr><th>Date</th><th>Type</th><th>What</th><th>File</th></tr>${cal.map(c=>`<tr><td>${day(c.date)}</td><td>${c.type}</td><td>${c.name}</td><td>${c.files}</td></tr>`).join('')}</table>
<h2>Before you post</h2><ul><li>Season, order and delivery posts, stories and reels from 1 February go out only once your boxes have really arrived. Move them later if needed.</li><li>Check both WhatsApp numbers and the festival dates.</li><li>Photos in posts are iStock photos. Do not call them your own stock.</li><li>Do not claim certificates until you hold current copies.</li></ul>
<h2>Post captions</h2>${caps.map(p=>`<div class=box><h3>${day(p.date)}</h3>${p.cap}<br>${D.tag}${p.note?`<br><i class=n>Note: ${p.note}</i>`:''}</div>`).join('')}
<h2>Reel scripts</h2>${D.reels.map(r=>`<div class=box><h3>${day(r.date)}: ${r.title} (${r.len})</h3><b>Cover text:</b> ${r.cover}<br><b>Voice and on-screen text:</b><ul>${r.lines.map(l=>`<li>${l}</li>`).join('')}</ul><b>Shots to film, in order:</b> ${r.shots.join('; ')}.<br><b>Caption:</b> ${r.cap} ${D.tag}${r.note?`<br><i class=n>Note: ${r.note}</i>`:''}</div>`).join('')}
<h2>Stories</h2><table><tr><th>Date</th><th>Card says</th><th>Add this sticker or action</th></tr>${D.stories.map(s=>`<tr><td>${day(s.date)}</td><td>${s.h1} ${s.h2}</td><td>${s.st}</td></tr>`).join('')}</table>
<h2>Filming list (vertical, daylight, 5 to 8 seconds each shot)</h2><ul>${D.reels.map(r=>`<li><b>${r.title}:</b> ${r.shots.join('; ')}</li>`).join('')}</ul>`;
(async()=>{const x=await chromium.launch(),p=await x.newPage();await p.setContent(h);await p.pdf({path:'/home/user/laddas-logo/PLAN/Laddas-content-plan.pdf',format:'A4',preferCSSPageSize:true,printBackground:true});await x.close()})();
