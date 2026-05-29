# تشغيل Gemini وChatGPT على Netlify بدون Render

هذه النسخة تجعل المعلم الذكي يتصل بـ Supabase Edge Function باسم:

`ai-tutor`

بدل `/api/tutor` و`/api/openai-tutor`، لأن نسخة Netlify Static لا تحتوي على سيرفر Node.

## 1) أنشئ Edge Function في Supabase

من Supabase Dashboard:

Functions > New function

اسم الدالة:

`ai-tutor`

انسخ كود الملف:

`supabase/functions/ai-tutor/index.ts`

والصقه في محرر الدالة ثم Deploy.

## 2) أضف Secrets في Supabase

من Functions أو Project Settings > Edge Functions > Secrets أضف:

`GEMINI_API_KEY`

`OPENAI_API_KEY`

`OPENAI_MODEL` اختياري. مثال: `gpt-4o-mini` أو الموديل الذي يعمل عندك.

`GEMINI_MODEL` اختياري. الافتراضي في الكود: `gemini-3.5-flash`.

## 3) جرّب الدالة

رابط الدالة يكون:

`https://jovqwmmcujymuhejsfnr.supabase.co/functions/v1/ai-tutor`

بعد نشر الدالة، افتح التطبيق على Netlify وجرب زر Gemini أو ChatGPT داخل المعلم الذكي.

## 4) ملاحظات مهمة

- لا تضع OpenAI أو Gemini keys داخل Netlify frontend.
- المفاتيح السرية مكانها Supabase Secrets فقط.
- لا تستخدم service_role key داخل التطبيق.
- التطبيق يستخدم anon/publishable key فقط للقراءة وتسجيل الدخول واستدعاء الدالة.
