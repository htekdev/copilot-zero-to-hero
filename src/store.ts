import { Task, CreateTaskInput, UpdateTaskInput } from './types';
import { v4 as uuid } from 'uuid';

// In-memory store — no database needed for the demo
const tasks: Map<string, Task> = new Map();

export function getAllTasks(): Task[] {
  return Array.from(tasks.values());
}

export function getTaskById(id: string): Task | undefined {
  return tasks.get(id);
}

export function createTask(input: CreateTaskInput): Task {
  const now = new Date().toISOString();
  const task: Task = {
    id: uuid(),
    title: input.title,
    description: input.description,
    status: 'todo',
    priority: input.priority || 'medium',
    createdAt: now,
    updatedAt: now,
  };
  tasks.set(task.id, task);
  return task;
}

export function updateTask(id: string, input: UpdateTaskInput): Task | null {
  const task = tasks.get(id);
  if (!task) return null;

  const updated: Task = {
    ...task,
    ...input,
    updatedAt: new Date().toISOString(),
  };
  tasks.set(id, updated);
  return updated;
}

export function deleteTask(id: string): boolean {
  return tasks.delete(id);
}

// Helper to reset store between tests
export function clearTasks(): void {
  tasks.clear();
}

// No filtering or sorting implemented yet — could be improved
// No validation on status transitions (e.g., done -> todo)
// No pagination support
