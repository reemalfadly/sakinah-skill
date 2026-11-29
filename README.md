<div align="center">

<img src=".claude-plugin/icon.png" width="96" alt="شعار سكينة">

# سكينة · Sakinah

**إضافة لأداة [Claude Code](https://claude.com/claude-code) تصمّم لك واجهات ومنشورات إسلامية بهوية سكينة.**

صفحة تطبيق أذكار · مواقيت الصلاة · بطاقة آية · قراءة قرآن · بطاقة ذكر وعدّاد تسبيح · كاروسيل · ريل

مجانية للاستعمال والتعديل · عربية من اليمين إلى اليسار · والآية تُلصق من مصدر موثّق، لا من الذاكرة

[الفيديو](#-شاهد-الإضافة) · [ماذا تصنع](#-ماذا-تصنع) · [التثبيت](#-التثبيت) · [قواعد المحتوى الديني](#-قواعد-المحتوى-الديني) · [English](#-english)

</div>

---

## 🎬 شاهد الإضافة

[![فيديو تعريفي بإضافة سكينة](docs/media/video-poster.jpg)](https://reemalfadly.github.io/sakinah-skill/media/sakinah-demo.mp4)

فيديو مدته 40 ثانية يعرض ما في الإضافة: الأسئلة القصيرة، والقوالب، ومولّد بطاقات الآيات، ومولّد الكاروسيل، وتصدير الريل. اضغط على الصورة لتشغيله.

---

## 🤔 لماذا سكينة؟

حين تطلب من Claude «صمّم لي صفحة أذكار» يعطيك تصميمًا عامًا، وقد يكتب الآية من ذاكرته. سكينة تغيّر ذلك:

- **تسألك قبل أن تصمّم:** سؤال واحد في كل مرة، بأزرار اختيار داخل المحادثة: النوع، والشكل، والثيم، والمقاس، والجمهور (عام، شباب، كبار سن).
- **تعلّم Claude هوية متكاملة:** ألوان مقيسة التباين، وخطوط عربية واضحة، ومسافات، ووضع داكن، ومكوّنات جاهزة.
- **تحمي النص الديني:** لا آية ولا حديث من الذاكرة. يُلصق النص من مصدر موثّق مع اسم السورة ورقم الآية والمصدر، وإلا يتعطّل التصدير.

---

## ✨ ماذا تصنع

<img src="examples/pages-with-lockup-390.jpg" alt="صفحات من قوالب سكينة: صفحة تطبيق، مواقيت، قراءة قرآن، بطاقة ذكر، بطاقة آية، كاروسيل">

| | |
|---|---|
| **8 قوالب HTML جاهزة** | صفحة هبوط لتطبيق أذكار، ومواقيت الصلاة، وقراءة قرآن، وبطاقة آية، وبطاقة ذكر وعدّاد تسبيح، وشرائح كاروسيل، وريل عمودي، وفيديو عرضي |
| **3 أدوات** | مولّد بطاقات الآيات (PNG)، ومولّد الكاروسيل (PNG وZIP)، وتصدير الريل إلى MP4 |
| **4 أوامر** | `/sakinah-skill:islamic-page` و`/sakinah-skill:ayah-card` و`/sakinah-skill:carousel` و`/sakinah-skill:reel` |
| **3 ثيمات** | مخملي تركوازي، وعاجي، وداكن، تُعرض بطاقات ألوانها الفعلية قبل الاختيار |

### كاروسيل جاهز للنشر

<img src="examples/carousel-5-slides.jpg" alt="خمس شرائح كاروسيل بهوية سكينة">

### قبل وبعد: «صمّم صفحة لتطبيق أذكار»

| بدون سكينة | مع سكينة |
|---|---|
| <img src="examples/1-before-mobile-hero.png" width="300" alt="تصميم عام قبل الإضافة"> | <img src="examples/1-after-mobile-hero.png" width="300" alt="التصميم بعد الإضافة"> |

مزيد من الأمثلة في مجلد [`examples`](examples).

---

## ⚡ التثبيت

**المتطلبات:** أداة Claude Code، وتحتاج إلى اشتراك مدفوع في Claude. تصدير الريل إلى MP4 يحتاج أيضًا إلى Node 18 أو أحدث وffmpeg على جهازك.

### داخل Claude Code

```
/plugin marketplace add reemalfadly/sakinah-skill
/plugin install sakinah-skill@sakinah-skill
```

ثم أعد تشغيل الجلسة، واكتب مثلًا: **«صمّم صفحة لتطبيق أذكار»** أو **«بطاقة آية»**.

### أو نزّلها يدويًا

1. نزّل [ملف ZIP](https://github.com/reemalfadly/sakinah-skill/archive/refs/heads/main.zip) وفكّ ضغطه.
2. شغّل: `claude --plugin-dir <مسار المجلد>`

وتجد طرق التثبيت كلها وشرح كل أداة في [الدليل العربي الكامل](README-AR.md).

---

## 🕌 قواعد المحتوى الديني

1. لا يُكتب أي نص ديني من الذاكرة. المصدر مصحف أو كتاب موثّق.
2. كل آية باسم السورة ورقم الآية واسم المصدر، وكل حديث بمصدره ودرجته.
3. لا تفسير ولا فضائل من عند الأداة، ولا تصوير للأنبياء أو الصحابة أو الملائكة.
4. لا يتضمّن الملف مصحفًا. مولّد البطاقات لا يقارن النص بأي مصحف، فمراجعة الحروف والتشكيل مسؤولية من يلصق النص.

**تنبيه:** هذه أدوات تصميم، وليست مرجعًا شرعيًا. راجع كل نص ديني بمصحف موثّق قبل النشر.

---

## 📱 تطبيق سكينة

الإضافة مستوحاة من هوية **تطبيق سكينة** (مواقيت الصلاة والأذكار) على أندرويد، وهو الآن في مرحلة التجربة قبل النشر. إن كان جوالك أندرويد فيسعدنا انضمامك إلى التجربة.

﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ﴾ (المائدة: 2)

تابع الجديد في قناة التلغرام [@IconReem](https://t.me/IconReem) وعلى إنستغرام [@iconreem](https://www.instagram.com/iconreem/).

---

## 📜 الترخيص

الاستعمال والتعديل مجانيان، ويُمنع بيع الإضافة نفسها أو حذف إشعارات الحقوق. **شعار سكينة** مسموح باستعماله بشرط أن يظهر دائمًا كاملًا: أيقونة المسجد الذهبي وتحتها كلمة «سكينة». الآيتان في الأمثلة من النص العثماني لمشروع [تنزيل](https://tanzil.net) بترخيص CC BY 3.0. التفاصيل في [`LICENSE`](LICENSE) و[`LICENSE-NOTES.md`](LICENSE-NOTES.md).

صُنعت بواسطة م. ريم الفضلي · [iconReem](https://www.instagram.com/iconreem/)

---

## 🌐 English

**Sakinah** is a free Claude Code plugin for designing Islamic interfaces and social posts in Arabic (RTL), in the turquoise-velvet and gold identity of the Sakinah app.

- **Asks before it designs:** one question at a time, as choice buttons in the chat (type, format, theme, size, audience).
- **8 HTML templates:** adhkar landing page, prayer times, Quran reader, verse card, dhikr card with a tasbih counter, carousel slides, vertical reel, horizontal video.
- **3 tools:** offline verse-card generator (PNG), carousel generator (PNG and ZIP), reel-to-MP4 exporter (Node 18+ and ffmpeg).
- **Strict religious-content rules:** no verse or hadith from memory; the text is pasted from a verified source with surah, verse number and source, or export is disabled.

**Requirements:** Claude Code (a paid Claude plan is required).

```
/plugin marketplace add reemalfadly/sakinah-skill
/plugin install sakinah-skill@sakinah-skill
```

Or download the [ZIP](https://github.com/reemalfadly/sakinah-skill/archive/refs/heads/main.zip) and run `claude --plugin-dir <folder>`.

**Licence:** free to use and modify, not to resell. The Sakinah logo may be used only as the full lockup (icon with the word «سكينة» beneath it). Example verses: Tanzil Project, CC BY 3.0. See [`LICENSE`](LICENSE) and [`LICENSE-NOTES.md`](LICENSE-NOTES.md).
