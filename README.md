# 🤖 AI Resume Analyzer

<div align="center">

![AI Resume Analyzer](https://img.shields.io/badge/AI-Resume%20Analyzer-blue?style=for-the-badge&logo=artificial-intelligence)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb)
![Cohere](https://img.shields.io/badge/Cohere-AI-orange?style=for-the-badge)

**An AI-powered resume screening platform that matches resumes with job descriptions and provides intelligent scoring.**

[🌐 Live Demo](https://ai-resume-analyzer-4qrs.onrender.com) • [📂 Repository](https://github.com/Anamikakumari2005/ai-resume-analyzer)

</div>

---

## ✨ Features

- 🔐 **Google Authentication** — Secure login via Firebase
- 📄 **PDF Resume Upload** — Upload and parse resumes instantly
- 🧠 **AI-Powered Analysis** — Cohere AI matches resume with job description
- 📊 **Match Score** — Get detailed percentage score with feedback
- 📝 **History** — View all previous resume analyses
- 👨‍💼 **Admin Panel** — Manage users and resume results
- 📱 **Fully Responsive** — Works on all devices

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | Firebase, Google OAuth |
| AI | Cohere AI API |
| Deployment | Render (Backend), EC2 (prev) |

---

## 📁 Project Structure

```
ai-resume-analyzer/
├── backend-ai/              # Node.js + Express Backend
│   ├── Controllers/         # Business Logic
│   ├── Models/              # MongoDB Schemas
│   ├── Routes/              # API Routes
│   ├── utils/               # Helper Functions
│   └── index.js             # Entry Point
│
└── frontend/                # React + Vite Frontend
    ├── src/
    │   ├── component/       # UI Components
    │   ├── utils/           # Axios & Firebase Config
    │   ├── App.jsx
    │   └── main.jsx
    └── index.html
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas Account
- Cohere API Key
- Firebase Project

### Backend Setup
```bash
cd backend-ai
npm install
```

Create `.env` file:
```env
MONGODB_URI=your_mongodb_uri
COHERE_API_KEY=your_cohere_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
SESSION_SECRET=your_session_secret
PORT=4000
```

```bash
node index.js
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Live Demo

> 🔗 [https://ai-resume-analyzer-4qrs.onrender.com](https://ai-resume-analyzer-4qrs.onrender.com)

---

## 📸 Screenshots

> Dashboard — Upload resume and paste job description to get AI match score

---

## 🔮 Future Improvements

- [ ] Resume Builder feature
- [ ] Multiple resume comparison
- [ ] Email notifications
- [ ] ATS Score breakdown
- [ ] Download analysis report as PDF

---

## 👩‍💻 Developer

<div align="center">

**Anamika Kumari**

B.Tech Computer Science | Dumka Engineering College, Jharkhand

[![GitHub](https://img.shields.io/badge/GitHub-Anamikakumari2005-black?style=flat&logo=github)](https://github.com/Anamikakumari2005)

</div>

---

<div align="center">
⭐ If you found this project helpful, please give it a star!
</div>
