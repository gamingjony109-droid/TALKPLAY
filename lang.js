(()=>{
const T=`আপনার নাম|Your name|आपका नाम|اسمك
ভিডিও চালু|Video on|वीडियो चालू|تشغيل الفيديو
নতুন রুম খুলুন|Create new room|नया रूम खोलें|إنشاء غرفة
বন্ধুর রুম কোড|Friend's room code|दोस्त का रूम कोड|رمز غرفة الصديق
রুমে ঢুকুন|Join room|रूम में जाएँ|دخول الغرفة
মাইক বন্ধ করুন|Mute mic|माइक बंद करें|كتم الميكروفون
মেসেজ লিখুন|Write a message|संदेश लिखें|اكتب رسالة
পাঠান|Send|भेजें|إرسال
সত্যি-সাহস রুম|Truth or Dare room|ट्रुथ ऐंड डेयर रूम|غرفة الصراحة أو التحدي
লুডু রুম|Ludo room|लूडो रूम|غرفة اللودو
ক্যারম রুম|Carrom room|कैरम रूम|غرفة الكيرم
স্পাই রুম|Spy room|स्पाई रूम|غرفة الجاسوس
দাবা রুম|Chess room|शतरंज रूम|غرفة الشطرنج
চোর-পুলিশ রুম|Thief-Police room|चोर-पुलिस रूम|غرفة الشرطة واللص
সত্যি|Truth|सच|صراحة
সাহস|Dare|साहस|تحدي
পরের জন|Next player|अगला खिलाड़ी|اللاعب التالي
ছক্কা চালুন|Roll dice|पासा फेंकें|ارم النرد
নতুন খেলা|New game|नया खेल|لعبة جديدة
নতুন রাউন্ড|New round|नया राउंड|جولة جديدة
ভোট শুরু|Start voting|वोट शुरू करें|ابدأ التصويت
চিরকুট দিন|Deal slips|पर्चियाँ बाँटें|وزّع الأوراق
আপনার চিরকুট|Your slip|आपकी पर्ची|ورقتك
আপনার বস্তু|Your item|आपकी वस्तु|غرضك
বাবু|King|राजा|الملك
পুলিশ|Police|पुलिस|الشرطي
চোর ধরো|Catch the thief|चोर पकड़ो|أمسك اللص
ডাকাত ধরো|Catch the robber|डाकू पकड़ो|أمسك قاطع الطريق
চোর|Thief|चोर|اللص
ডাকাত|Robber|डाकू|قاطع الطريق
১ বনাম ১|1 vs 1|1 बनाम 1|1 ضد 1
২ বনাম ২|2 vs 2|2 बनाम 2|2 ضد 2
সাদা বাকি|White left|सफ़ेद बाकी|الأبيض المتبقي
কালো বাকি|Black left|काले बाकी|الأسود المتبقي
সাদা|White|सफ़ेद|أبيض
কালো|Black|काला|أسود
লাল|Red|लाल|أحمر
সবুজ|Green|हरा|أخضر
হলুদ|Yellow|पीला|أصفر
নীল|Blue|नीला|أزرق
চাল|Turn|बारी|الدور
পেল|rolled|को मिला|حصل على
জিতেছে|won|जीत गया|فاز
জন|players|खिलाड़ी|لاعبين`.split('\n').map(l=>l.split('|')).concat(window.tpExtra||[]).sort((a,b)=>b[0].length-a[0].length);
let lang=0;try{lang=+localStorage.getItem('tpLang')||0}catch{}
const rules=T.map(r=>[new RegExp('(?<![\\u0980-\\u09FF])'+r[0]+'(?![\\u0980-\\u09FF])','g'),r]);
const tr=s=>lang?rules.reduce((x,[re,r])=>x.replace(re,r[lang]),s):s;
const memo=new WeakMap();
function node(n){if(n.parentElement&&n.parentElement.closest('#chatLog,script,style,#langBox'))return;let m=memo.get(n);if(!m||n.nodeValue!==m.out)m={src:n.nodeValue};m.out=tr(m.src);memo.set(n,m);if(n.nodeValue!==m.out)n.nodeValue=m.out}
function walk(e){if(e.nodeType===3)return node(e);if(e.nodeType!==1)return;if(e.placeholder!==undefined&&e.tagName==='INPUT'){if(!e.dataset.ph)e.dataset.ph=e.placeholder;e.placeholder=tr(e.dataset.ph)}e.childNodes.forEach(walk)}
const box=document.createElement('div');box.id='langBox';box.style.textAlign='center';
box.innerHTML='<select style="padding:8px;border-radius:10px"><option value="0">⚙️ বাংলা</option><option value="1">⚙️ English</option><option value="2">⚙️ हिन्दी</option><option value="3">⚙️ العربية</option></select>';
document.querySelector('main').prepend(box);
const sel=box.firstChild;sel.value=lang;sel.onchange=()=>{lang=+sel.value;try{localStorage.setItem('tpLang',lang)}catch{}walk(document.body)};
const plain=window.alert.bind(window);window.alert=s=>plain(tr(s));
new MutationObserver(ms=>ms.forEach(m=>m.type==='characterData'?node(m.target):m.addedNodes.forEach(walk))).observe(document.body,{childList:true,subtree:true,characterData:true});
walk(document.body);
})();
