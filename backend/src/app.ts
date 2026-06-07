import express from 'express';
import cors from 'cors';
import taskRoutes from './routes/tasks';
import userRoutes from './routes/users';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

export default app;
