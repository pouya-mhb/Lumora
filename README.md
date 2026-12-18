# LUMORA

**Stay Powered. Stay Free.**

صفحه معرفی پنج مدل مفهومی لومورا و شبیه‌ساز دو زبانه مصرف انرژی. این نسخه با HTML و CSS و JavaScript ساده ساخته شده است. نصب بسته، سرور برنامه و کلید API نیاز ندارد.

## اجرای محلی

فایل index.html را در مرورگری با جاوااسکریپت فعال باز کنید. پوشه assets باید کنار هر دو فایل HTML بماند. برای مشاهده نسخه انگلیسی روی EN کلیک کنید. برای توسعه محلی می‌توانید از این دستور در ریشه پروژه استفاده کنید.

```bash
python -m http.server 8000
```

[صفحه اصلی](http://localhost:8000/) · [English](http://localhost:8000/index.html?lang=en) · [شبیه‌ساز Pro](http://localhost:8000/PowerStation-FA.html?model=Pro)

## انتشار روی GitHub Pages

۱. یک مخزن خالی با نام lumora بسازید. برای حساب GitHub Free از مخزن عمومی استفاده کنید.

۲. فایل ZIP را استخراج کنید. فایل‌های index.html و PowerStation-FA.html و پوشه assets را در ریشه شاخه main بارگذاری کنید. خود ZIP را بارگذاری نکنید. اگر از Git استفاده می‌کنید، این دستورها را در پوشه استخراج‌شده اجرا کنید و نام کاربری خود را جایگزین YOUR-USERNAME کنید.

```bash
git init -b main
git add .
git commit -m "Add bilingual LUMORA website and runtime simulator"
git remote add origin https://github.com/YOUR-USERNAME/lumora.git
git push -u origin main
```

۳. در Settings → Pages → Build and deployment گزینه Deploy from a branch را انتخاب کنید. شاخه main و پوشه / (root) را انتخاب و Save کنید.

۴. پس از تکمیل انتشار، لینک Visit site را از همان بخش باز کنید. مسیرهای نسبی از استقرار در زیرپوشه مخزن پشتیبانی می‌کنند.

[راهنمای رسمی GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## ویرایش

- در assets/catalog.js مقدار contactEmail را از رشته خالی به ایمیل عمومی برند تغییر دهید تا لینک ایمیل در بخش همکاری هر دو زبان ظاهر شود. آدرس واردشده در کد عمومی دیده خواهد شد.
- مشخصات مدل‌ها در همان فایل مشترک‌اند. هدف توان لحظه‌ای دو برابر توان پیوسته فرض شده است.
- متن‌ها و منوی سایت در assets/site.js و منطق شبیه‌ساز در assets/simulator.js قرار دارند.
- رنگ‌ها، فونت‌ها و چیدمان در assets/style.css قرار دارند. تصاویر مفهومی تولیدشده با هوش مصنوعی هستند. مجوز فونت Noto Sans Arabic در assets/FONT-LICENSE.txt موجود است.
- تغییر زبان در شبیه‌ساز مدل انتخابی را حفظ و مصرف را به حالت پیش‌فرض برمی‌گرداند. داده‌های مصرف در مرورگر محاسبه می‌شوند و فرم ارسال اطلاعاتی وجود ندارد.

## کنترل پیش از انتشار

- جزئیات هر پنج مدل را باز کنید و انتخاب مدل در شبیه‌ساز را بررسی کنید.
- در جدول مقایسه، نمایش یک مدل را غیرفعال و دوباره فعال کنید.
- در سناریوی کمپ، Explorer با شارژ و سلامت کامل و ذخیره صفر باید حدود ۶ ساعت و ۱۳ دقیقه نمایش دهد.
- سناریوی یخچال برای Mini از سقف جهش شروع عبور می‌کند. در Explorer زمان مشروط است.
- پس از برابر کردن ذخیره و شارژ، زمان کار نباید نمایش داده شود.

همه مشخصات اهداف طراحی هستند. زمان‌های برآوردی بر اساس فرض‌های بخش روش محاسبه‌اند. پنل خورشیدی جداگانه تهیه می‌شود.
