# Fullstack To-Do List App

Fullstack task management application with JWT authentication, protected routes, and user-scoped CRUD operations.

## Overview

This project includes:

- Backend API with Express + SQLite
- Frontend SPA with React + React Router + Tailwind CSS
- Authentication flow with JWT
- User-specific task lifecycle (create, read, update, delete, complete)

## Core Features

- User registration and login
- JWT-based authentication
- Protected frontend routes
- Personal task list per authenticated user
- CRUD operations for tasks
- Mark tasks as completed
- HTTP request collection for API validation (`backend/test.http`)

## Tech Stack

- Backend: Node.js, Express, SQLite, JWT, bcryptjs
- Frontend: React, React Router, Axios, Tailwind CSS
- Tooling: nodemon, REST Client (`.http`) workflow

## Architecture

```mermaid
flowchart LR
      A[React Frontend] -->|HTTP + JWT| B[Express API]
      B --> C[Auth Middleware]
      B --> D[Task Routes]
      B --> E[User Routes]
      D --> F[(SQLite)]
      E --> F
```

## Repository Structure

```text
backend/
   middleware/
   models/
   routes/
   server.js
   test.http
   package.json
frontend/
   src/
      components/
      pages/
      services/
   package.json
README.md
```

## Local Setup

### 1) Clone

```bash
git clone https://github.com/alyohara/code_lunch_p3.git
cd code_lunch_p3
```

### 2) Backend

```bash
cd backend
npm install
```

Create or update `.env`:

```env
JWT_SECRET=your_strong_jwt_secret
DB_FILE=./database.sqlite
PORT=4000
```

Run backend:

```bash
npm run dev
```

API base URL: `http://localhost:4000`

### 3) Frontend

```bash
cd ../frontend
npm install
npm start
```

Frontend URL: `http://localhost:3000`

## Testing

### Backend API validation

- Open `backend/test.http` with VS Code REST Client extension.
- Execute requests in sequence (register/login/tasks).
- Replace `TOKEN` placeholders with the JWT returned by login.

### Frontend tests

```bash
cd frontend
npm test
```

## Deployment

- Frontend: deploy `frontend` to Vercel (or equivalent static host)
- Backend: deploy `backend` to Render/Heroku/Fly.io with persistent SQLite volume or migrate to managed DB

## Improvement Backlog

- Add automated backend test suite (Jest + Supertest)
- Add request rate limiting and auth hardening
- Add Docker compose for local one-command startup
- Replace SQLite with PostgreSQL for scalable production usage

## Author

Angel Leonardo Bianco (angel.leonardo.bianco@gmail.com)

## License

MIT License. See `LICENSE`.
