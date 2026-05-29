# تقفيل نهائي قبل Supabase وGoogle Play

## ما تم تجهيزه

### 1. نسخة Web / PWA
- إضافة `manifest.webmanifest`.
- إضافة Service Worker للتشغيل الأساسي بدون إنترنت.
- التطبيق قابل للرفع على GitHub Pages / Netlify / Vercel.
- يمكن تثبيته من Chrome عبر Add to Home Screen.

### 2. نسخة موبايل Android جاهزة للتغليف
- إضافة `capacitor.config.ts`.
- إضافة أوامر Capacitor في `package.json`:
  - `npm run build`
  - `npm run mobile:add`
  - `npm run mobile:sync`
  - `npm run mobile:open`

> ملاحظة: استخراج APK/AAB يحتاج Android Studio على جهازك.

### 3. التسجيل بالبريد ورقم الموبايل
- البريد الإلكتروني + كلمة المرور.
- رقم الموبايل عبر OTP.
- في وضع التجربة بدون Supabase: كود الموبايل التجريبي هو `123456`.
- بعد تفعيل Supabase Auth يمكن تشغيل OTP حقيقي عبر SMS.

### 4. Supabase-ready structure
تمت إضافة:
- `supabase/schema.sql`
- توسعة `src/lib/supabase.ts`
- إضافة `src/services/offlineFirstSync.ts`

الجداول الجاهزة:
- profiles
- grades
- terms
- tracks
- subjects
- units
- lessons
- student_states
- resources
- app_announcements

### 5. Offline fallback
التطبيق يظل يعمل بالبيانات المدمجة لو Supabase غير مفعّل أو النت غير متاح، ومع الربط لاحقًا يمكن استخدام الكاش المحلي.

## خطوات التشغيل Web

```bash
npm install
npm run dev
```

## خطوات بناء Web

```bash
npm run build
```

## خطوات تجهيز Android

```bash
npm install
npm run build
npm run mobile:add
npm run mobile:sync
npm run mobile:open
```

ثم من Android Studio:

```text
Build > Generate Signed Bundle / APK
```

## خطوات Supabase اللاحقة

1. افتح Supabase Project.
2. ادخل SQL Editor.
3. انسخ محتوى `supabase/schema.sql` وشغله.
4. فعّل Email Auth من Authentication.
5. فعّل Phone Auth من Authentication لو عايز OTP حقيقي بالموبايل.
6. أضف في `.env.local`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
GEMINI_API_KEY=YOUR_GEMINI_KEY
```

## ما يحتاج مرحلة لاحقة

- نقل بيانات المنهج بالكامل من ملفات الكود إلى جداول Supabase.
- إضافة لوحة Admin لإدارة الصفوف والمواد والدروس.
- تفعيل SMS Provider في Supabase للموبايل الحقيقي.
- إعداد الدفع الحقيقي للاشتراكات.
- توليد APK/AAB من Android Studio.
