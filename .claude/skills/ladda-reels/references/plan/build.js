const {chromium}=require('playwright');const {post,story}=require('./lib'),D=require('./data');
const O='/home/user/laddas-logo/PLAN/';
(async()=>{const x=await chromium.launch(),p=await x.newPage();let over=[];
const shot=async(h,w,ht,f)=>{await p.setViewportSize({width:w,height:ht});await p.setContent(h);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(z=>z.decode())]));
 if(await p.evaluate(()=>[...document.querySelectorAll('.col')].some(c=>c.scrollHeight>c.clientHeight+4||c.scrollWidth>c.clientWidth+4)))over.push(f);
 await p.screenshot({path:O+f,type:'jpeg',quality:93});};
for(const q of D.posts)for(let i=0;i<q.slides.length;i++)await shot(post(q.slides[i],i,q.slides.length),1080,1350,`posts/${q.date}-${q.name}-${i+1}.jpg`);
for(const s of D.stories)await shot(story(s),1080,1920,`stories/${s.date}-story.jpg`);
await x.close();console.log('overflow',over)})();
