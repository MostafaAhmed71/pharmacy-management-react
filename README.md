# pharmacy-management-react

نظام إدارة صيدلية أعضاء هيئة التدريس — تطبيق ويب لإدارة بيانات الأدوية والوصفات الطبية والمطالبات الشهرية لأعضاء هيئة التدريس (يبدو جامعي). يجمع بين نسخة ويب ونسخة Desktop عبر Electron.

> الاسم المقترح: **`pharmacy-management-react`**
> المجلد الحالي: `E:\unive`
> آخر تعديل: **2026-06-24**

---

## 🎯 الهدف من المشروع

نظام داخلي لإدارة صيدلية خاصة بأعضاء هيئة التدريس:

- **تسجيل البيانات اليومية** (`DataEntryPage`) — وصفات طبية، أدوية مصروفة.
- **تقارير يومية** (`DailyReportPage`) — ملخص الصرف اليومي.
- **تقارير شهرية** (`MonthlyReportPage`) — إحصائيات شهرية.
- **مراجعة البيانات** (`DataReviewPage`) — للأدمن يتأكد من دقة البيانات.
- **مطالبات شهرية** (`MonthlyClaimPage`) — مطالبات مالية شهرية.
- **لوحة تحكم المستخدمين** (`UsersDashboardPage`) — إدارة الصلاحيات.
- **Auth** عبر `LoginPage` + SplashScreen.

---

## 🛠️ التقنيات المستخدمة

### Frontend
- **React 18.3** + **TypeScript 5.5**
- **Vite 5.4** (build tool)
- **Tailwind CSS 3.4**
- **React Router DOM 6.29**
- **Framer Motion 12** (animations)
- **Firebase 10.8** (Backend: Auth + Firestore + Storage)
- **Lucide React 0.344** (icons)
- **date-fns 2.30** (تاريخ)

### Desktop Wrapper
- **Electron 33.2** + **electron-packager 17.1**
- يحوّل الـ web app لـ Windows/macOS/Linux installer

---

## 📦 هيكل المشروع

```
unive/
├── src/
│   ├── pages/
│   │   ├── auth/LoginPage.tsx
│   │   ├── claims/MonthlyClaimPage.tsx
│   │   ├── reports/
│   │   │   ├── DailyReportPage.tsx
│   │   │   ├── DataReviewPage.tsx
│   │   │   └── MonthlyReportPage.tsx
│   │   ├── DataEntryPage.tsx
│   │   └── UsersDashboardPage.tsx
│   ├── components/
│   │   ├── SplashScreen.tsx
│   │   └── layout/DashboardLayout.tsx
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   └── utils/
├── public/
├── dist/                   # build output
└── package.json
```

### الـ Routes
```
/                   → SplashScreen
/auth               → LoginPage
/dashboard          → DataEntryPage (default)
/dashboard/users    → UsersDashboardPage
/dashboard/daily-report
/dashboard/monthly-report
/dashboard/monthly-claim
/dashboard/review-data
```

---

## 🚀 طريقة التشغيل

### 1) المتطلبات
- Node.js 18+
- حساب Firebase (لو مش متظبط)

### 2) تجهيز Firebase
1. أنشئ مشروع Firebase جديد على [console.firebase.google.com](https://console.firebase.google.com).
2. فعّل **Authentication** (Email/Password).
3. أنشئ **Firestore Database** في production mode.
4. أضف تطبيق ويب وانسخ الـ config.

### 3) متغيرات البيئة
أنشئ ملف `.env.local` في الجذر:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```
*(غيّر الكود في `src/lib/firebase.ts` أو أي ملف config ليستخدم الـ env vars)*

### 4) Development
```bash
cd E:\unive
npm install
npm run dev      # http://localhost:5173
```

### 5) Production build
```bash
npm run build       # → dist/
npm run preview     # معاينة
```

### 6) Desktop (Electron)
```bash
# محتاج تضيف electron main script
npm run build
npx electron-packager dist pharmacy-app --platform=win32 --arch=x64
```

---

## 📝 أوامر مفيدة

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | TypeScript check + Vite build |
| `npm run preview` | معاينة build |
| `npm run lint` | ESLint |

---

## 📅 آخر تعديل

**2026-06-24** — رابع أحدث مشروع.

---

## ⚠️ ملاحظات

- الـ `index.html` title: **"صيدلية اعضاء هيئية التدريس"** (فيه خطأ إملائي "هيئية" بدل "هيئة").
- المشروع مفيش فيه **README** سابقاً — ده أول توثيق ليه.
- Firebase config لازم يتضاف للـ `.env.local` يدوياً — تأكد من إضافة الأسماء الصحيحة في الكود.
- نظام الـ **Electron wrapper** موجود في الـ deps لكن مفيش ملف `electron.js` واضح — محتاج تتحقق من إعدادات الـ desktop build.