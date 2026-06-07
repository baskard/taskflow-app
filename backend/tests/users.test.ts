import request from 'supertest';
import app from '../src/app';

describe('Users API', () => {
  const email = `user-${Date.now()}@taskflow.dev`;

  test('POST /api/users/register - registers a new user', async () => {
    const res = await request(app).post('/api/users/register').send({
      email,
      password: 'securePass1!',
      name: 'Jane Doe'
    });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.email).toBe(email);
  });

  test('POST /api/users/register - rejects duplicate email', async () => {
    const res = await request(app).post('/api/users/register').send({
      email,
      password: 'anotherpass',
      name: 'Jane Again'
    });
    expect(res.status).toBe(409);
  });

  test('POST /api/users/login - authenticates user', async () => {
    const res = await request(app).post('/api/users/login').send({
      email,
      password: 'securePass1!'
    });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('POST /api/users/login - rejects wrong password', async () => {
    const res = await request(app).post('/api/users/login').send({
      email,
      password: 'wrongpassword'
    });
    expect(res.status).toBe(401);
  });
});
