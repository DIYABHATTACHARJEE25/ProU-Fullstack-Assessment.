# ProU Fullstack Assessment (Vite + React frontend, FastAPI + MongoDB backend)

## What is included
- Frontend: Vite + React (src/pages for Employees, Tasks, Login)
- Backend: FastAPI + Motor (async MongoDB)
- Auth demo (register/login -> JWT)
- CRUD for Employees and Tasks

## Quick run (backend)
1. cd backend
2. python -m venv venv
3. source venv/bin/activate   # windows: venv\Scripts\activate
4. pip install -r requirements.txt
5. copy .env.example to .env and set MONGO_URI and SECRET_KEY
6. uvicorn main:app --reload --host 0.0.0.0 --port 8000

## Quick run (frontend)
1. cd frontend
2. npm install
3. npm run dev
(Open http://localhost:5173)

## Screenshot

📸 Screenshots
Login Page
(Secure entry point with validation)

Employee Dashboard
(Manage team members with ease)

Task Board
(Assign and track project tasks)

## GitHub upload
git init
git add .
git commit -m "ProU fullstack submission"
git branch -M main
git remote add origin https://github.com/<your>/prou-fullstack.git
git push -u origin main

## Deployment hints (bonus)
- Deploy backend on Render or Railway using start.sh or uvicorn command
- Deploy frontend on Netlify / Vercel / Netlify by pointing to frontend folder build
- Use MongoDB Atlas and set MONGO_URI in deploy environment variables


