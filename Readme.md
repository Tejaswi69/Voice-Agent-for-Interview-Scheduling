# 🗣️ Voice-Driven Interview Scheduling Dashboard

A full-stack web application that allows admins to manage jobs, candidates, and appointments using a voice-driven interface. Built with **React**, **Node.js**, **Express**, **MySQL**, **Vosk (Speech-to-Text)**, **Mozilla TTS**, and **Rasa/Mycroft** for dialog management.

---

## 🚀 Features

- 🌐 Admin Dashboard to:
  - Add/Edit/Delete Jobs
  - Manage Candidates
  - Schedule Interview Appointments
- 🎙️ Voice interaction support using Web Speech API (in browser)
- 📅 Smart time slot scheduling for upcoming weeks
- 🔊 Voice simulator to test interactions (Speech-to-Text & Text-to-Speech)
- 🎯 Modular and scalable frontend using React and Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend:
- React.js (Vite)
- Tailwind CSS
- Web Speech API

### Backend:
- Node.js + Express
- MySQL
- REST APIs

### SETUP BACKEND
- cd server
- npm install
- npm start

### SETUP FRONTEND
- cd client
- npm install
- npm run dev

###  SETUP MySQL
- Create a MySQL database

- Import the schema from /database/schema.sql

- Configure DB credentials in /server/config.js


~~~~###### 🤝Contributing~~~~
- Contributions are welcome! Please fork the repo and submit a pull request.

~~###### **📄 License**~~
- MIT License