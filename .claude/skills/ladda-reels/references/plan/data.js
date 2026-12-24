const P=(date,name,cap,slides,note='')=>({date,name,cap,slides,note});
const tag='#AlphonsoMango #Hapus #Gulbarga #Kalaburagi #LaddasMangoes';
exports.posts=[
P('2027-01-05','7th-season',`Saat saal, ek hi vaada. Ratnagiri aur Devgad ka Alphonso, aapke ghar tak. Season February se.`,[
 {theme:'maroon',k:'Our journey',big:'7',h1:'Saatvan',h2:'season',sub:'Swipe kijiye'},
 {k:'Saat saal se',h1:'Ek hi',h2:'vaada',photo:'grass',pos:'75% 50%',sub:'Ratnagiri · Devgad Alphonso'},
 {theme:'mango',k:'Shukriya',h1:'Aapke',h2:'bharose ka',sub:'Season February se. Follow kijiye!'}]),
P('2027-01-12','sankranti',`Makar Sankranti ki shubhkamnayein! Til-gud khaiye, meetha boliye. Aur aam ka intezaar bas thoda sa aur.`,[
 {theme:'mango',k:'Makar Sankranti',h1:'Meetha khaiye,',h2:'meetha boliye',sub:'Aapke poore parivaar ko shubhkamnayein<br>Aam ka season February se'}],'Check the festival date in your panchanga (14 or 15 January).'),
P('2027-01-19','how-to-cut',`Alphonso kaatne ka sabse sundar tareeka. Save kar lijiye, season mein kaam aayega.`,[
 {k:'Save this',h1:'Aam kaise',h2:'kaatein?',sub:'4 aasaan step · swipe'},
 {theme:'mango',k:'Step 1',big:'1',h1:'Gutli ke saath',h2:'do cheek kaatein'},
 {k:'Step 2',big:'2',h1:'Guude par',h2:'jaali banayein',sub:'Chhilka mat kaatiye'},
 {theme:'mango',k:'Step 3',big:'3',h1:'Peeche se',h2:'dabayein',sub:'Cubes khil jayenge'},
 {theme:'maroon',k:'Step 4',big:'4',h1:'Chamach lijiye,',h2:'maza lijiye',sub:'Dhyaan se: chaaku bachchon se door'}]),
P('2027-01-26','republic-day',`Gantantra Diwas ki shubhkamnayein, hamare poore Ladda's parivaar ki taraf se.`,[
 {k:'26 January',h1:'Gantantra',h2:'Diwas',list:['ki shubhkamnayein'],sub:'Desh ki mitti, desh ka swaad'}]),
P('2027-02-02','season-open',`Intezaar khatam! Season ke pehle Alphonso aa gaye. Order ke liye WhatsApp: 80731 20480 / 81239 93206`,[
 {k:'Season 2027',h1:'Intezaar',h2:'khatam!',photo:'close',sub:'Pehle dabbe aa gaye'},
 {theme:'maroon',k:'Ghar tak delivery',h1:'Order on',h2:'WhatsApp',list:['80731 20480','81239 93206'],sub:'Gulbarga mein home delivery'}],'Post ONLY after the first boxes have arrived. Check both numbers. The photo is a stock photo, so never call it your own stock.'),
P('2027-02-09','storage-tips',`Aam ghar aa gaya? Aise rakhiye. Save kar lijiye.`,[
 {theme:'mango',k:'Save this',h1:'Aam ko kaise',h2:'rakhein?',sub:'Swipe kijiye'},
 {k:'Kachcha aam',h1:'Fridge mein',h2:'nahi',sub:'Room temperature par pakne dijiye'},
 {k:'Jagah',h1:'Hawadaar aur',h2:'chhaon wali',sub:'Ek ke upar ek dabaa kar mat rakhiye'},
 {theme:'maroon',k:'Paka hua aam',h1:'Khushboo aaye,',h2:'ab khaiye',sub:'Paka aam kuch din fridge mein rakh sakte hain'}]),
P('2027-02-16','gifting',`Is baar tohfe mein meetha nahi, aam dijiye. Gift box ke liye WhatsApp kijiye: 80731 20480 / 81239 93206`,[
 {theme:'maroon',k:'Gifting',h1:'Tohfa jo',h2:'yaad rahe',sub:'Parivaar, dost aur business partners ke liye'},
 {k:'Aap bataiye',h1:'Kise bhejna',h2:'hai aam?',list:['Mummy-Papa','Behen ke ghar','Office team','Khaas mehmaan'],sub:'WhatsApp: 80731 20480 / 81239 93206'}],'Post only if you are taking gift orders.'),
P('2027-02-23','aam-treats',`Ek aam, kitne maze! Aapka favourite kaunsa? Comment mein bataiye.`,[
 {k:'Ek aam',h1:'Kitne saare',h2:'maze',photo:'desserts',sub:'Aapka favourite kaunsa?'},
 {theme:'mango',k:'Comment karein',h1:'Aap kis',h2:'team mein?',list:['Aamras','Mango shake','Ice cream','Seedha kaat ke'],sub:'Apna jawab comment mein likhiye'}])];
exports.tag=tag;
// reels: date,title,length,cover,hook,lines(voice),shots,caption,note
const R=(date,title,len,cover,lines,shots,cap,note='')=>({date,title,len,cover,lines,shots,cap,note});
exports.reels=[
R('2027-01-08','Saat saal, ek hi vaada','15s','7th season',['Saat saal... ek hi vaada.','Ratnagiri aur Devgad ka Alphonso.','Gulbarga mein, aapke ghar tak.','Season February se. Follow kijiye!'],['Your best cut close-up','Box shot, slow push in','Your branch board or delivery hand-over','Name and "February se" in text'],'Saat saal ka bharosa. Season February se.'),
R('2027-01-15','Awaaz on karo','12s','Sunke dekho',['(no voice for 6 seconds: real knife sound)','Yeh awaaz... yaad aayi?','Bas thoda sa intezaar.'],['Knife through mango, very close','Scoring the grid','Turning the cheek out','Cubes falling into a bowl'],'Headphones lagaiye. Aam ka season paas hai.','Use real sound from your own clips; no music over the cut.'),
R('2027-01-22','Cubes ya aamras?','18s','Team Cubes ya Aamras?',['Ek sawaal... ghar mein jhagda ho jayega.','Team cubes?','Ya team aamras?','Comment mein bataiye!'],['Two hands holding a bowl each','Cubes close-up','Aamras pour, slow','Split screen with both names'],'Aap kis team mein? Comment karein.','Needs a fresh aamras-pour clip.'),
R('2027-01-29','Dabba kholte hue','15s','Dabba khula!',['Ruko... pehle dekho.','Jab dabba khulta hai...','...toh poora ghar mehakta hai.','February se. Follow kijiye!'],['Closed box on a table','Hands lifting the lid','Paper pulled back, mangoes revealed','One mango held up to the light'],'Woh pehli khushboo. Season February se.','Use last season box clips; do not call them this season.'),
R('2027-02-05','Pehle dabbe aa gaye','15s','Aa gaye!',['Jiska intezaar tha...','...woh aa gaya!','Season ke pehle Alphonso.','Order WhatsApp par. Number caption mein.'],['Boxes being unloaded','Opening the first box','First cut','Your face or your team, smiling'],'Pehle dabbe aa gaye! WhatsApp: 80731 20480 / 81239 93206','Film when the first boxes arrive. Move the date if they are late.'),
R('2027-02-12','Aap tak pahunchne se pehle','20s','Behind the scenes',['Aapke ghar aane se pehle...','...har aam ko dekha jata hai.','Ek... ek... karke.','Phir pyaar se pack.','Ladda’s se.'],['Sorting by hand','Rejecting one, keeping one','Wrapping in paper','Box closed and labelled'],'Har dabbe ke peeche ki mehnat.','Show only what you really do.'),
R('2027-02-19','Season ka pehla aam','20s','Pehla aam kisko?',['Ghar mein season ka pehla aam...','...kisko milta hai?','Dadi ko? Bachchon ko?','Aapke ghar mein kaun jeet-ta hai?'],['Cut mango placed on the table','Hands reaching for it','First bite reaction','Everyone laughing'],'Aapke ghar pehla aam kisko milta hai?','Film your family, with their permission.'),
R('2027-02-26','Aam wala tohfa','15s','Gift a box',['Mithai toh sab bhejte hain...','...is baar kuch khaas bhejo.','Alphonso ka dabba.','WhatsApp kijiye.'],['Mithai box pushed aside','Mango box slid in','Ribbon tied','Box handed over at a door'],'Tohfe mein aam dijiye. WhatsApp: 80731 20480 / 81239 93206','Ribbon and hand-over clips need to be filmed.')];
// stories: date, theme, kicker, line1, line2, sticker to add
const S=(d,t,k,h1,h2,st)=>({date:d,theme:t,k,h1,h2,st});
exports.stories=[
S('2026-12-26','mango','Quick poll','Cubes ya','aamras?','Poll: Cubes / Aamras'),
S('2026-12-28','cream','Stay tuned','Kal kuch','aa raha hai','Countdown: tomorrow 7 PM'),
S('2026-12-30','maroon','Naya post','Dekha','aapne?','Share the 29 Dec post to this story'),
S('2027-01-02','cream','Aap bataiye','Pichhle saal ka','best moment?','Question box'),
S('2027-01-04','mango','Guess kijiye','Kitne season','ho gaye?','Quiz: 5 / 6 / 7 (correct: 7)'),
S('2027-01-06','cream','Coming Friday','Ek kahani,','saat saal ki','Countdown: Friday 7 PM'),
S('2027-01-09','maroon','Dil se','Shukriya,','purane customers','Question box: kab se saath hain?'),
S('2027-01-11','cream','This or that','Ratnagiri ya','Devgad?','Poll: Ratnagiri / Devgad'),
S('2027-01-13','mango','Intezaar meter','Kitna miss','kar rahe ho?','Emoji slider'),
S('2027-01-16','cream','Save kijiye','Aam kaatne ka','tareeka aa raha','Reminder: Tuesday post'),
S('2027-01-18','maroon','Quiz','Alphonso ka','doosra naam?','Quiz: Hapus / Kesar / Totapuri (correct: Hapus)'),
S('2027-01-20','mango','Aap bataiye','Aam ke saath','puri ya roti?','Poll: Puri / Roti'),
S('2027-01-23','cream','Family wala sawaal','Sabse bada aam','lover kaun?','Question box'),
S('2027-01-25','mango','Kal','Gantantra','Diwas','Countdown: tomorrow'),
S('2027-01-27','cream','Season paas hai','Ready ho','aap?','Poll: Haan! / Bahut zyada'),
S('2027-01-30','maroon','Bas kuch din','February','aa raha hai','Countdown: 1 February'),
S('2027-02-01','mango','Season 2027','Aam ka mahina','shuru','Emoji slider'),
S('2027-02-03','cream','Aapka order','Kitne dozen','is baar?','Poll: 1 / 2 ya zyada'),
S('2027-02-06','maroon','Order','WhatsApp','kijiye','Link sticker to your WhatsApp group (only after boxes arrive)'),
S('2027-02-08','cream','Tip kal','Aam ko','kahan rakhein?','Poll: Fridge / Bahar'),
S('2027-02-10','mango','Feedback','Pehla dabba','kaisa laga?','Question box'),
S('2027-02-13','maroon','Weekend','Ghar par','aamras day','Ask customers to tag you in photos'),
S('2027-02-15','cream','Gifting','Kise bhejenge','aam?','Question box'),
S('2027-02-17','mango','Delivery day','Aaj kis area','mein hain?','Add the area name as text'),
S('2027-02-20','cream','Customer love','Aapke ghar','se','Re-share customer photos, with permission'),
S('2027-02-22','maroon','Quiz','Aam ka','raja kaun?','Quiz: Alphonso / Banganapalli (correct: Alphonso)'),
S('2027-02-24','mango','Aap bataiye','Aapka favourite','aam dessert?','Question box'),
S('2027-02-27','cream','Aage kya','Holi aur Ugadi','aa rahe hain','Poll: Box book karna hai? Haan / Baad mein')];
