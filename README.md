# 🏨 Hotel Room Reservation System

این پروژه یک سیستم رزرو اتاق هتل است که با هدف تمرین و پیاده‌سازی معماری فرانت‌اند مدرن، مدیریت وضعیت با RTK Query و طراحی کامپوننت‌محور توسعه داده شده است.

---

## ✨ امکانات کلی پروژه

پروژه از دو بخش اصلی تشکیل شده است:
- **پنل کاربر (User Panel)**
- **پنل ادمین (Admin Panel)**

مسیریابی صفحات با استفاده از **React Router** انجام شده و داده‌ها از طریق **JSON Server** شبیه‌سازی شده‌اند.

---

## 🧠 تکنولوژی‌ها و ابزارهای استفاده شده

- **React + TypeScript**
- **Vite**
- **TailwindCSS**
- **Redux Toolkit + RTK Query**
- **React Router**
- **JSON Server**
- **Atomic Design Pattern**
- **React Toastify**

---

## 📐 معماری پروژه

- طراحی کامپوننت‌ها بر اساس **Atomic Design**
  - atoms
  - molecules
  - organisms
  - pages
- استفاده از **RTK Query (Lazy Queries & Mutations)** برای:
  - دریافت داده‌ها
  - تغییر وضعیت اتاق‌ها
  - حذف و افزودن اتاق‌ها
- مدیریت همگام‌سازی UI بدون رفرش صفحه

---

## 🚀 راه‌اندازی پروژه

```bash
# نصب وابستگی‌ها
npm install

# اجرای json-server
npm run server

# اجرای پروژه
npm run dev

