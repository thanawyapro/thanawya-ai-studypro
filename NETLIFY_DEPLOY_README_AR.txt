خطوات رفع النسخة على Netlify من GitHub:

1) ارفع محتويات هذا الفولدر على GitHub.
2) في Netlify اختر New site from Git.
3) Build command:
   npm run build:web
4) Publish directory:
   dist
5) Environment variables في Netlify:
   VITE_SUPABASE_URL=https://jovqwmmcujymuhejsfnr.supabase.co
   VITE_SUPABASE_ANON_KEY=ضع anon/publishable key هنا
   VITE_AI_TUTOR_FUNCTION_URL=https://jovqwmmcujymuhejsfnr.supabase.co/functions/v1/ai-tutor

مهم:
- لا تضع service_role key في Netlify.
- لا تضع OpenAI/Gemini keys في Netlify إذا كنت تستخدم Supabase Edge Function.
- مفاتيح OpenAI/Gemini توضع في Supabase Edge Function Secrets فقط.

هذه النسخة تحتوي على:
- .nvmrc يثبت Node 20
- netlify.toml يثبت إعدادات البناء
- .npmrc يستخدم npm registry الرسمي ويشغل legacy-peer-deps
- حذف package-lock القديم لتجنب روابط private registry
