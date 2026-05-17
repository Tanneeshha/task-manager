# Task Management Web Application

A full-stack task management application built with **React** (frontend) and **Express + MySQL** (backend). Supports creating, completing, and deleting tasks with priority levels.

> Developed as part of the Software Engineering Internship Technical Assignment for **Effective Risk Management Pty Ltd**.

---

## Project Structure

```
Application/
├── Express - Backend/
│   ├── .env
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
└── React - Frontend/
    ├── src/
    │   ├── components/
    │   │   ├── PriorityBadge.jsx
    │   │   ├── TodoForm.jsx
    │   │   ├── TodoItem.jsx
    │   │   └── TodoList.jsx
    │   ├── assets/
    │   │   └── hero.png
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    └── index.html
```

---

## Tech Stack

| Layer                | Technology           |
|----------------------|----------------------|
| Frontend             | React.js + Vite      |
| Backend              | Node.js + Express.js |
| Database             | MySQL                |
| Database Environment | XAMPP                |
| API Communication    | Axios                |

---

## Prerequisites

Make sure the following are installed before getting started:

- [Node.js](https://nodejs.org/) v18 or higher
- [XAMPP](https://www.apachefriends.org/) (for MySQL via phpMyAdmin)
- npm (comes with Node.js)

---

## Database Setup

### 1. Start XAMPP

Open XAMPP Control Panel and start both **Apache** and **MySQL**.

### 2. Create the database and table

Open [http://localhost/phpmyadmin](http://localhost/phpmyadmin) and run following sql code in SQL tab:

```sql
CREATE DATABASE todo_db;

USE todo_db;

CREATE TABLE todos (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    Title       VARCHAR(255)                              NOT NULL,
    Description TEXT,
    Priority    VARCHAR(50)                               DEFAULT 'Medium',
    status      INT                                       DEFAULT 0,
    created_at  TIMESTAMP                                 DEFAULT CURRENT_TIMESTAMP
);
```

---

## Installation & Setup

### Backend

```bash
# 1. Navigate to the backend folder
cd "Express - Backend"

# 2. Install dependencies
npm install

# 3. Create the .env file and add your configuration
```

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=todo_db
PORT=5000
```

```bash
# 4. Start the server
npm run server
```

Expected output:
```
Server running on port 5000
```

---

### Frontend

```bash
# 1. Navigate to the frontend folder
cd "React - Frontend"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Expected output:
```
Local: http://localhost:5173/
```

---

## API Reference

Base URL: `http://localhost:5000`

### `GET /todos`
Fetch all tasks.

**Response `200`**
```json
[
  {
    "id": 1,
    "Title": "Complete assignment",
    "Description": "Finish internship task",
    "Priority": "High",
    "status": 0,
    "created_at": "2026-05-17T10:00:00.000Z"
  }
]
```

---

### `POST /todos`
Create a new task.

**Request Body**
```json
{
  "formData": {
    "title": "New Task",
    "description": "Task details",
    "priority": "High"
  }
}
```

**Response `201`**
```json
{
  "id": 1,
  "title": "New Task",
  "completed": false
}
```

---

### `PUT /todos/:id`
Toggle the completed status of a task.

**Request Body**
```json
{
  "completed": true
}
```

**Response `200`**
```json
{
  "id": 1,
  "completed": true
}
```

---

### `DELETE /todos/:id`
Delete a task by ID.

**Response `200`**
```json
{
  "message": "Todo deleted successfully"
}
```

---

## Component Overview

| Component           | Responsibility                                                |
|---------------------|---------------------------------------------------------------|
| `App.jsx`           | Global state, API calls (fetch, add, toggle, delete)          |
| `TodoForm.jsx`      | Controlled form with title, description, and priority fields  |
| `TodoList.jsx`      | Splits tasks into **Pending** and **Completed** sections      |
| `TodoItem.jsx`      | Renders a single task with checkbox, badge, and delete button |
| `PriorityBadge.jsx` | Color-coded label for task priority                           |

---

## Features

- **Add tasks** with a title, description, and priority level
- **Complete tasks** by clicking the checkbox — completed tasks move to their own section
- **Delete tasks** with a single click
- **Progress bar** showing how many tasks are done
- **Priority color coding** — red for High, yellow for Medium/Normal, green for Low
- **Empty state** shown when no tasks exist
- **Error banner** when the backend is unreachable
- **Loading state** while tasks are being fetched

---

## Environment Variables

| Variable      | Description                  | Example         |
|---------------|------------------------------|-----------------|
| `DB_HOST`     | MySQL server hostname         | `localhost`     |
| `DB_USER`     | MySQL username                | `root`          |
| `DB_PASSWORD` | MySQL password                | *(empty by default in XAMPP)* |
| `DB_NAME`     | Name of the database          | `todo_db`  |
| `PORT`        | Port for the Express server   | `5000`          |

---

## Default Runtime URLs

| Service    | URL                                    |
|------------|----------------------------------------|
| Frontend   | http://localhost:5173                  |
| Backend    | http://localhost:5000                  |
| phpMyAdmin | http://localhost/phpmyadmin            |

---

## Common Issues

**`running scripts is disabled on this system`**
→ Run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy RemoteSigned
```

**`EADDRINUSE: address already in use :::5000`**
→ Change `PORT` in `.env` (and update the frontend API URL accordingly).

**`ER_ACCESS_DENIED_ERROR`**
→ Check `DB_USER` and `DB_PASSWORD` in your `.env` file.

**`ER_NO_SUCH_TABLE: Table 'todo_db.todos' doesn't exist`**
→ Run the table creation SQL in phpMyAdmin (see [Database Setup](#️-database-setup)).

**`Cannot find module`**
→ Run `npm install` in both the frontend and backend folders.

**Frontend shows a blank page**
→ Open browser developer console, check for errors, and verify the backend API is running and the API URL is correct.

---


##  Author

**Taneesha Lohana**  
Developed for **Effective Risk Management Pty Ltd**
