Task Manager Application

This is a full-stack Task Manager built as part of a software engineering assignment.
It supports user authentication and basic task management with a clean, modern UI.

Features

User signup & login (JWT based)

Create, update, delete, and complete tasks

Tasks are private to each user

Simple and responsive UI

Tech Stack

Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL

Frontend: Next.js, TypeScript, Tailwind CSS

Project Structure
Task-Manager/
├─ task-manager-backend/
├─ frontend/
└─ README.md

How to Run the Project
Backend
cd task-manager-backend
npm install


Create a .env file:

DATABASE_URL=postgresql://username:password@localhost:5432/taskmanager
JWT_SECRET=your_secret_key
PORT=5000


Run:

npx prisma migrate dev
npm run dev


Backend runs on http://localhost:5000

Frontend
cd frontend
npm install
npm run dev


Frontend runs on http://localhost:3000

Usage

Open the frontend in your browser

Register or login

Manage your tasks

Logout when done

Notes

.env files are excluded from version control

APIs and UI have been tested end-to-end

Author: Rohan Chauhan
