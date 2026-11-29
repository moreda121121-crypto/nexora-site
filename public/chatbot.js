(function(){
var WA="201004483199",SITE="NEXORA",AI_URL="";
var $=function(s,r){return (r||document).querySelector(s)};
function norm(t){return String(t||"").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[^\u0600-\u06FFa-z0-9\s]/g," ").replace(/\s+/g," ").trim()}
function isAr(t){return /[\u0600-\u06FF]/.test(t)}
var K=[
{id:"hello",k:["hi","hello","hey","good morning","good evening","السلام","سلام","اهلا","مرحبا","هاي","صباح الخير","مساء الخير","ازيك","هلا"],
 en:"Hi! I'm the NEXORA assistant. I can tell you about our services and projects, or take your request and pass it to the team on WhatsApp. What do you need?",
 ar:"أهلاً بيك! أنا مساعد NEXORA. أقدر أعرّفك بخدماتنا ومشاريعنا، أو آخد طلبك وأوصله لفريقنا على واتساب. محتاج إيه؟"},
{id:"about",k:["about","who are you","what is nexora","company","nexora","مين انتم","مين انتو","عن الشركه","نيكسورا","شركتكم","تعريف","انتو مين"],
 en:"NEXORA is a software and tech-solutions company. We design and build websites, booking and CRM systems, online stores and mobile apps for clinics, workshops, travel agencies and growing businesses. Our line: Empowering Businesses Through Innovative Technology.",
 ar:"NEXORA شركة برمجة وحلول تقنية. بنعمل مواقع وأنظمة حجز وCRM ومتاجر إلكترونية وتطبيقات موبايل للعيادات والورش وشركات السياحة والشركات الناشئة. شعارنا: نمكّن الشركات بالتكنولوجيا المبتكرة."},
{id:"services",k:["services","what do you do","what do you offer","offer","solutions","خدمات","خدماتكم","بتعملوا ايه","تعملوا ايه","بتقدموا","تقدموا","ايه اللي عندكم"],
 en:"Our services:\n• Websites and e-commerce stores\n• Mobile apps (installable)\n• Booking systems and CRM\n• Management systems: auto service, clinics, travel agencies\n• Software development and IT consulting\n• API integrations\nTell me which one you need and I'll give details.",
 ar:"خدماتنا:\n• مواقع ومتاجر إلكترونية\n• تطبيقات موبايل (قابلة للتثبيت)\n• أنظمة حجز وCRM\n• أنظمة إدارة: ورش سيارات، عيادات، شركات سياحة\n• تطوير برمجيات واستشارات تقنية\n• ربط API\nقولي أنهي واحدة محتاجها وأفصلهالك.",
 chips:["Websites","E-commerce","Mobile apps","CRM","Projects"]},
{id:"web",k:["website","web site","landing page","web design","موقع","مواقع","صفحه هبوط","تصميم موقع","ويب سايت","موقع الكتروني"],
 en:"We build fast, modern business websites in Arabic and English, responsive on every screen, hosted and connected to your tools. See our live work: Dr. Aya Hussein Veterinary Clinic (drayaclinic.web.app) and the Jeep & American Car Service site (ibrahim-abdo-jeep.web.app).",
 ar:"بنعمل مواقع شركات سريعة وحديثة بالعربي والإنجليزي، متجاوبة مع كل الشاشات ومستضافة ومربوطة بأدواتك. شوف شغلنا: عيادة د. آية حسين البيطرية (drayaclinic.web.app) وموقع خدمة سيارات الجيب (ibrahim-abdo-jeep.web.app)."},
{id:"shop",k:["ecommerce","e commerce","store","shop","online shop","cart","checkout","متجر","متاجر","مغازه","تجاره الكترونيه","سله","شراء","بيع اونلاين","اونلاين ستور"],
 en:"We build online stores with a cart, checkout, local payment options (like InstaPay and Vodafone Cash, as in our clinic shop) and an admin dashboard to manage orders.",
 ar:"بنعمل متاجر إلكترونية فيها سلة وإتمام طلب وخيارات دفع محلية (زي إنستا باي وفودافون كاش زي متجر العيادة) ولوحة تحكم لإدارة الطلبات."},
{id:"app",k:["app","mobile app","android","ios","iphone","application","pwa","تطبيق","تطبيقات","موبايل ابب","اندرويد","ايفون","ابلكيشن","ابليكيشن"],
 en:"We build installable mobile apps for customers or staff. For example the clinic app and the workshop CRM install on the phone straight from the browser, with the logo and offline support. Store publishing (App Store / Google Play) has separate fees from Apple and Google.",
 ar:"بنعمل تطبيقات موبايل قابلة للتثبيت للعملاء أو الموظفين. مثلاً تطبيق العيادة ونظام الورشة بيتثبتوا على الموبايل من المتصفح باللوجو وبيشتغلوا بدون نت جزئياً. النشر على App Store وGoogle Play له رسوم منفصلة من أبل وجوجل."},
{id:"crm",k:["crm","customer management","customers system","erp","dashboard","admin panel","نظام ادارة","نظام عملاء","ادارة العملاء","سي ار ام","لوحه تحكم","داشبورد","نظام"],
 en:"We build custom CRM and management systems around your process: customers, invoices, inventory, reports and a dashboard. They can connect to your existing database.",
 ar:"بنعمل أنظمة CRM وإدارة مخصصة على حسب شغلك: عملاء وفواتير ومخزون وتقارير ولوحة تحكم. وممكن تتربط بقاعدة بياناتك الحالية."},
{id:"auto",k:["workshop","auto service","car service","garage","spare parts","maintenance center","ورشه","ورش","صيانه","قطع غيار","مركز صيانه","سيارات","عربيات","auto service manager"],
 en:"Auto Service Manager is our system for workshops and maintenance centers: jobs, spare parts and stock, customers and cars, invoices with PDF and printing, inventory search by name or code, deferred payments and settlement.",
 ar:"Auto Service Manager هو نظامنا للورش ومراكز الصيانة: شغل الصيانة وقطع الغيار والمخزون والعملاء والعربيات وفواتير PDF وطباعة وبحث في المخزون بالاسم أو الكود والدفع الآجل والتسوية."},
{id:"clinic",k:["clinic","patient","appointment","doctor","vet","veterinary","booking system","عياده","عيادات","مريض","حجز مواعيد","دكتور","بيطري","بيطريه","مواعيد"],
 en:"Our clinic system includes online appointment booking, patient and order records and a live admin dashboard, plus a website and installable app. See it live: Dr. Aya Hussein Veterinary Clinic, drayaclinic.web.app.",
 ar:"نظام العيادات عندنا فيه حجز مواعيد أونلاين وسجلات المرضى والطلبات ولوحة تحكم لحظية، مع موقع وتطبيق. شوفه شغال: عيادة د. آية حسين البيطرية drayaclinic.web.app."},
{id:"travel",k:["travel","travel agency","tour","flight booking","trip","سياحه","شركه سياحه","رحلات","سفر","حجز طيران","طيران"],
 en:"For travel agencies we build a website with booking requests plus a CRM to follow every client and trip.",
 ar:"لشركات السياحة بنعمل موقع بطلبات حجز مع CRM لمتابعة كل عميل ورحلة."},
{id:"api",k:["api","integration","integrate","connect","payment gateway","whatsapp integration","ربط","تكامل","بوابه دفع","ربط api"],
 en:"We connect your website or system to payment, messaging, accounting and other services through APIs.",
 ar:"بنربط موقعك أو نظامك بخدمات الدفع والمراسلة والمحاسبة وغيرها عن طريق الـAPI."},
{id:"projects",k:["projects","portfolio","examples","clients","previous work","work samples","مشاريع","مشاريعكم","اعمالكم","اعمال","نماذج","عملاء","امثله","شغلكم","سابقه اعمال"],
 en:"Some of our work:\n• Jeep & American Car Service (website): https://ibrahim-abdo-jeep.web.app\n• Aurelia Clinic (website): https://aurelia-clinic.web.app\n• Dr. Aya Hussein Veterinary Clinic (website + mobile app): https://drayaclinic.web.app\n• Egypt Tourists (travel booking platform) and its CRM\n• VIBES streetwear store and its CRM\n• VIBES Android app (Flutter, same backend as the store)\n• NEFERA cosmetics store (293 products, WhatsApp orders): https://nefera-store-eg.web.app\n• LOOM - Try the Look (fashion store, full outfits): https://loom-store-nexora.web.app\n• Nour Dental Studio (dental website): https://nour-dental-nexora.web.app\n• Lumen Haus (real estate website): https://lumen-haus-nexora.web.app\n• Solenne Residences (real estate website): https://solenne-nexora.web.app\n• ORA Cakes (bakery website): https://ora-cakes-nexora.web.app\n• Nocturne Perfumes (store): https://nocturne-nexora.web.app\n• Pear (art brand website): https://pear-brand-nexora.web.app\n• Melo Lip Care (beauty store): https://melo-nexora.web.app\n• Alevwerk Doner (restaurant website): https://alevwerk-nexora.web.app\n• Boom (electronics store): https://boom-nexora.web.app\nThe full list with previews is in the Our Clients section.",
 ar:"من شغلنا:\n• خدمة سيارات الجيب والأمريكي (موقع): https://ibrahim-abdo-jeep.web.app\n• Aurelia Clinic (موقع): https://aurelia-clinic.web.app\n• عيادة د. آية حسين البيطرية (موقع + تطبيق): https://drayaclinic.web.app\n• Egypt Tourists (منصة حجز رحلات) ونظام الـ CRM بتاعها\n• متجر VIBES للملابس ونظام الـ CRM بتاعه\n• تطبيق VIBES للأندرويد (Flutter، على نفس الـ backend بتاع المتجر)\n• متجر NEFERA لمستحضرات التجميل (293 منتج، الطلب على واتساب): https://nefera-store-eg.web.app\n• متجر LOOM - Try the Look للملابس (لوكات كاملة): https://loom-store-nexora.web.app\n• Nour Dental Studio (موقع أسنان): https://nour-dental-nexora.web.app\n• Lumen Haus (موقع عقارات): https://lumen-haus-nexora.web.app\n• Solenne Residences (موقع عقارات): https://solenne-nexora.web.app\n• ORA Cakes (موقع حلويات): https://ora-cakes-nexora.web.app\n• Nocturne (متجر عطور): https://nocturne-nexora.web.app\n• Pear (موقع براند فني): https://pear-brand-nexora.web.app\n• Melo (متجر عناية بالشفايف): https://melo-nexora.web.app\n• Alevwerk (موقع مطعم دونر): https://alevwerk-nexora.web.app\n• Boom (متجر إلكترونيات): https://boom-nexora.web.app\nالقائمة الكاملة مع المعاينات في قسم Our Clients."},
{id:"price",k:["price","cost","how much","pricing","quote","budget","package","سعر","اسعار","كام","بكام","تكلفه","تكلفة","ميزانيه","عرض سعر","باقه","باقات","كم"],
 en:"Pricing depends on what you need (pages, features, integrations), so we quote per project. Send me your request and the team will reply on WhatsApp with a quote.",
 ar:"السعر بيختلف حسب اللي محتاجه (صفحات ومميزات وربط)، فبنقدّم عرض سعر لكل مشروع. ابعتلي طلبك والفريق هيرد عليك على واتساب بعرض السعر.",
 lead:true},
{id:"time",k:["how long","delivery time","deadline","timeline","duration","how fast","مده","هتخلصوه امتى","امتى يخلص","وقت التسليم","كام يوم","هياخد وقت","تسليم","موعد"],
 en:"The timeline depends on the size of the project. A simple website is much faster than a full system. Tell me what you need and the team will give you a realistic date.",
 ar:"المدة بتعتمد على حجم المشروع. الموقع البسيط أسرع بكتير من نظام كامل. قولي محتاج إيه والفريق هيحدد لك ميعاد واقعي.",
 lead:true},
{id:"host",k:["hosting","domain","host","server","استضافه","دومين","سيرفر","نطاق"],
 en:"We deploy and host your project for you and can connect your own domain. Many of our projects run on fast, secure cloud hosting.",
 ar:"بننشر ونستضيف مشروعك ونقدر نربطه بدومين خاص بيك. معظم مشاريعنا شغالة على استضافة سحابية سريعة وآمنة."},
{id:"support",k:["support","maintenance","help","after sale","update","دعم","صيانه المواقع","مساعده","تحديث","تعديل","متابعه","ضمان"],
 en:"We stay available after launch for fixes and changes. Tell us what you need and we'll follow up on WhatsApp.",
 ar:"بنفضل متاحين بعد التسليم للتعديلات والإصلاحات. قولنا محتاج إيه وهنتابع معاك على واتساب."},
{id:"consult",k:["consulting","it consulting","software development","consultation","advice","استشاره","استشارات","تطوير برمجيات","استشاره تقنيه"],
 en:"Besides building, we offer IT consulting and custom software development: we help you choose the right system, plan it and build it.",
 ar:"غير البناء، بنقدّم استشارات تقنية وتطوير برمجيات مخصصة: بنساعدك تختار النظام المناسب ونخطط له وننفذه."},
{id:"contact",k:["contact","whatsapp","phone","call","number","email","reach","تواصل","واتساب","واتس","رقم","تليفون","اتصال","كلمني","ايميل","عنوان"],
 en:"You can reach NEXORA on WhatsApp: +20 10 04483199. Or give me your request here and I'll prepare the message for you.",
 ar:"تقدر تتواصل مع NEXORA على واتساب: 01004483199. أو اكتب طلبك هنا وأنا أجهزلك الرسالة.",
 wa:true},
{id:"human",k:["human","agent","person","talk to someone","real person","موظف","شخص","كلم حد","عايز اتكلم","مسؤول","بشري"],
 en:"Sure. I'll connect you with the NEXORA team on WhatsApp.",ar:"أكيد. هوصلك بفريق NEXORA على واتساب.",wa:true},
{id:"thanks",k:["thanks","thank you","thx","شكرا","شكرن","تسلم","ميرسي","جزاك","تمام"],
 en:"You're welcome! Anything else I can help with?",ar:"العفو! في حاجة تانية أقدر أساعدك فيها؟"},
{id:"bye",k:["bye","goodbye","see you","سلامه","مع السلامه","باي"],
 en:"Goodbye! We're here whenever you need us.",ar:"مع السلامة! إحنا موجودين وقت ما تحتاجنا."}
];
var LEAD_WORDS=["request","order","start","start project","i want","i need","need a","build me","quote","hire","اطلب","طلب","عايز","عاوز","محتاج","اريد","ابدا","ابدأ","نبدا","اعملي","اعمللي","ابغى"];
K.forEach(function(i){i.n=i.k.map(norm)});
var L=norm; var state={lang:"en",mode:"",lead:{},hist:[],msgs:[]};
var T={
 en:{ph:"Type your message...",hello:K[0].en,chips:["Services","Projects","Get a quote","Contact"],ask_name:"Great, let's prepare your request. What's your name?",ask_type:"Nice to meet you, {n}. What do you need?",types:["Website","E-commerce store","Mobile app","Clinic system","Workshop system","Travel agency system","CRM","Other"],ask_det:"Tell me a bit about your project (what it should do, your business, any deadline).",done:"Your request is ready. Tap the button to send it to the NEXORA team on WhatsApp. They will reply to you there.",send:"Send to NEXORA on WhatsApp",fb:"I'm not sure I got that. I can help with our services, projects, pricing, timelines or contact. Or send your request to the team on WhatsApp.",fbc:["Services","Projects","Get a quote","Talk to the team"],reset:"Restart",quote:"Get a quote",talk:"Talk to the team",waTitle:"Hello NEXORA, I'm {n}.\nI'm interested in: {t}\nDetails: {d}"},
 ar:{ph:"اكتب رسالتك...",hello:K[0].ar,chips:["الخدمات","المشاريع","اطلب عرض سعر","تواصل معنا"],ask_name:"تمام، نجهز طلبك. اسمك إيه؟",ask_type:"أهلاً {n}. محتاج إيه؟",types:["موقع","متجر إلكتروني","تطبيق موبايل","نظام عيادة","نظام ورشة","نظام شركة سياحة","CRM","حاجة تانية"],ask_det:"احكيلي شوية عن مشروعك (المطلوب منه إيه، نوع شغلك، أي ميعاد).",done:"طلبك جاهز. اضغط الزر لإرساله لفريق NEXORA على واتساب وهيردوا عليك هناك.",send:"ابعت لـ NEXORA على واتساب",fb:"مش متأكد فهمتك. أقدر أساعدك في الخدمات والمشاريع والأسعار والمواعيد والتواصل. أو ابعت طلبك للفريق على واتساب.",fbc:["الخدمات","المشاريع","اطلب عرض سعر","كلم الفريق"],reset:"ابدأ من جديد",quote:"اطلب عرض سعر",talk:"كلم الفريق",waTitle:"أهلاً NEXORA، أنا {n}.\nمهتم بـ: {t}\nالتفاصيل: {d}"}};
var chipMap={"services":"services","websites":"web","e-commerce":"shop","mobile apps":"app","crm":"crm","projects":"projects","contact":"contact","الخدمات":"services","المشاريع":"projects","تواصل معنا":"contact"};
var css=document.createElement("link");css.rel="stylesheet";css.href="chatbot.css";document.head.appendChild(css);
var btn=document.createElement("button");btn.id="nxb-btn";btn.setAttribute("aria-label","Chat");btn.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke-width="2.6"/></svg><span class="dot"></span>';
var box=document.createElement("div");box.id="nxb";box.innerHTML='<header><img src="img/tile.png" alt=""><div><b>NEXORA Assistant</b><small>Online</small></div><span class="sp"></span><button id="nxb-lang" title="Language">EN / ع</button><button id="nxb-rs" title="Restart">&#8635;</button><button id="nxb-x">&#10005;</button></header><div id="nxb-log"></div><form id="nxb-f" autocomplete="off"><input id="nxb-i" maxlength="400"><button type="submit" aria-label="Send">&#10148;</button></form>';
box.style.display="none";document.body.appendChild(btn);document.body.appendChild(box);
var log=$("#nxb-log"),inp=$("#nxb-i");
function tr(){return T[state.lang]}
function setLang(l){state.lang=l;box.dir=l=="ar"?"rtl":"ltr";inp.placeholder=tr().ph;$("#nxb header small").textContent=l=="ar"?"متاح الآن":"Online"}
function linkify(t){return t.replace(/(https?:\/\/[^\s)]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}
function esc(t){return t.replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function add(t,w){var d=document.createElement("div");d.className="nxm "+w;d.dir=isAr(t)?"rtl":"ltr";d.innerHTML=linkify(esc(t));log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function chips(a,fn){var c=document.createElement("div");c.className="nxc";a.forEach(function(x){var b=document.createElement("button");b.textContent=x;b.onclick=function(){c.remove();fn(x)};c.appendChild(b)});log.appendChild(c);log.scrollTop=log.scrollHeight}
function waLink(text){return "https://wa.me/"+WA+"?text="+encodeURIComponent(text)}
function waBtn(text,label){var a=document.createElement("a");a.className="nxw";a.href=waLink(text);a.target="_blank";a.rel="noopener";a.textContent=label;log.appendChild(a);log.scrollTop=log.scrollHeight}
function say(t,after,delay){var ty=document.createElement("div");ty.className="nxt";ty.innerHTML="<i></i><i></i><i></i>";log.appendChild(ty);log.scrollTop=log.scrollHeight;setTimeout(function(){ty.remove();add(t,"b");after&&after()},delay||Math.min(300+t.length*6,1100))}
function startLead(){state.mode="name";say(tr().ask_name)}
function mainChips(){chips(tr().chips,function(x){handle(x,true)})}
function finishLead(){var l=state.lead,txt=tr().waTitle.replace("{n}",l.name).replace("{t}",l.type).replace("{d}",l.det);state.mode="";say(tr().done,function(){waBtn(txt,tr().send)},500)}
function match(m){var best=null,bs=0,q=" "+L(m)+" ";K.forEach(function(it){var s=0;it.n.forEach(function(k){if(!k)return;var hit=k.length<=3?q.indexOf(" "+k+" ")>-1:q.indexOf(k)>-1;if(hit)s+=k.length+(q.indexOf(" "+k+" ")>-1?2:0)});if(s>bs){bs=s;best=it}});return bs>=3?best:null}
function askAI(m){var ty=document.createElement("div");ty.className="nxt";ty.innerHTML="<i></i><i></i><i></i>";log.appendChild(ty);log.scrollTop=log.scrollHeight;state.msgs.push({role:"user",content:m});var done=false;
 function fb(){if(done)return;done=true;ty.remove();state.msgs.pop();var it=match(m);if(it){var txt=it[state.lang]||it.en;add(txt,"b");state.msgs.push({role:"user",content:m},{role:"assistant",content:txt})}else{say(tr().fb,function(){chips(tr().fbc,function(x){handle(x,true)})})}}
 var to=setTimeout(fb,20000);
 fetch(AI_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:state.msgs.slice(-10)})}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){clearTimeout(to);if(done)return;if(!d||!d.reply)throw 0;done=true;ty.remove();var t=String(d.reply),q=/\[\[QUOTE\]\]/.test(t),w=/\[\[WA\]\]/.test(t);t=t.replace(/\[\[(QUOTE|WA)\]\]/g,"").trim();state.msgs.push({role:"assistant",content:t});add(t,"b");if(q)chips([tr().quote],function(){startLead()});if(w)waBtn(waLinkText(),state.lang=="ar"?"افتح واتساب":"Open WhatsApp")}).catch(function(){clearTimeout(to);fb()})}
function handle(m,fromChip){m=m.trim();if(!m)return;add(m,"u");state.hist.push(m);
 var ar=isAr(m);if(/[a-z]{2,}/i.test(m)||ar){var nl=ar?"ar":"en";if(nl!=state.lang)setLang(nl)}
 if(state.mode=="name"){state.lead.name=m.slice(0,60);state.mode="type";say(tr().ask_type.replace("{n}",state.lead.name),function(){chips(tr().types,function(x){state.lead.type=x;state.mode="det";add(x,"u");say(tr().ask_det)})});return}
 if(state.mode=="type"){state.lead.type=m;state.mode="det";say(tr().ask_det);return}
 if(state.mode=="det"){state.lead.det=m.slice(0,300);finishLead();return}
 var lc=chipMap[L(m)]||chipMap[m.toLowerCase()];var q=L(m);
 if(q==L(tr().quote)||q==L(tr().talk)||/^(get a quote|talk to the team)$/.test(q)||q=="اطلب عرض سعر"||q=="كلم الفريق"){startLead();return}
 if(AI_URL&&!lc&&!fromChip){askAI(m);return}
 var it=lc?K.filter(function(x){return x.id==lc})[0]:match(m);
 if(!it){var isLead=LEAD_WORDS.some(function(w){return q.indexOf(L(w))>-1});if(isLead){startLead();return}say(tr().fb,function(){chips(tr().fbc,function(x){handle(x,true)})});return}
 var txt=it[state.lang]||it.en;
 say(txt,function(){
  if(it.wa){waBtn(waLinkText(),state.lang=="ar"?"افتح واتساب":"Open WhatsApp")}
  if(it.lead){chips([tr().quote],function(){startLead()})}
  else if(it.chips){chips(it.chips,function(x){handle(x,true)})}
  else if(["web","shop","app","crm","auto","clinic","travel","api","consult"].indexOf(it.id)>-1){chips([tr().quote,state.lang=="ar"?"المشاريع":"Projects"],function(x){x==tr().quote?startLead():handle(x,true)})}
  else if(it.id=="hello"){mainChips()}
 })}
function waLinkText(){return state.lang=="ar"?"أهلاً NEXORA، عايز أعرف أكتر عن خدماتكم.":"Hello NEXORA, I'd like to know more about your services."}
function open(){box.style.display="flex";void box.offsetWidth;box.classList.add("o");if(!log.children.length){var l=(navigator.language||"en").indexOf("ar")==0?"ar":"en";setLang(l);say(tr().hello,mainChips,500)}setTimeout(function(){inp.focus()},300)}
function closeb(){box.classList.remove("o");setTimeout(function(){if(!box.classList.contains("o"))box.style.display="none"},320)}
function reset(){log.innerHTML="";state.mode="";state.lead={};say(tr().hello,mainChips,300)}
btn.onclick=function(){box.classList.contains("o")?closeb():open()};
$("#nxb-x").onclick=closeb;$("#nxb-rs").onclick=reset;
$("#nxb-lang").onclick=function(){setLang(state.lang=="en"?"ar":"en");reset()};
$("#nxb-f").onsubmit=function(e){e.preventDefault();var v=inp.value;inp.value="";handle(v)};
setLang("en");
window.nexoraChat={open:open};
if(/[?&]chat\b/.test(location.search))setTimeout(open,300);
})();
