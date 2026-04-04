# 💻 Support Ticket Portal – Frontend

## 📖 Overview

The frontend is a Single Page Application (SPA) built with React, providing an intuitive UI for managing support tickets.

It interacts with the Laravel backend via REST APIs.

---

## 📚 Documentation

* 📄 SRS Document: https://drive.google.com/<your-srs-link>
* 📘 User Guide: https://drive.google.com/<your-user-guide-link>
* 🧾 Technical Specification: https://drive.google.com/<your-tech-spec-link>

---

## 🎯 Features

* User authentication (Login/Register)
* Manage tickets
* Manage Organisation
* Manage Agent
* Comment system (public/private)
* SLA status display
* Role-based UI (Agent / Client)

---

## 🛠 Tech Stack

* React
* React Router
* Axios
* React Query
* Tailwind CSS
* Vite

---

## 🧩 Architecture

[ React SPA ]
↓
[ Laravel API ]
↓
[ Database ]

---

## 🔌 API Configuration

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8000/api
```

---

## 🚀 Getting Started

```bash
git clone https://github.com/Yin-Nyein-Aye/Support_Ticket_Portal_Frontend
cd React-SupportDesk
npm install
npm run dev
```

---

## 🌐 Access Application

```bash
http://localhost:5173
```

---

## 🔐 Authentication Flow

* Login → receive token
* Store token in local storage
* Attach token in API requests

---

## 🎨 UI Features

* Responsive design
* Role-based dashboards
* Real-time state updates (React Query)

---

## 🔗 Backend Repository

👉 https://github.com/Yin-Nyein-Aye/Support_Ticket_Portal_Backend
