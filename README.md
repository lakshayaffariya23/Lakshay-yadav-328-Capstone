# 🚀 AI Productivity Dashboard

A modern **AI-powered productivity dashboard** built using **React (Vite)**.  
This project combines **Tasks, Notes, Calendar, Smart Suggestions, and Weather Widget** into a single interactive UI with a stylish SaaS design.

---

## ✨ Features

- ✅ Task Management (Add / Complete / Delete)
- 📝 Notes Section (Stored using LocalStorage)
- 📅 Interactive Calendar
- 🤖 Smart AI Suggestions (logic-based)
- 🌤 Live Weather Widget (API integrated)
- 🔍 City-based Weather Search
- 🎨 Dynamic UI (color changes based on temperature)
- 🌙 Light / Dark Mode Toggle
- 💾 Data persistence using LocalStorage
- 💎 Modern SaaS-style UI (glass + gradients)

---

## 🛠 Tech Stack

- React (Vite)
- JavaScript (ES6)
- HTML5 + CSS3
- OpenWeather API
- LocalStorage

---

## 📁 Project Structure
src/
├── components/
│ ├── Tasks.jsx
│ ├── Notes.jsx
│ ├── Suggestions.jsx
│ ├── Calendar.jsx
│ ├── Widgets.jsx
│
├── App.jsx
├── main.jsx
├── index.css


---

## ⚙️ Installation & Setup

1. Create project using Vite:
```bash
npm create vite@latest ai-dashboard

2. Navigate to folder:
cd ai-dashboard

3. Install dependencies:
npm install
Run the project:
npm run dev

-------------------------------------------------------------------
🔑 API Setup (Weather)

This project uses OpenWeather API.

👉 Add your API key inside:

src/components/Widgets.jsx

Example:

const API_KEY = "edb6bcc47eb3e6d426ae67f9abf8d8ed"