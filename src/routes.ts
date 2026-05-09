import { Router, Request, Response } from 'express';
import { getAllTasks, getTaskById, createTask, updateTask, deleteTask } from './store';

const router = Router();

// GET /api/tasks
router.get('/tasks', (_req: Request, res: Response) => {
  const tasks = getAllTasks();
  res.json(tasks);
});

// GET /api/tasks/:id
router.get('/tasks/:id', (req: Request, res: Response) => {
  const task = getTaskById(req.params.id);
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
});

// POST /api/tasks
router.post('/tasks', (req: Request, res: Response) => {
  const { title, description, priority } = req.body;

  // Basic validation — no library, just manual checks
  if (!title || typeof title !== 'string') {
    res.status(400).json({ error: 'Title is required' });
    return;
  }

  if (priority && !['low', 'medium', 'high'].includes(priority)) {
    res.status(400).json({ error: 'Invalid priority' });
    return;
  }

  const task = createTask({ title, description, priority });
  res.status(201).json(task);
});

// PUT /api/tasks/:id
router.put('/tasks/:id', (req: Request, res: Response) => {
  const { title, description, status, priority } = req.body;

  // No validation on status transitions — a gap to fix
  if (status && !['todo', 'in_progress', 'done'].includes(status)) {
    res.status(400).json({ error: 'Invalid status' });
    return;
  }

  const task = updateTask(req.params.id, { title, description, status, priority });
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
});

// DELETE /api/tasks/:id
router.delete('/tasks/:id', (req: Request, res: Response) => {
  const deleted = deleteTask(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.status(204).send();
});

export default router;
