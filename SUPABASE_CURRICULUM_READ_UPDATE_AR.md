# تحديث قراءة المنهج من Supabase

تم تعديل التطبيق بحيث يقرأ المنهج من Supabase بعد أن تم رفع الجداول بنجاح.

## ما الذي تغير؟

- التطبيق يحاول عند التشغيل تحميل:
  - grades
  - terms
  - tracks
  - subjects
  - units
  - lessons
- لو التحميل نجح، يظهر في الواجهة زر/شارة: **منهج Supabase**.
- لو الإنترنت غير متاح أو Supabase لم يرد، يستخدم آخر نسخة محفوظة Offline.
- لو لا توجد نسخة محفوظة، يستخدم المنهج المحلي المدمج داخل التطبيق.
- تمت إضافة زر في أعلى كارت الحساب باسم **منهج Supabase / منهج محفوظ / منهج محلي**. بالضغط عليه يتم تحديث المنهج من السيرفر.

## النتيجة المتوقعة عند مشروعك الحالي

بعد رفع المنهج عندك، الأرقام الصحيحة هي:

- grades: 3
- terms: 6
- tracks: 12
- subjects: 228
- units: 478
- lessons: 1504

## التشغيل المحلي

احفظ في `.env.local`:

```env
VITE_SUPABASE_URL="https://jovqwmmcujymuhejsfnr.supabase.co"
VITE_SUPABASE_ANON_KEY="ضع anon/publishable key هنا"
GEMINI_API_KEY=""
OPENAI_API_KEY=""
OPENAI_MODEL="gpt-5.1-mini"
APP_URL="http://localhost:3000"
```

ثم شغل:

```bash
npm install
npm run dev
```

وافتح:

```text
http://localhost:3000
```

## مهم

لا تضع `service_role key` داخل التطبيق أو GitHub. المفتاح المستخدم داخل الواجهة هو فقط `anon/publishable key`.
