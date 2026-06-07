import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('tf_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('tf_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const tasksApi = {
  list: () => api.get('/tasks').then(r => r.data),
  create: (data: { title: string; description?: string; priority?: string; tags?: string[] }) =>
    api.post('/tasks', data).then(r => r.data),
  update: (id: string, data: object) => api.patch(`/tasks/${id}`, data).then(r => r.data),
  delete: (id: string) => api.delete(`/tasks/${id}`),
};

export const usersApi = {
  login: (email: string, password: string) =>
    api.post('/users/login', { email, password }).then(r => r.data),
  register: (email: string, password: string, name: string) =>
    api.post('/users/register', { email, password, name }).then(r => r.data),
  me: () => api.get('/users/me').then(r => r.data),
};
