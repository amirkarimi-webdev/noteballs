# Noteballs

یک اپلیکیشن مدرن و ساده برای مدیریت یادداشت‌ها، ساخته‌شده با تکنولوژی‌های روز.

- **Frontend**: Vue 3 (Composition API + TypeScript) + Vite  
- **State Management**: Pinia  
- **UI**: Vuetify 3  
- **Backend & Auth**: Supabase (Auth با OTP، Realtime Database، RLS)  
- **Icons**: Font Awesome + MDI  

## ویژگی‌ها (Features)

- ثبت‌نام و ورود با ایمیل + رمز عبور  
- تأیید ایمیل با کد OTP (۶ رقمی)  
- ایجاد، ویرایش، حذف و مشاهده یادداشت‌های شخصی  
- به‌روزرسانی realtime (تغییرات فوری در همه دستگاه‌ها)  
- Row Level Security (RLS) – هر کاربر فقط یادداشت‌های خودش را می‌بیند  
- اسکلت لودینگ (Skeleton Loading) هنگام بارگذاری  
- نوتیفیکیشن با v-snackbar (پیام موفقیت/خطا)  
- طراحی ریسپانسیو و موبایل‌فرندلی  
- منوی ناوبری با حالت موبایل و دکمه خروج  

## تکنولوژی‌های استفاده‌شده

- Vue 3 + Vite + TypeScript  
- Pinia (state management)  
- Vuetify 3 (UI components)  
- Supabase (Auth, PostgreSQL, Realtime)  
- Bulma 
- @vueuse/core (utilities)  
- v-otp-input (برای ورود کد تأیید)  

## شروع سریع (Quick Start)

### پیش‌نیازها
- Node.js ≥ 18  
- npm / pnpm / yarn  

### نصب و اجرا

1. پروژه را کلون کنید
   ```bash
   git clone https://github.com/YOUR_USERNAME/noteballs.git
   cd noteballs

2. وابستگی‌ها را نصب کنید
   ```bash
   npm install
   #or
   pnpm install

3. فایل محیطی (.env) بسازید
   در ریشه پروژه فایل .env.local ایجاد کنید:
   مقادیر را از داشبورد Supabase → Settings → API کپی کنید.
   ```bash
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJh...
   

4. سرور توسعه را اجرا کنید
   ```bash
   npm run dev
   #or
   pnpm dev

5. مرورگر را باز کنید: 
   ```bash
   http://localhost:5173


## امنیت (Security)
- Row Level Security (RLS) روی جدول notes فعال است
- کاربران فقط می‌توانند یادداشت‌های خودشان را ببینند/ویرایش کنند/حذف کنند
- ستون user_id با auth.uid() مقایسه می‌شود
- تأیید ایمیل با کد OTP برای امنیت بیشتر



