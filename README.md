# Task API

A simple task management REST API built with Express and TypeScript.

## Getting Started

```bash
npm install
npm run build
npm start
```

## Development

```bash
npm run dev    # Run with ts-node
npm test       # Run tests
npm run lint   # Run ESLint
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/tasks | List all tasks |
| GET | /api/tasks/:id | Get a task by ID |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /health | Health check |

## Task Schema

```json
{
  "id": "uuid",
  "title": "string",
  "description": "string (optional)",
  "status": "todo | in_progress | done",
  "priority": "low | medium | high",
  "createdAt": "ISO date",
  "updatedAt": "ISO date"
}
```
