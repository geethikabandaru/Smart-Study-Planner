# 📚 Smart Study Planner

## 🧠 Overview
The **Smart Study Planner** is a web-based application designed to help students manage their study time effectively, reduce exam stress, and improve productivity.

It allows students to plan subjects, track exams, monitor progress, and prioritize study tasks intelligently.

This project was built as part of a **Hackathon Challenge** to solve a real-world student problem using technology.

---

## 🚀 Features
- 📘 Subject-wise study planning  
- 🗓️ Exam and deadline tracking  
- 📆 Daily / weekly study organization  
- 📊 Progress tracking  
- ⚡ Smart prioritization logic (extendable)

---

## 🛠️ Tech Stack
- **Backend:** Python (Flask)
- **Frontend:** HTML, CSS, JavaScript
- **Data Storage:** JSON file
- **Tools Used:** VS Code, Web Browser

---

## 📂 Project Structure
smart-study-planner/
├── app.py
├── requirements.txt
├── templates/
│ └── index.html
├── static/
│ ├── style.css
│ └── script.js
└── data/
└── study_data.json

## ▶️ How to Run the Project

### 1️⃣ Install Dependencies
Make sure Python is installed, then run:
```bash
pip install -r requirements.txt
2️⃣ Start the Application
bash
Copy code
python app.py
3️⃣ Open in Browser
cpp
Copy code
http://127.0.0.1:5000
Smart Prioritization Logic (Concept)

The planner is designed to support smart task prioritization using a formula such as:

Priority = Difficulty / Days Remaining


This helps students focus more on:

Difficult subjects

Exams that are closer
