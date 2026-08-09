# 🚀 Task Management App

<div align="center">

### 📋 Organize. Prioritize. Accomplish.

A modern full-stack task management application built with React, Vite, Node.js, Express.js, and PostgreSQL.

![React](https://img.shields.io/badge/React-Frontend-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-Fast-purple?logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-API-black?logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql)

</div>

---

## 📌 About the Project

**Task Management App** is a full-stack web application designed to help users efficiently create, organize, prioritize, and track their tasks.

Users can create tasks, add descriptions, set priorities and due dates, update task status, search tasks, filter tasks, and delete tasks.

The application uses a React frontend, Node.js/Express backend, and PostgreSQL database.

---

## ✨ Features

- 🔐 User Authentication
- ➕ Create Tasks
- ✏️ Update Tasks
- 🗑️ Delete Tasks
- 🎯 Set Task Priority
- 📅 Set Due Dates
- 📊 Track Task Status
- 🔎 Search Tasks
- 🗂️ Filter Tasks
- 💾 PostgreSQL Database
- 📱 Responsive User Interface

---

## 🛠️ Technologies Used

### Frontend
- ⚛️ React
- ⚡ Vite
- 🌐 HTML5
- 🎨 CSS3
- 📜 JavaScript

### Backend
- 🟢 Node.js
- 🚂 Express.js
- 🔗 REST API
- 🔐 Authentication Middleware

### Database
- 🐘 PostgreSQL

---

## 🏗️ Project Architecture

```text
        👤 USER
           │
           ▼
   ┌─────────────────┐
   │ React + Vite    │
   │    FRONTEND     │
   └────────┬────────┘
            │
         REST API
            │
            ▼
   ┌─────────────────┐
   │ Node.js +       │
   │ Express.js      │
   │    BACKEND      │
   └────────┬────────┘
            │
         SQL Query
            │
            ▼
   ┌─────────────────┐
   │   PostgreSQL    │
   │    DATABASE     │
   └─────────────────┘

📂 Project Structure
Task-Management/
│
├── 📁 client/
│   ├── 📁 public/
│   ├── 📁 src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── 📁 server/
│   ├── 📁 middleware/
│   │   └── auth.js
│   │
│   ├── 📁 models/
│   │   ├── Task.js
│   │   └── user.js
│   │
│   ├── 📁 routes/
│   │   └── taskRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
