# Osumare Task Management API

A RESTful Task Management API built using Node.js and Express.js. It supports creating, viewing, updating, deleting, filtering, sorting, and paginating tasks.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman for API testing

## Project Setup

1. Clone the repository:
   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:
   ```bash
   cd osumare-task-api
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The server runs at `http://localhost:5050`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Create a Task

**POST** `/tasks`

Request body:
```json
{
  "title": "Learn Node.js",
  "description": "Practice backend development"
}
```

## Update a Task

**PUT** `/tasks/:id`

Request body:
```json
{
  "title": "Learn Express",
  "description": "Build REST APIs",
  "completed": true
}
```

## Pagination, Sorting and Filtering

Examples:

- `/tasks?page=1&limit=5` — Pagination
- `/tasks?sort=asc` — Oldest tasks first
- `/tasks?sort=desc` — Newest tasks first
- `/tasks?completed=true` — Completed tasks
- `/tasks?completed=false` — Pending tasks

These parameters can also be combined.

## Validation and Error Handling

- Task title and description are required.
- Empty title or description is rejected.
- Invalid task IDs return 404.
- Invalid pagination and filter values return 400.
- Unknown routes return 404.
- Unexpected server errors are handled by error middleware.

## Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Task created |
| 400 | Invalid input |
| 404 | Task or route not found |
| 500 | Internal server error |

## Storage

Tasks are stored in an in-memory array. Data resets when the server restarts.

## Testing

All API endpoints were tested using Postman.