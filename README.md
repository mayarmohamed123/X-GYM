# X-Gym — نظام إدارة النادي الرياضي

منصة full-stack لإدارة الأعضاء، الاشتراكات، الحضور، المدفوعات، والتقارير مع **صلاحيات حسب الدور (RBAC)**، وواجهة عربية **RTL** جاهزة لتوسعة i18n لاحقاً.

## هيكل المشروع

| المجلد      | الوصف                                      |
| ----------- | ------------------------------------------ |
| `backend/`  | API — Node.js + Express + TypeScript + Sequelize + MySQL |
| `frontend/` | SPA — React + TypeScript + Vite + Tailwind CSS v4 + TanStack Query |

## المتطلبات

- Node.js 20+
- MySQL 8+

## إعداد قاعدة البيانات

1. أنشئ قاعدة بيانات فارغة، مثلاً: `CREATE DATABASE xgym CHARACTER SET utf8mb4;`
2. انسخ ملف البيئة:

```bash
cd backend
copy .env.example .env
```

عدّل قيم الاتصال و`JWT_*` في `.env`.

3. شغّل الترحيلات ثم البذور:

```bash
npm install
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

## تشغيل الخادم (API)

```bash
cd backend
npm run dev
```

يعمل افتراضياً على `http://localhost:4000` — تحقق من `GET /health`.

## تشغيل الواجهة

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

اضبط `VITE_API_URL` في `frontend/.env` ليطابق عنوان الـ API (مثلاً `http://localhost:4000`).

## حسابات العرض (بعد الـ seed)

| الدور      | البريد                    | كلمة المرور   |
| ---------- | ------------------------- | ------------- |
| مدير       | `admin@xgym.local`        | `Admin123!`   |
| استقبال    | `reception@xgym.local`    | `Reception123!` |
| مدرب (نشط) | `trainer@xgym.local`      | `Trainer123!` |
| مدرب (معلق)| `pending.trainer@xgym.local` | `Trainer123!` — **لا يمكنه تسجيل الدخول حتى الموافقة** |

## المصادقة (JWT)

- **Access token** + **Refresh token** بعد `POST /auth/login`.
- أرسل الهيدر: `Authorization: Bearer <accessToken>`.
- عند انتهاء الـ access: `POST /auth/refresh` مع `{ "refreshToken": "..." }`.
- تسجيل المدرب ذاتياً: `POST /auth/register` ينشئ حساباً بحالة `PENDING` إلى حين موافقة المدير.

## ملخص الـ API

### مصادقة (مع تحديد معدل على المسارات)

- `POST /auth/register` — تسجيل مدرب (PENDING)
- `POST /auth/login`
- `POST /auth/refresh`

### مستخدمون (ADMIN)

- `POST /users` — إنشاء مدرب أو استقبال (ACTIVE فوراً)؛ للمدرب يُنشأ صف `trainers`.
- `GET /users` — فلترة اختيارية: `?role=&status=`
- `PUT /users/:id/approve` — قبول مدرب معلّق
- `PUT /users/:id/reject` — رفض

### أعضاء (ADMIN, RECEPTION)

- `POST /members`
- `GET /members` — `?search=&page=&pageSize=`
- `GET /members/:id` — تفاصيل + اشتراكات + حضور + مدفوعات
- `PUT /members/:id`
- `DELETE /members/:id`

### اشتراكات (ADMIN, RECEPTION)

- `POST /subscriptions`
- `GET /subscriptions` — `?memberId=&status=`
- `PUT /subscriptions/:id`
- `DELETE /subscriptions/:id`  
  (يتم تحديث حالة `EXPIRED` تلقائياً عند تجاوز `endDate` عند القراءة.)

### حضور (ADMIN, RECEPTION)

- `POST /attendance/check-in` — `{ "code": "XGYM:12" | "010..." | "12" }`
- `POST /attendance/check-out` — نفس الحقل `code`
- `GET /attendance/dashboard` — الجلسات المفتوحة وإحصاءات اليوم

### مدفوعات (ADMIN, RECEPTION)

- `POST /payments`
- `GET /payments` — `?memberId=`

### تقارير (ADMIN, RECEPTION)

- `GET /reports/finance?from=YYYY-MM-DD&to=YYYY-MM-DD` — إيرادات، مصروفات (جدول `expenses`)، ربح
- `GET /reports/members` — إحصاءات الأعضاء والاشتراكات
- `GET /reports/attendance?from=&to=` — اتجاهات يومية

### حصص (ADMIN لإنشاء/تعديل؛ القراءة لكل الأدوار مع فلترة المدرب لحصصه فقط)

- `GET /classes`
- `POST /classes`
- `PUT /classes/:id`
- `DELETE /classes/:id`

### مصروفات (ADMIN للإنشاء؛ ADMIN + RECEPTION للعرض)

- `GET /expenses`
- `POST /expenses`

### المدرب (TRAINER)

- `GET /trainers/me` — الملف + الحصص المرتبطة

## الحضور عبر QR / الباركود

الحمولة الموصى بها للرمز: `XGYM:<memberId>` (تُعرض في صفحة تفاصيل العضو). يقبل الـ API أيضاً رقم الهاتف أو رقم العضو كما هو.

## الأمان

- كلمات المرور: **bcrypt**
- حماية المسارات حسب الدور في الـ middleware
- **helmet**، **CORS** (من `CORS_ORIGIN`)، **rate limiting** على مسارات `/auth/*`
- Sequelize يحدّ من حقن SQL عبر الاستعلامات المُعلَمة

## البناء للإنتاج

```bash
cd backend && npm run build && npm start
cd frontend && npm run build && npm run preview
```

---

لأي توسعة لاحقة: استبدال النصوص العربية المضمّنة بوحدة i18n، والإبقاء على حقل `method` في المدفوعات كنص حر لدعم وسائل الدفع المحلية (instapay، محافظ، إلخ).
