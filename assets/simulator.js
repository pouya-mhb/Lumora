// The original estimator's DC / AC efficiencies, idle draw and reserve model.
function simulator(){
 const inputs=[['چراغ و موبایل USB','USB lights & phone'],['لپ‌تاپ USB-C','USB-C laptop'],['تلویزیون یا وسایل پریزی','TV or other AC'],['هیتر یا اجاق','Heater or cooktop'],['میانگین مصرف یخچال','Fridge average'],['توان کار یخچال','Fridge running'],['توان راه‌اندازی یخچال','Fridge startup']];
 return `<main class="wrap block simulation"><div class="headline"><h1>${simLabel}</h1><button id="reset">${t('بازنشانی','Reset')}</button></div>
 <div class="models">${models.map(m=>`<button dir="ltr">${m.name}<small>${m.wh} Wh</small></button>`).join('')}</div>
 <div class="simgrid"><div class="controls">
 <h3>${t('شارژ و ذخیره','Battery & reserve')}</h3>
 ${[['شارژ فعلی','Current charge',100],['ذخیره اضطراری','Emergency reserve',0],['سلامت باتری','Battery health',100]].map(([f,e,v])=>`<label class="range">${t(f,e)} <bdi></bdi><input dir="ltr" type="range" min="0" max="100" value="${v}"></label>`).join('')}
 <h3>${t('مصرف هم‌زمان وسایل (وات)','Simultaneous loads (W)')}</h3>
 <div class="presets">${[['کمپ','Camping'],['خاموشی','Outage'],['یخچال','Fridge'],['تلویزیون','TV'],['گرم‌کن','Heater'],['اجاق','Cooktop'],['پاک کردن','Clear']].map(([f,e])=>`<button>${t(f,e)}</button>`).join('')}</div>
 <div class="loads">${inputs.map(([f,e])=>`<label>${t(f,e)}<input type="number" dir="ltr" required min="0" max="9999" step="1" value="0"></label>`).join('')}</div>
 <p class="note">${t('میانگین یخچال برابر است با وات‌ساعت روزانه تقسیم بر ۲۴. اگر توان شروع نامشخص است، صفر وارد کنید.','Divide daily fridge Wh by 24 for average watts. Use zero for unknown startup power.')}</p>
 <div id="custom"></div><button id="add">+ ${t('افزودن وسیله پریزی','Add AC device')}</button>
 <label class="goal">${t('زمان مورد نیاز (ساعت)','Required hours')}<input id="hours" type="number" min="0.1" max="1000" step="0.1" required dir="ltr" value="4"></label>
 </div><div><div class="result"><section class="dark" aria-live="polite">
 <div class="kicker" dir="ltr" id="selected"></div>
 <p>${t('زمان تخمینی تا رسیدن به ذخیره','Estimated time to reserve')}</p><strong id="runtime"></strong>
 <div id="stats"></div><div class="meter"><div></div></div><div id="message"></div></section>
 <div class="box"><h3>${t('زمان کار با همین مصرف','Runtime with this load')}</h3><div id="times"></div><p id="recommend"></p></div></div></div></div>
 <details><summary>${t('روش محاسبه و محدودیت‌ها','Method and limitations')}</summary>
 <p>${t('انرژی قابل استفاده برابر است با ۹۵٪ ظرفیت پایه ضرب در ضریب سلامت و اختلاف شارژ و ذخیره. بازده خروجی مستقیم ۹۲٪ و پریزی ۹۰٪ فرض شده است. مصرف داخلی در حالت مستقیم ۲ وات و با اینورتر ۸ وات است. زمان کار از تقسیم انرژی بر توان مصرفی باتری به دست می‌آید.','Usable energy is 95% of base capacity times health and charge above reserve. Assumed efficiencies are 92% for direct power and 90% for AC. Internal draw is 2 W on DC only and 8 W with AC. Runtime equals usable energy divided by battery draw.')}</p>
 <p>${t('پیشنهاد، کوچک‌ترین مدل پاسخ‌گو به توان و مدت انتخابی است. شارژ هم‌زمان، باتری اضافه، تغییر دما و جهش شروع وسایل دیگر لحاظ نمی‌شوند. عبور از بررسی عددی، راه‌اندازی کمپرسور یا سازگاری تجهیزات را تضمین نمی‌کند.','The suggestion is the smallest model meeting the power and duration targets. Charging, expansions, temperature changes and startup surges other than the fridge are excluded. Meeting these limits does not guarantee compressor startup or equipment compatibility.')}</p></details>
 <details><summary>${t('نمای داخلی پیشنهادی Explorer','Explorer concept layout')}</summary>
<div class="layout"><div>${picture(models[1])}</div><div>
<div>${t('ورودی شارژ از برق شهر یا کنترلر خورشیدی','AC charger or solar charge controller')}</div>
<div>${t('اینورتر سینوسی ۲۳۰ ولت و مبدل‌های مستقیم USB-C و ۱۲ ولت','230 V sine inverter and USB-C / 12 V converters')}</div>
<div>${t('مسیر هوای خنک‌کننده و جداکننده حرارتی','Cooling airflow and thermal separation')}</div>
<div>${t('مدیریت باتری، حسگرها و قطع حفاظتی مستقل از نمایشگر','Battery management, sensors and display-independent cutoff')}</div>
<div>${t('بسته باتری در پایین بدنه','Battery at the base')} · <bdi dir="ltr">8 × LFP · 25.6 V · 20 Ah</bdi></div>
</div></div><p class="note">${t('چیدمان مفهومی مدل کوله‌ای، بدون مقیاس و جزئیات سیم‌کشی','Backpack model concept only. Not to scale. Wiring omitted.')}</p></details>
 </main>`
}
function initSimulator(){
 const cases=[[10,60,0,0,0,0,0],[10,60,0,0,50,140,900],[0,0,0,0,50,140,900],[0,0,100,0,0,0,0],[0,0,0,500,0,0,0],[0,0,0,1500,0,0,0],[0,0,0,0,0,0,0]];
 let idx=models.findIndex(m=>m.name===params.get('model'));
 if(idx<0)idx=1;
 const loads=$$('.loads input'), sliders=$$('.range input'), val=x=>x.valueAsNumber;
 const set=(s,v)=>$(s).textContent=v;
 const duration=h=>{
   if(h===null)return '—';
   const n=Math.floor(h*60+1e-8);
   return n? [n>=60?Math.floor(n/60)+t(' ساعت',' h'):'',n%60?n%60+t(' دقیقه',' min'):''].filter(Boolean).join(t(' و ',' ')):t('کمتر از یک دقیقه','Under a minute');
 };
 function update(){
   const m=models[idx];
   $$('.models button').forEach((b,i)=>b.setAttribute('aria-pressed',idx===i));
   $('#language').href=url(true,idx,'',!en);
   set('#selected',`LUMORA ${m.name.toUpperCase()} · ${m.wh} Wh · ${m.w} W`);
   const [charge,reserve,health]=sliders.map(val);
   sliders.forEach(el=>el.previousElementSibling.textContent=el.value+'%');
   const extra=$$('#custom input[type=number]');
   const [light,laptop,tv,heater,avg,run,peak]=loads.map(val);
   const goal=val($('#hours'));
   $$('.presets button').forEach((b,i)=>b.setAttribute('aria-pressed',!extra.length&&loads.every((x,j)=>val(x)===cases[i][j])));
   const dc=light+laptop,ac=tv+heater+avg+extra.reduce((s,x)=>s+val(x),0);
   const total=ac+dc,cont=total-avg+run,start=total-avg+peak;
   const draw=dc/.92+ac/.90+(ac?8:dc?2:0);
   const energy=x=>x.wh*.95*health/100*Math.max(0,charge-reserve)/100;
   let error='';
   if([...loads,...extra].some(x=>!x.validity.valid))error=t('توان‌ها باید عدد صحیح از ۰ تا ۹۹۹۹ وات باشند.','Enter whole watts from 0 to 9999.');
   else if(light>40||laptop>100)error=t('سقف فرضی USB برابر ۴۰ و لپ‌تاپ ۱۰۰ وات است.','Assumed limits are 40 W for USB and 100 W for the laptop.');
   else if((!avg&&(run||peak))||avg>run||(peak&&peak<run))error=t('توان کار یخچال باید حداقل برابر میانگین مثبت باشد. توان شروع را صفر یا حداقل برابر توان کار وارد کنید.','Provide a positive fridge average and running watts at least as high. Startup must be zero or at least running watts.');
   const hours=x=>!error&&energy(x)&&draw&&cont<=x.w&&start<=x.peak?energy(x)/draw:null;
   const msg=error||(!energy(m)?t('انرژی قابل مصرفی بالای ذخیره باقی نمانده است.','No usable energy above reserve.'):!draw?t('توان یک وسیله را وارد کنید.','Add a load to begin.'):cont>m.w?t('توان هم‌زمان از توان پیوسته مدل بیشتر است.','Running load exceeds continuous power.'):start>m.peak?t('توان شروع از حد لحظه‌ای مدل بیشتر است.','Startup exceeds the surge target.'):avg?t('برآورد مشروط به راه‌اندازی موفق یخچال است. ','Assumes successful startup. ')+(peak?t('اوج کل ','Total surge ')+start+' W':t('توان شروع نامشخص است.','Startup power unknown.')):'');
   set('#runtime',duration(hours(m)));set('#message',msg);
   const percent=100*cont/m.w;
   $('#stats').innerHTML=[[t('انرژی در دسترس','Usable energy'),Math.round(energy(m))+' Wh'],[t('میانگین خروجی','Average load'),error?'—':total+' W'],[t('مصرف باتری','Battery draw'),error?'—':Math.round(draw)+' W'],[t('سهم توان پیوسته','Continuous load'),error?'—':percent.toFixed(1)+'%']].map(([key,v])=>`<div>${key}<bdi dir="ltr">${v}</bdi></div>`).join('');
   $('.meter div').style.width=(error?0:Math.min(100,percent))+'%';
   $('#times').innerHTML=models.map((x,i)=>`<button class="${i===idx?'active':''}"><b>${x.name}</b><span>${hours(x)===null&&!error&&draw&&energy(x)?t('فراتر از توان','Overload'):duration(hours(x))}</span></button>`).join('');
   $$('#times button').forEach((b,i)=>b.onclick=()=>choose(i));
   const fit=models.find(x=>hours(x)!==null&&hours(x)>=goal);
   set('#recommend',!$('#hours').validity.valid?t('زمان را از ۰٫۱ تا ۱۰۰۰ با گام ۰٫۱ وارد کنید.','Enter 0.1 to 1000 hours in tenths.'):error||!draw||!energy(m)?'':fit?t('کوچک‌ترین مدل برای زمان انتخابی','Smallest model for your target')+' · '+fit.name+(avg?t(' (مشروط به راه‌اندازی)',' (startup permitting)'):''):t('هیچ مدل پایه‌ای با این مصرف و زمان تطابق ندارد.','No base model meets this load and duration.'));
 }
 function choose(i){idx=i;update();try{history.replaceState(null,'',url(true,i))}catch{}}
 function preset(i){loads.forEach((x,j)=>x.value=cases[i][j]);$('#custom').replaceChildren();update()}
 $$('.models button').forEach((b,i)=>b.onclick=()=>choose(i));
 $$('.presets button').forEach((b,i)=>b.onclick=()=>preset(i));
 $('#reset').onclick=()=>{sliders.forEach(x=>x.value=x.defaultValue);$('#hours').value=4;preset(0);choose(1)};
 $('#add').onclick=()=>{
   const row=document.createElement('div');
   row.innerHTML=`<input placeholder="${t('نام وسیله','Device name')}" aria-label="${t('نام وسیله','Device name')}"><input type="number" dir="ltr" aria-label="W" min="0" max="9999" value="0" required><button aria-label="${t('حذف','Remove')}">×</button>`;
   row.lastElementChild.onclick=()=>{row.remove();update()};
   $('#custom').append(row);row.firstElementChild.focus();update();
 };
 $('.controls').oninput=update;
 preset(0);
}
