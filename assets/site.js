const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const params=new URLSearchParams(location.search);
const en=params.get('lang')==='en', t=(fa,eng)=>en?eng:fa, lang=t('fa','en');
const single=document.body.hasAttribute('data-single');
const sim=single?params.has('sim'):document.body.dataset.page==='sim';
const dir=t('rtl','ltr');
document.documentElement.dir=dir;
document.documentElement.lang=lang;
document.title='LUMORA | '+(sim?t('شبیه‌ساز انرژی','Power simulator'):'Stay Powered. Stay Free.');
if(en) $('meta[name=description]').content='Explore five LUMORA energy storage concepts and simulate runtime for your devices.';
function url(toSim=false,i=-1,hash='',english=en) {
  const q=new URLSearchParams();
  if(english) q.set('lang','en');
  if(i>=0) q.set('model',models[i].name);
  if(single&&toSim) q.set('sim','1');
  return (single?location.pathname.split('/').pop():toSim?'PowerStation-FA.html':'index.html')+(q.size?'?'+q:'')+hash;
}
const arrow='<svg class="arrow" viewBox="0 0 24 24"><path d="M3 12h17M13 5l7 7-7 7"/></svg>';
const bolt='<svg viewBox="0 0 24 24"><path d="M14 2 4 14h7l-1 8 10-13h-7z"/></svg>';
const globe='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>';
const logo=`<a class="brand" dir="ltr" href="${url()}"><img src="assets/mark.svg" alt="">LUMORA</a>`;
const nav=[['products','محصولات','Products'],['tech','فناوری','Technology'],['compare','مقایسه','Compare'],['sim','شبیه‌ساز','Simulator'],['about','درباره لومورا','About']];
const invest=t('سرمایه‌گذاری','Invest');
const target=t('مشخصات، اهداف اولیه طراحی‌اند و هنوز با آزمون فیزیکی تأیید نشده‌اند. تصاویر، رندر مفهومی هستند.','Specifications are preliminary design targets pending physical testing. Images are concept renders.');
const solar=t('پنل خورشیدی همراه دستگاه ارائه نمی‌شود. پنل سازگار را باید جداگانه تهیه کرد.','Solar panels are not included. A compatible panel must be purchased separately.');
const simLabel=t('شبیه‌ساز مصرف','Power simulator');
const simLink=i=>`<a class="btn" href="${url(true,i)}">${bolt} ${simLabel}</a>`;
const picture=m=>`<img class="unit" src="assets/${m.name}.webp" alt="LUMORA ${m.name}">`;
const header=`<header><div class="wrap bar" dir="ltr">${logo}
<nav dir="${dir}" id="nav">${nav.map(([id,fa,eng])=>`<a href="${id==='sim'?url(true):sim?url(false,-1,'#'+id):'#'+id}">${t(fa,eng)}</a>`).join('')}</nav>
<div class="tools"><a class="language" id="language" href="${url(sim,models.findIndex(m=>m.name===params.get('model')),location.hash,!en)}">${globe} ${t('EN','فارسی')}</a>
<a class="invest" dir="${dir}" href="${sim?url(false,-1,'#invest'):'#invest'}">${invest} ${arrow}</a>
<button id="menu" aria-label="${t('منو','Menu')}" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button></div></div></header>`;
const footer=`<footer><div class="wrap"><div class="foot">${logo}<span dir="ltr">Stay Powered. Stay Free.</span></div><p>${target} ${solar}</p></div></footer>`;
const features=[
 ['M3 6h16v12H3zM22 10v4M7 10v4M11 10v4M15 10v4','باتری لیتیوم آهن فسفات','LiFePO₄ battery','سلول‌های LFP برای ذخیره انرژی در هر پنج مدل در نظر گرفته شده‌اند.','All five concepts use lithium iron phosphate as their proposed cell chemistry.'],
 ['M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6','مدیریت باتری','Battery management','سامانه مدیریت باتری برای پایش دما، جریان و ولتاژ سلول‌ها طراحی می‌شود.','A battery management system monitors cell voltage, current and temperature.'],
 ['M2 12q5-17 10 0t10 0','خروجی سینوسی','Pure sine wave','اینورتر، برق مستقیم باتری را به جریان متناوب برای وسایل پریزی تبدیل می‌کند.','An inverter converts battery power to alternating current for plug-in devices.'],
 ['M4 20v-6h3v6zM10 20V9h3v11zM16 20V4h3v16z','پایش انرژی','Energy monitoring','زمان باقی‌مانده از روی شارژ باتری، ذخیره اضطراری و مصرف وسایل تخمین زده می‌شود.','Estimate remaining time from current charge, emergency reserve and appliance demand.'],
 ['M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 10v8M18 5h3M18 9h2','مدیریت حرارت','Thermal management','پایش دما و مسیر عبور هوا برای خنک‌سازی بخش قدرت در نظر گرفته شده‌اند.','The design combines temperature sensors with airflow through the power electronics.'],
 ['M12 7a5 5 0 1 0 .01 0M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2','شارژ خورشیدی','Solar ready', 'برای هر پنج مدل، ورودی پنل سازگار پیش‌بینی شده است. '+solar,'All five concepts include a solar input. '+solar]
];
const faq=[
 ['تفاوت وات و وات‌ساعت چیست؟','What is the difference between W and Wh?','وات توان لحظه‌ای مصرف را نشان می‌دهد. وات‌ساعت مقدار انرژی ذخیره‌شده است. برای مثال، مصرف ثابت ۱۰۰ وات طی دو ساعت به ۲۰۰ وات‌ساعت انرژی خروجی نیاز دارد.','Watts measure power. Watt-hours measure energy. A steady 100 W load needs 200 Wh of output energy over two hours.'],
 ['آیا می‌توان یخچال را روشن کرد؟','Can I run a refrigerator?','توان کار و جهش لحظه شروع کمپرسور را جداگانه در شبیه‌ساز وارد کنید. برآورد زمان، راه‌اندازی موفق را تضمین نمی‌کند.','Enter running and compressor startup watts separately in the simulator. Runtime estimates do not guarantee a successful start.'],
 ['پنل خورشیدی داخل بسته است؟','Is a solar panel included?',solar+' محدوده ولتاژ و جریان ورودی هر مدل هنوز نهایی نشده است.',solar+' Input voltage and current limits have yet to be finalized.'],
 ['آیا امکان خرید وجود دارد؟','Can I order a unit?','این صفحه برای معرفی طرح‌ها و همکاری صنعتی است. امکان سفارش یا پیش‌خرید وجود ندارد.','This site presents product concepts and partnership opportunities. Orders and preorders are unavailable.']
];
function homepage(){
return `<main>
<section class="hero"><div class="wrap"><div class="intro">
<div class="kicker" dir="ltr">PORTABLE POWER STATIONS</div>
<h1 dir="ltr">Stay Powered.<br><em>Stay Free.</em></h1>
<p>${t('از روشنایی کمپ تا برق پشتیبان خانه، با پنج مدل ایستگاه برق لومورا آشنا شوید.','From mountain trails to backup power at home, explore five power stations designed around the way you live.')}</p>
<div class="actions"><a href="#products" class="btn">${t('مشاهده محصولات','Explore products')} ${arrow}</a><a href="${url(true)}" class="btn ghost">${bolt} ${simLabel}</a></div>
</div><a class="scroll" href="#products" aria-label="${t('محصولات','Products')}"><svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></a></div></section>
<section class="wrap block" id="products">
<div class="headline"><h2>${t('خانواده محصولات لومورا','The LUMORA lineup')}</h2><a href="#compare">${t('مقایسه مدل‌ها','Compare models')} ${arrow}</a></div>
<div class="catalog">${models.map((m,i)=>`<button class="product" data-id="${i}">${picture(m)}<strong dir="ltr">${m.name}</strong><span>${m.use[+en]}</span><bdi dir="ltr">${m.wh} Wh · ${m.w} W</bdi><i>+</i></button>`).join('')}</div>
<p class="note">${target}</p></section>
<dialog id="detail"><button id="close" aria-label="${t('بستن','Close')}">×</button><div id="info"></div></dialog>
<section id="tech" class="dark"><div class="wrap block"><h2>${t('فناوری درون لومورا','Inside LUMORA')}</h2><div class="grid">${features.map(([d,f,e,a,b])=>`<article><svg viewBox="0 0 24 24"><path d="${d}"/></svg><h3>${t(f,e)}</h3><p>${t(a,b)}</p></article>`).join('')}</div></div></section>
<section id="compare" class="wrap block"><h2>${t('مقایسه مدل‌ها','Compare models')}</h2>
<div class="checks">${models.map((m,i)=>`<label><input type="checkbox" checked value="${i}">${m.name}</label>`).join('')}</div>
<div id="table"></div>
<p class="note">${t('مقادیر برای ظرفیت پایه و توان هدف هر مدل هستند. همه مدل‌ها با خروجی AC و USB-C و ورودی خورشیدی در نظر گرفته شده‌اند.','Figures show base capacity and design targets. AC and USB-C outputs and a solar input are planned across the range.')}</p>
</section>
<section class="wrap promo"><div><h2>${t('برق وسایل شما چند ساعت دوام می‌آورد؟','How long will your devices run?')}</h2><p>${t('توان وسایل و درصد شارژ را وارد کنید تا زمان کار هر پنج مدل را کنار هم ببینید.','Enter device wattage and battery charge to compare estimated runtime across all five models.')}</p></div>${simLink(-1)}</section>
<section class="wrap block split" id="about"><div><h2>${t('درباره لومورا','About LUMORA')}</h2><p>${t('لومورا پنج طرح برای ذخیره انرژی پیشنهاد می‌کند. یک عکاس در مسیر کوهستان به برق سبک و قابل‌حمل نیاز دارد. برای یک دفتر کار، توان راه‌اندازی تجهیزات و ساعت‌های پشتیبانی مهم‌ترند. خانواده لومورا برای همین تفاوت‌ها شکل گرفته است.','LUMORA explores five ways to store energy. A photographer on the trail needs a compact unit. An office needs enough startup power and hours of backup. Those different needs shape the lineup.')}</p></div>
<div><h2>${t('پرسش‌های متداول','Common questions')}</h2>${faq.map(([f,e,a,b])=>`<details><summary>${t(f,e)}</summary><p>${t(a,b)}</p></details>`).join('')}</div></section>
<section id="invest" class="dark"><div class="wrap block split"><div><div class="kicker" dir="ltr">LUMORA PARTNERS</div><h2>${t('سرمایه‌گذاری و همکاری','Invest & partner')}</h2></div>
<div><p>${t('برای تبدیل طرح‌های لومورا به نمونه‌های قابل آزمون، از سرمایه‌گذاران و شرکای صنعتی دعوت به همکاری می‌کنیم. ساخت نمونه، سنجش ظرفیت واقعی باتری و آزمون توان خروجی، نخستین زمینه‌های همکاری فنی هستند.','We invite investors and industrial partners to help turn these concepts into testable prototypes. Initial engineering work includes building samples, measuring usable battery capacity and testing output limits.')}</p>
<b>${t('تأمین مالی · مهندسی · تأمین قطعات · تولید · توزیع','Financing · Engineering · Sourcing · Manufacturing · Distribution')}</b>
${contactEmail?`<p><a class="btn" href="mailto:${contactEmail}">${t('ارتباط با لومورا','Contact LUMORA')}</a></p>`:''}</div></div></section>
</main>`}
function rows(list){
 const fields=[[t('ظرفیت پایه','Base energy'),m=>m.wh+' Wh'],[t('توان پیوسته','Continuous'),m=>m.w+' W'],[t('توان لحظه‌ای','Surge'),m=>m.peak+' W'],[t('ساختار','Format'),m=>m.form[+en]],[t('توسعه ظرفیت','Expansion'),m=>m.expand?(m.name==='Ultra'?t('تا ۳۲ کیلووات‌ساعت','Up to 32 kWh'):t('پیش‌بینی شده','Planned')):'—']];
 return `<table><thead><tr><th>${t('مدل','Model')}</th>${list.map(m=>`<th>${m.name}</th>`).join('')}</tr></thead><tbody>${fields.map(([title,get])=>`<tr><th>${title}</th>${list.map(m=>`<td><bdi>${get(m)}</bdi></td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
$('#app').innerHTML=header+(sim?simulator():homepage())+footer;
function toggle(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')) toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
if(sim) initSimulator();
else {
  const detail=$('#detail');
  $('#close').onclick=()=>detail.close();
  detail.onclick=e=>{if(e.target===detail) detail.close()};
  $$('.product').forEach((el,i)=>el.onclick=()=>{
    const m=models[i];
    $('#info').innerHTML=`${picture(m)}<div><h2 dir="ltr">LUMORA ${m.name}</h2><b dir="ltr">${m.tag}</b><p>${m.text[+en]}</p>${rows([m])}<p class="note">${target} ${solar}</p>${simLink(i)}</div>`;
    detail.showModal();detail.scrollTop=0;
  });
  const checks=$$('.checks input');
  function compare(){
    const list=models.filter((_,i)=>checks[i].checked);
    checks.forEach(el=>el.disabled=el.checked&&list.length===1);
    $('#table').innerHTML=rows(list);
  }
  checks.forEach(el=>el.onchange=compare);compare();
  const updateLang=()=>$('#language').href=url(false,-1,location.hash,!en);
  window.addEventListener('hashchange',updateLang);
  if(location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}));
}
