ابدأ من هنا:

1) فك ضغط الملف.
2) افتح فولدر المشروع نفسه.
3) اضغط مرتين على START_APP.cmd
4) سيب الشاشة السوداء مفتوحة.
5) افتح في المتصفح: http://localhost:3000

لو التطبيق لم يشتغل:
- اضغط مرتين على FIX_REINSTALL_START.cmd

لو عايز تعدل مفاتيح Gemini أو OpenAI:
- اضغط مرتين على EDIT_KEYS.cmd
- عدل الملف واحفظه.
- اقفل السيرفر وشغل START_APP.cmd من جديد.

مهم:
- لا تستخدم service_role key داخل التطبيق.
- استخدم Supabase anon/publishable key فقط.
- مفتاح Gemini و OpenAI اختياريان.
