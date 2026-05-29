الحل الجذري: لا تستخدم CMD على جهازك نهائيًا.
سنرفع المشروع على Render ليشتغل كسيرفر ويب كامل.

الخطوات:

1) افتح GitHub واعمل Repository جديد، يفضل Private.

2) افتح الريبو واضغط:
   Add file > Upload files
   وارفع كل ملفات هذا الفولدر كما هي، ثم Commit.

3) افتح Render.com وسجل دخول.

4) اضغط:
   New > Web Service
   واختر الريبو الذي رفعت عليه المشروع.

5) لو Render سأل عن الإعدادات، استخدم:
   Runtime/Environment: Node
   Build Command:
   npm install --legacy-peer-deps && npm run build

   Start Command:
   npm run start

6) في Environment Variables داخل Render أضف القيم التالية:

   NODE_ENV = production
   VITE_SUPABASE_URL = https://jovqwmmcujymuhejsfnr.supabase.co
   VITE_SUPABASE_ANON_KEY = ضع anon/publishable key الخاص بسوبابيز
   GEMINI_API_KEY = ضع مفتاح Gemini الجديد
   OPENAI_API_KEY = ضع مفتاح OpenAI
   OPENAI_MODEL = gpt-5.4-mini
   APP_URL = رابط Render بعد إنشاء الخدمة، ويمكن تعديله لاحقًا

   مهم: لا تضع service_role key هنا.

7) اضغط Deploy.

8) بعد نجاح النشر، افتح رابط Render، سيكون شكله تقريبًا:
   https://thanaweya-ai-study-os.onrender.com

9) خذ رابط Render واذهب إلى Supabase:
   Authentication > URL Configuration
   واجعل Site URL هو رابط Render.
   وأضف في Redirect URLs:
   https://YOUR_RENDER_APP_NAME.onrender.com/**
   http://localhost:3000/**

10) جرّب التسجيل والمعلم الذكي والمقرر من رابط Render.

ملاحظات:
- هذا الحل لا يحتاج تشغيل npm على جهازك.
- لا يحتاج ملفات bat أو cmd.
- Render هو الذي سيعمل install/build/start بدلًا منك.
- أي تعديل لاحقًا ترفعه على GitHub، وRender يعيد النشر تلقائيًا.
