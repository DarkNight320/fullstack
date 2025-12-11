# Fullstack Engineer Technical Challenge

This repository contains a minimal TypeScript fullstack example implementing the challenge requirements.

Structure:
- `backend/` - NestJS backend (TypeScript, TypeORM, SQLite)
- `frontend/` - Next.js frontend (TypeScript)

Prerequisites
- Node.js >= 20
- npm or yarn

Environment
- Copy `.env` files in both `backend` and `frontend` as needed. A root `.env` with sane defaults is provided.

Install & Run (from `fullstack` folder):

1. Install dependencies

```
cd backend
npm install
cd ../frontend
npm install
```

2. Start backend (development)

```
cd backend
npm run start:dev
```

3. Start frontend

```
cd frontend
npm run dev
```

Notes
- The frontend uses Google Identity Services to obtain an ID token from the browser and posts it to `POST /auth/login/google`.
- The backend verifies the Google ID token, creates or finds a user, and issues a JWT stored in an HttpOnly cookie so sessions persist between visits.
- Default `.env` values are provided but you should set `GOOGLE_CLIENT_ID` to a real client id to fully test Google Sign-In.
