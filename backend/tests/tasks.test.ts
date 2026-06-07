import request from 'supertest';
import app from '../src/app';

let authToken: string;

beforeAll(async () => {
  const res = await request(app).post('/api/users/register').send({
    email: 'test@taskflow.dev',
    password: 'password123',
    name: 'Test User'
  });
  authToken = res.body.token;
});

describe('Tasks API', () => {
  let taskId: string;

  test('POST /api/tasks - creates a task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ title: 'Write unit tests', priority: 'high', tags: ['testing'] });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Write unit tests');
    expect(res.body.status).toBe('todo');
    expect(res.body.tags).toEqual(['testing']);
    taskId = res.body.id;
  });

  test('GET /api/tasks - lists tasks', async () => {
    const res = await request(app)
      .get('/api/tasks')
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('PATCH /api/tasks/:id - updates task status', async () => {
    const res = await request(app)
      .patch(`/api/tasks/${taskId}`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({ status: 'in_progress' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('in_progress');
  });

  test('DELETE /api/tasks/:id - deletes task', async () => {
    const res = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.status).toBe(204);
  });

  test('GET /api/tasks without auth - returns 401', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(401);
  });
});
