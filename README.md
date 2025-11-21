# SmartCardio Full Stack Project

This repository contains:

- `backend/` — Node.js + Express + MongoDB + Socket.IO API
- `frontend/` — React (Vite) frontend for SmartCardio login/signup and dashboard base

## Backend

```bash
cd backend
npm install
npm run dev
# or: npm start
```

Configure `.env` as needed.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

By default, frontend calls backend at `http://localhost:4000`.  
In production, set `VITE_API_URL` environment variable on the frontend hosting provider.
