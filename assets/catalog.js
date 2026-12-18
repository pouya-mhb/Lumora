// Set a public contact address here to enable the email link.
const contactEmail = '';
const models = [
  ['Mini',256,300,'دستی','Handheld','انرژی شخصی','Personal power','Small Size. Big Freedom.',
    'برای یک روز بیرون از خانه. بند کوتاه و بدنه جمع‌وجور برای حمل کنار دوربین، موبایل و لپ‌تاپ طراحی شده‌اند.',
    'A compact body with a short carry strap for a day out with a camera, phone and laptop.'],
  ['Explorer',512,600,'کوله‌ای','Backpack','سفر و طبیعت‌گردی','Camping & hiking','Designed for Adventure.',
    'برای مسیرهایی که به پریز برق ختم نمی‌شوند. کوله حمل، جابه‌جایی منبع برق برای روشنایی کمپ، دوربین و تجهیزات ارتباطی را آسان‌تر می‌کند.',
    'A backpack concept for trails beyond the last outlet. Carry power for camp lights, camera batteries and communications gear.'],
  ['Pro',2048,2200,'دستگیره‌دار','Carry handle','خانه و دورکاری','Home & office','Power Your Everyday.',
    'برای روشن نگه داشتن مودم و ادامه کار با رایانه هنگام خاموشی. در سفر خودرویی هم می‌توان مصرف یخچال سفری را با توان راه‌اندازی آن سنجید.',
    'Keep a router and computer running during an outage. For a road trip, check a travel fridge against the startup and running limits.'],
  ['Max',4096,4000,'چرخ‌دار','Wheeled','کارگاه و پروژه میدانی','Workshops & fieldwork','Built for More.',
    'چرخ‌ها و دستگیره تلسکوپی برای انتقال بین خودرو و محل کار طراحی شده‌اند. ظرفیت قابل افزایش برای روزهای کاری طولانی‌تر در نظر گرفته شده است.',
    'Wheels and a telescoping handle for moving equipment from van to workshop. Extra battery capacity is planned for longer days on site.'],
  ['Ultra',8192,8000,'ماژولار','Modular','پشتیبان ساختمان','Building backup','Energy Independence. Redefined.',
    'طرح ایستاده با ماژول‌های روی هم برای ذخیره انرژی خورشیدی و پشتیبانی از مدارهای منتخب خانه یا دفتر. هدف توسعه ظرفیت تا ۳۲ کیلووات‌ساعت است.',
    'A stackable system for solar storage and selected home or office circuits. The expansion target is up to 32 kWh.']
].map(([name,wh,w,fa,en,faUse,enUse,tag,faText,enText],i)=>({
  name,wh,w,peak:2*w,form:[fa,en],use:[faUse,enUse],tag,text:[faText,enText],expand:i>2
}));
