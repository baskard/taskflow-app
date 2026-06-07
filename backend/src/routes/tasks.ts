import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import Database from 'better-sqlite3';
import { CreateTaskDTO, UpdateTaskDTO } from '../models/task';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();
const db = new Database(process.env.DB_PATH || ':memory:');

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'todo',
    priority TEXT NOT NULL DEFAULT 'medium',
    assignee_id TEXT,
    created_by TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    due_date TEXT,
    tags TEXT DEFAULT '[]'
  )
`);

router.use(authenticate);

router.get('/', (req: AuthRequest, res) => {
  const tasks = db.prepare('SELECT * FROM tasks WHERE created_by = ? ORDER BY created_at DESC').all(req.userId) as any[];
  return res.json(tasks.map(t => ({ ...t, tags: JSON.parse(t.tags) })));
});

router.post('/', (req: AuthRequest, res) => {
  const { title, description = '', priority = 'medium', assigneeId, dueDate, tags = [] }: CreateTaskDTO = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });

  const id = uuidv4();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO tasks (id, title, description, status, priority, assignee_id, created_by, created_at, updated_at, due_date, tags)
    VALUES (?, ?, ?, 'todo', ?, ?, ?, ?, ?, ?, ?)
  `).run(id, title, description, priority, assigneeId ?? null, req.userId, now, now, dueDate ?? null, JSON.stringify(tags));

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as any;
  return res.status(201).json({ ...task, tags: JSON.parse(task.tags) });
});

router.patch('/:id', (req: AuthRequest, res) => {
  const { id } = req.params;
  const task = db.prepare('SELECT * FROM tasks WHERE id = ? AND created_by = ?').get(id, req.userId);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  const update: UpdateTaskDTO = req.body;
  const now = new Date().toISOString();

  db.prepare(`
    UPDATE tasks SET
      title = COALESCE(?, title),
      description = COALESCE(?, description),
      status = COALESCE(?, status),
      priority = COALESCE(?, priority),
      assignee_id = COALESCE(?, assignee_id),
      due_date = COALESCE(?, due_date),
      tags = COALESCE(?, tags),
      updated_at = ?
    WHERE id = ?
  `).run(
    update.title ?? null,
    update.description ?? null,
    update.status ?? null,
    update.priority ?? null,
    update.assigneeId ?? null,
    update.dueDate ?? null,
    update.tags ? JSON.stringify(update.tags) : null,
    now,
    id
  );

  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as any;
  return res.json({ ...updated, tags: JSON.parse(updated.tags) });
});

router.delete('/:id', (req: AuthRequest, res) => {
  const result = db.prepare('DELETE FROM tasks WHERE id = ? AND created_by = ?').run(req.params.id, req.userId);
  if (result.changes === 0) return res.status(404).json({ error: 'Task not found' });
  return res.status(204).send();
});

export default router;
