# Task Manager REST API

This is a simple Task Manager project made using Express.js for the backend and HTML, CSS, and JavaScript for the frontend.

## Project Structure

```
task-manager-api/
├── backend/
└── frontend/
```

The backend contains the API, and the frontend is the user interface.

## Task Object

```json
{
  "id": 1,
  "title": "Finish homework",
  "completed": false,
  "priority": "high"
}
```

- `id` is created automatically.
- `title` is required.
- `completed` is `false` by default.
- `priority` can be `low`, `medium`, or `high`.

## How to Run

Go to the backend folder:

```bash
cd backend
npm install
npm run dev
```

The server will run on:

```
http://localhost:5000
```

Then open `frontend/index.html` (or use Live Server).

## API Routes

| Method | Route |
| ------ | ---------------- |
| GET | /api/tasks |
| GET | /api/tasks/:id |
| POST | /api/tasks |
| PATCH | /api/tasks/:id |
| DELETE | /api/tasks/:id |

## Features

- Add a task
- View all tasks
- Update a task
- Delete a task
- Mark a task as completed
- Filter tasks by priority or completion status

## Error Codes

- `400` - Invalid data
- `404` - Task not found
- `500` - Server error

## Middleware Used

- `cors()`
- `express.json()`
- Request logger
- Error handler