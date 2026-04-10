# Task Manager – Full Stack Application

A simple, clean Task Manager application built as a full stack exercise. It allows users to create, view, update, and delete tasks through a responsive React frontend backed by an Express REST API.

## Tech Stack

| Layer    | Technology            |
| -------- | --------------------- |
| Frontend | React 19, Vite        |
| Backend  | Node.js, Express      |
| Storage  | JSON file (persisted) |

## Project Structure

```
Assignment2/
├── backend/
│   ├── server.js             # Express entry point
│   ├── store.js              # In-memory + file-backed task store
│   ├── routes/tasks.js       # CRUD route handlers
│   └── middleware/validate.js# Input validation
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Root component with state management
│   │   ├── api/tasks.js      # API service layer
│   │   └── components/       # TaskForm, TaskList, TaskItem, TaskFilter, ErrorBanner
│   └── vite.config.js        # Vite dev server + proxy config
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### 1. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Start the backend

```bash
cd backend
npm run dev
```

The API server will start on **http://localhost:5000**.

### 3. Start the frontend

In a separate terminal:

```bash
cd frontend
npm run dev
```

The app will be available at **http://localhost:5173**.

> The Vite dev server proxies `/tasks` requests to the backend, so no CORS issues during development.

## API Endpoints

| Method | Endpoint     | Description                   | Body                        |
| ------ | ------------ | ----------------------------- | --------------------------- |
| GET    | `/tasks`     | Retrieve all tasks            | —                           |
| GET    | `/tasks?completed=true\|false` | Filter by status | —                           |
| POST   | `/tasks`     | Create a new task             | `{ "title": "string" }`    |
| PATCH  | `/tasks/:id` | Update title and/or status    | `{ "title?", "completed?" }`|
| DELETE | `/tasks/:id` | Delete a task                 | —                           |

### Example: Create a task

```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'
```

### Response

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2026-04-10T10:00:00.000Z"
}
```

## Features

### Core
- ✅ Create, read, update, and delete tasks
- ✅ Mark tasks as completed / incomplete
- ✅ Loading skeletons and error states with retry
- ✅ Input validation (frontend + backend)
- ✅ Clean JSON error responses

### Bonus
- ✅ **Filter tasks** by All / Active / Completed
- ✅ **Edit task title** inline (double-click or edit button)
- ✅ **Persist tasks** to disk (`backend/data/tasks.json`) — data survives server restarts

## Assumptions & Trade-offs

1. **File-based storage** was chosen over a database to keep the setup simple and zero-dependency. For production use, a database like PostgreSQL or MongoDB would be more appropriate.
2. **No authentication** — the assignment focuses on CRUD fundamentals, so auth was intentionally excluded to keep scope small.
3. **Client-side filtering** — tasks are fetched once and filtered in the browser for a snappier UX; the API also supports server-side filtering via query parameters.
4. **UUID v4** is used for task IDs to avoid sequential-ID guessing and to simplify concurrent usage.
5. **CSS without frameworks** — vanilla CSS with CSS custom properties was used for full control and to demonstrate styling fundamentals without depending on a UI library.

---

*Built for the Full Stack Developer Technical Assessment.*
