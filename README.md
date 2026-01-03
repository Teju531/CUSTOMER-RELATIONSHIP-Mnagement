# Simple CRM – React + Supabase

A professional Customer Relationship Management (CRM) web application built using **React (Vite)** and **Supabase**.

This project demonstrates authentication, secure data handling, and a clean dashboard-style UI suitable for real-world use.

---

## 🚀 Features

- 🔐 Email & Password Authentication (Supabase Auth)
- 👥 Customer Management (Add & View Customers)
- 📝 Interaction History per Customer
- 📅 Follow-up Date Tracking
- 🔒 Secure Row Level Security (RLS)
- 🎨 Clean, professional dashboard UI
- ⚡ Fast development with Vite + React

---

## 🛠 Tech Stack

- **Frontend:** React + Vite
- **Backend / DB:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Styling:** CSS (custom dashboard styling)

---

## 📸 Application Flow

1. User logs in or signs up
2. Dashboard displays logged-in user
3. Users can:
   - Add customers
   - View total customers
   - Add interaction notes
   - Set follow-up dates
4. All data is securely stored and isolated per user

---

## 🔐 Security

- Uses Supabase Row Level Security (RLS)
- Users can only access their own customers and interactions
- No backend server required

---

## 🧪 Run Locally

```bash
npm install
npm run dev
