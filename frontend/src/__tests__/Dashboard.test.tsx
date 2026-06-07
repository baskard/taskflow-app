import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Dashboard } from '../pages/Dashboard';
import { vi } from 'vitest';

vi.mock('../hooks/useTasks', () => ({
  useTasks: () => ({ data: [], isLoading: false }),
  useCreateTask: () => ({ mutate: vi.fn() }),
  useUpdateTask: () => ({ mutate: vi.fn() }),
  useDeleteTask: () => ({ mutate: vi.fn() }),
}));

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe('Dashboard', () => {
  const user = { id: '1', name: 'Alice', email: 'alice@example.com' };

  test('renders navbar with user name', () => {
    render(<Dashboard user={user} onLogout={() => {}} />, { wrapper });
    expect(screen.getByText('Hi, Alice')).toBeInTheDocument();
  });

  test('renders task count', () => {
    render(<Dashboard user={user} onLogout={() => {}} />, { wrapper });
    expect(screen.getByText('0 tasks total')).toBeInTheDocument();
  });

  test('renders New Task button', () => {
    render(<Dashboard user={user} onLogout={() => {}} />, { wrapper });
    expect(screen.getByText('New Task')).toBeInTheDocument();
  });
});
