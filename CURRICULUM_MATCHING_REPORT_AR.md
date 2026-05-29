# تقرير مطابقة الوحدات والدروس مع المنهج الرسمي

## ما تم إصلاحه

كان هناك خطأ في `src/data.ts`: التطبيق كان يقرأ بيانات وزارة حديثة من `EDUCATION_DATA_RAW`، ثم يستبدلها تلقائيًا بملفات قديمة `grade1.ts / grade2.ts / grade3.ts` عند وجود تشابه في اسم المادة. لذلك كانت بعض المواد تظهر بدروس قديمة، مثل English أولى ثانوي ترم أول الذي كان يظهر Units قديمة بدل:

- Unit 1: Egypt’s Heritage
- Unit 2: Hands Help, Hearts Care
- Unit 3: Truth Vs. Lies
- Review 1
- Unit 4: Save and Shine
- Unit 5: Using Technology at Schools
- Unit 6: Job Hunting
- Review 2

تم تعديل منطق الدمج بحيث تكون أولوية العرض الآن لبيانات `official_pdf_indexed` و `official_curriculum_reviewed` من ملف `education-data-2025-2026.ts`، ولا يتم استخدام ملفات grade القديمة إلا كـ fallback فقط.

## مستويات المطابقة داخل التطبيق

- `official_pdf_indexed`: عناوين الوحدات/الدروس مأخوذة من فهرس PDF رسمي أو نص PDF ظاهر في مكتبة الوزارة.
- `official_curriculum_reviewed`: عناوين مراجعة منهجية منظمة مرتبطة بهيكل الوزارة، لكن لم يتم إثبات كل درس منها حرفيًا من فهرس PDF داخل هذا التحديث.
- `official_structure_review_needed`: مادة موجودة حسب الهيكلة وتحتاج استخراج فهرس PDF كامل لاحقًا.

## مصادر رسمية مستخدمة

- المكتبة الإلكترونية لوزارة التربية والتعليم 2025-2026: https://studentbooks.moe.gov.eg/books/
- خطة إعادة هيكلة الثانوية العامة: https://moe.gov.eg/what-s-on/news/plan-to-restructure/
- كتاب English أولى ثانوي ترم أول: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry1/Term1/StudentBook/English_1sec_t1.pdf
- كتاب البرمجة والذكاء الاصطناعي أولى ثانوي ترم أول: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry1/Term1/StudentBook/ICT_Ar_Sec1_T1.pdf
- كتاب العلوم المتكاملة أولى ثانوي ترم أول: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry1/Term1/StudentBook/integratedscience_ARABIC_1_Secondary_TR1.pdf
- كتاب الفلسفة والمنطق أولى ثانوي ترم أول: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry1/Term1/StudentBook/Philosophy_and_Logic_Tr1_1sec.pdf

## نتيجة المراجعة بعد الإصلاح

بعد الإصلاح أصبحت بيانات `official_pdf_indexed` تظهر فعليًا داخل التطبيق بدل الملفات القديمة.

مثال أولى ثانوي ترم أول:

- English يظهر الآن بـ 8 وحدات: Unit 1 Egypt’s Heritage حتى Unit 6 Job Hunting + Review 1 و Review 2.
- البرمجة والذكاء الاصطناعي تظهر بـ 10 وحدات مفهرسة من كتاب الوزارة المتاح.
- العلوم المتكاملة تظهر بوحدتي الترم الأول.
- الفلسفة والمنطق تظهر بفصول ووحدات أقرب للفهرس الرسمي.

## ملاحظة مهمة

لم يتم الادعاء أن كل مادة وكل درس في كل الصفوف منسوخ حرفيًا 100% من PDF الوزارة. التطبيق الآن يفرق بين الداتا المفهرسة رسميًا والداتا المراجعة منهجيًا. هذا أفضل من وضع عناوين وهمية أو إخفاء المواد، ويسمح بمراجعة تدريجية دقيقة مادة مادة.

للنشر التجاري، يوصى بمرحلة إضافية: استخراج فهرس كل PDF رسمي وتحويل كل المواد إلى `official_pdf_indexed`.

### الصف الأول الثانوي الترم الأول مشترك visible 10
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 8 وحدات 20 دروس | first: Unit 1: Egypt’s Heritage
- التاريخ | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مدخل إلى علم التاريخ والحضارة
- الرياضيات | official_curriculum_reviewed | 3 وحدات 9 دروس | first: الجبر والأعداد
- العلوم المتكاملة | official_pdf_indexed | 2 وحدات 8 دروس | first: الوحدة الأولى: الغلاف المائي
- الفلسفة والمنطق | official_pdf_indexed | 3 وحدات 9 دروس | first: الفصل الأول: التفكير الإنساني
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور
- البرمجة والذكاء الاصطناعي | official_pdf_indexed | 10 وحدات 39 دروس | first: دراسة المعلومات

### الصف الأول الثانوي الترم الثاني مشترك visible 10
- اللغة العربية | official_pdf_indexed | 2 وحدات 6 دروس | first: الوحدة الثانية: العمل والتقدم
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 8 وحدات 20 دروس | first: Unit 7: The Daily Beat of Different Lands
- التاريخ | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مدخل إلى علم التاريخ والحضارة
- الرياضيات | official_curriculum_reviewed | 3 وحدات 9 دروس | first: الجبر والأعداد
- العلوم المتكاملة | official_pdf_indexed | 2 وحدات 8 دروس | first: الوحدة الثالثة: الغلاف الحيوي
- الفلسفة والمنطق | official_pdf_indexed | 2 وحدات 6 دروس | first: الفلسفة التطبيقية وقضايا العصر
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور
- البرمجة والذكاء الاصطناعي | official_pdf_indexed | 10 وحدات 39 دروس | first: دراسة المعلومات

### الصف الثاني الثانوي الترم الأول علمي visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 6 وحدات 18 دروس | first: Unit 1: Egypt-Africa Cooperation
- الرياضيات | official_curriculum_reviewed | 3 وحدات 9 دروس | first: الجبر والدوال
- الفيزياء | official_pdf_indexed | 2 وحدات 6 دروس | first: الحركة والقوى
- الكيمياء | official_curriculum_reviewed | 3 وحدات 9 دروس | first: البنية الكيميائية والروابط
- التاريخ | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الحضارة الإسلامية ومقوماتها
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور

### الصف الثاني الثانوي الترم الأول أدبي visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 6 وحدات 18 دروس | first: Unit 1: Egypt-Africa Cooperation
- التاريخ | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الحضارة الإسلامية ومقوماتها
- الجغرافيا | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الجغرافيا الطبيعية والبشرية
- علم النفس والاجتماع | official_pdf_indexed | 5 وحدات 14 دروس | first: القسم الأول: علم النفس - النشأة والتطور
- الرياضيات | official_curriculum_reviewed | 3 وحدات 9 دروس | first: الجبر والدوال
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور

### الصف الثاني الثانوي الترم الثاني علمي visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 9 وحدات 23 دروس | first: Unit 7: Caring Communities
- الرياضيات | official_curriculum_reviewed | 3 وحدات 9 دروس | first: الجبر والدوال
- الفيزياء | official_pdf_indexed | 2 وحدات 6 دروس | first: الخواص الميكانيكية للمادة
- الكيمياء | official_curriculum_reviewed | 3 وحدات 9 دروس | first: البنية الكيميائية والروابط
- التاريخ | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الحضارة الإسلامية ومقوماتها
- التربية الدينية | official_pdf_indexed | 1 وحدات 3 دروس | first: الوحدة: الإيمان والآداب الاجتماعية
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور

### الصف الثاني الثانوي الترم الثاني أدبي visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 9 وحدات 23 دروس | first: Unit 7: Caring Communities
- التاريخ | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الحضارة الإسلامية ومقوماتها
- الجغرافيا | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الجغرافيا الطبيعية والبشرية
- علم النفس والاجتماع | official_pdf_indexed | 5 وحدات 14 دروس | first: القسم الأول: علم النفس - النشأة والتطور
- الرياضيات | official_curriculum_reviewed | 3 وحدات 9 دروس | first: الجبر والدوال
- التربية الدينية | official_pdf_indexed | 1 وحدات 3 دروس | first: الوحدة: الإيمان والآداب الاجتماعية
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور

### الصف الثالث الثانوي المنهج الكامل علمي علوم visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 3 وحدات 9 دروس | first: Unit 1: Inside the World of Care
- الأحياء | official_pdf_indexed | 4 وحدات 16 دروس | first: الخلية والوراثة الجزيئية
- الكيمياء | official_curriculum_reviewed | 4 وحدات 15 دروس | first: العناصر الانتقالية
- الفيزياء | official_curriculum_reviewed | 3 وحدات 12 دروس | first: الكهربية والتيار المستمر
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور
- الجيولوجيا وعلوم البيئة | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الجيولوجيا وعلوم البيئة

### الصف الثالث الثانوي المنهج الكامل علمي رياضة visible 8
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 3 وحدات 9 دروس | first: Unit 1: Inside the World of Care
- الرياضيات | official_curriculum_reviewed | 3 وحدات 11 دروس | first: التفاضل والتكامل
- الكيمياء | official_curriculum_reviewed | 4 وحدات 15 دروس | first: العناصر الانتقالية
- الفيزياء | official_curriculum_reviewed | 3 وحدات 12 دروس | first: الكهربية والتيار المستمر
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور

### الصف الثالث الثانوي المنهج الكامل أدبي visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 3 وحدات 9 دروس | first: Unit 1: Inside the World of Care
- التاريخ | official_curriculum_reviewed | 2 وحدات 9 دروس | first: مصر الحديثة والمعاصرة
- الجغرافيا | official_curriculum_reviewed | 2 وحدات 7 دروس | first: الدولة والجغرافيا السياسية
- الإحصاء | official_pdf_indexed | 5 وحدات 15 دروس | first: الوحدة الأولى: الارتباط والانحدار
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور
- علم النفس | official_curriculum_reviewed | 2 وحدات 6 دروس | first: علم النفس - مراجعة أدبي

### الصف الثالث الثانوي المراجعة النهائية علمي علوم visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 3 وحدات 9 دروس | first: Unit 1: Inside the World of Care
- الأحياء | official_pdf_indexed | 4 وحدات 16 دروس | first: الخلية والوراثة الجزيئية
- الكيمياء | official_curriculum_reviewed | 4 وحدات 15 دروس | first: العناصر الانتقالية
- الفيزياء | official_curriculum_reviewed | 3 وحدات 12 دروس | first: الكهربية والتيار المستمر
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور
- الجيولوجيا وعلوم البيئة | official_curriculum_reviewed | 2 وحدات 6 دروس | first: الجيولوجيا وعلوم البيئة

### الصف الثالث الثانوي المراجعة النهائية علمي رياضة visible 8
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 3 وحدات 9 دروس | first: Unit 1: Inside the World of Care
- الرياضيات | official_curriculum_reviewed | 3 وحدات 11 دروس | first: التفاضل والتكامل
- الكيمياء | official_curriculum_reviewed | 4 وحدات 15 دروس | first: العناصر الانتقالية
- الفيزياء | official_curriculum_reviewed | 3 وحدات 12 دروس | first: الكهربية والتيار المستمر
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور

### الصف الثالث الثانوي المراجعة النهائية أدبي visible 9
- اللغة العربية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: القراءة والنصوص
- اللغة الأجنبية الأولى / English | official_pdf_indexed | 3 وحدات 9 دروس | first: Unit 1: Inside the World of Care
- التاريخ | official_curriculum_reviewed | 2 وحدات 9 دروس | first: مصر الحديثة والمعاصرة
- الجغرافيا | official_curriculum_reviewed | 2 وحدات 7 دروس | first: الدولة والجغرافيا السياسية
- الإحصاء | official_pdf_indexed | 5 وحدات 15 دروس | first: الوحدة الأولى: الارتباط والانحدار
- التربية الدينية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: القرآن والحديث والقيم
- اللغة الأجنبية الثانية | official_curriculum_reviewed | 3 وحدات 9 دروس | first: مهارات التواصل الأساسية
- التربية الوطنية | official_curriculum_reviewed | 2 وحدات 7 دروس | first: المواطنة والدستور
- علم النفس | official_curriculum_reviewed | 2 وحدات 6 دروس | first: علم النفس - مراجعة أدبي
