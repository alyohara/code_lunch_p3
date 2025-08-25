# Fullstack To-Do List App

**Author:** Angel Leonardo Bianco (<angel.leonardo.bianco@gmail.com>)

---

## Project History

- **2025-08-24**: Project initialized. Backend and frontend structure created. Auth, CRUD, and protected routes implemented. Tailwind CSS configured. Documentation and test cases added.
- **2025-08-24**: Added reusable components, HTTP test file, and improved documentation for deployment and usage.

---

## Overview

A fullstack to-do list application with user authentication. Backend uses Node.js, Express, and SQLite (easy to migrate to MongoDB). Frontend is built with React, React Router, and Tailwind CSS. JWT is used for authentication. The project is ready for deployment and includes test cases and usage examples.

---

## Features

- User registration and login (email + password)
- JWT authentication
- Personal to-do list per user
- Add, edit, delete, and mark tasks as done
- Protected routes (frontend)
- Error handling and validation
- Styled with Tailwind CSS
- Ready for deployment (Vercel for frontend, Render/Heroku for backend)
- HTTP test file for backend endpoints

---

## Folder Structure

```
backend/
  models/
  routes/
  middleware/
  .env
  server.js
  package.json
  test.http
frontend/
  src/
    components/
    pages/
    services/
    App.js
    index.css
  tailwind.config.js
  postcss.config.js
  package.json
README.md
README_GITHUB.md
```

---

## Prerequisites

- Node.js >= 18
- npm

---

## Installation & Setup

### 1. Clone the repository

```sh
git clone <your-repo-url>
cd <repo-folder>
```

### 2. Backend Setup

```sh
cd backend
npm install
```

- The `.env` file is already provided:
  ```env
  JWT_SECRET=supersecretkey
  DB_FILE=./database.sqlite
  PORT=4000
  ```
- Start the backend server:
  ```sh
  npm run dev
  ```
- The server will run on [http://localhost:4000](http://localhost:4000)

#### HTTP API Testing
- Use the `test.http` file with the REST Client extension in VS Code to test endpoints.
- Replace `TOKEN` with your JWT after login/register.

### 3. Frontend Setup

```sh
cd ../frontend
npm install
```

- Start the React app:
  ```sh
  npm start
  ```
- The app will run on [http://localhost:3000](http://localhost:3000)

#### Tailwind CSS
- Tailwind is already configured in `tailwind.config.js`, `postcss.config.js`, and `src/index.css`.
- Use Tailwind utility classes in your React components for styling.

---

## Usage

### Register
- Go to `/register` and create a new user.

### Login
- Go to `/login` and log in with your credentials.

### Tasks
- Add, edit, delete, and mark tasks as done.
- All actions are protected and require authentication.

### Logout
- Click the "Logout" button on the tasks page.

---

## Test Cases

1. **Register a new user**
   - Input: Valid email and password
   - Expected: Receives JWT token, redirected to tasks page
2. **Register with existing email**
   - Input: Same email as before
   - Expected: Error message "User already exists"
3. **Login with correct credentials**
   - Input: Valid email and password
   - Expected: Receives JWT token, redirected to tasks page
4. **Login with wrong credentials**
   - Input: Wrong password
   - Expected: Error message "Invalid credentials"
5. **Add a new task**
   - Input: Task title
   - Expected: Task appears in the list
6. **Edit a task**
   - Input: Change task title
   - Expected: Task title updates
7. **Mark task as done**
   - Input: Click checkbox
   - Expected: Task is marked as completed
8. **Delete a task**
   - Input: Click delete
   - Expected: Task is removed from the list
9. **Logout**
   - Input: Click logout
   - Expected: Redirected to login page

---

## Deployment

- **Frontend:** Deploy the `frontend` folder to Vercel.
- **Backend:** Deploy the `backend` folder to Render or Heroku.

---

## Comments & Tips

- The backend uses SQLite for local development. To migrate to MongoDB, replace the logic in `models/user.js` and `models/task.js` with Mongoose models and update the connection in `server.js`.
- The `test.http` file is useful for quickly testing API endpoints without a frontend.
- All sensitive data (JWT secret, DB path) is managed via `.env`.
- The code is commented for clarity and maintainability.
- For any issues, check the logs in the terminal and ensure all dependencies are installed.

---

## Author

Angel Leonardo Bianco (<angel.leonardo.bianco@gmail.com>)

---

## License

This project is for educational and technical leveling purposes.
