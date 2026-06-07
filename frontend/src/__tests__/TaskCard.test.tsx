import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from '../components/TaskCard';
import { Task } from '../types';

const mockTask: Task = {
  id: '1',
  title: 'Test Task',
  description: 'A test description',
  status: 'todo',
  priority: 'high',
  assigneeId: null,
  createdBy: 'user1',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
  dueDate: null,
  tags: ['testing', 'demo'],
};

describe('TaskCard', () => {
  test('renders task title', () => {
    render(<TaskCard task={mockTask} onStatusChange={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  test('shows priority badge', () => {
    render(<TaskCard task={mockTask} onStatusChange={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('high')).toBeInTheDocument();
  });

  test('renders tags', () => {
    render(<TaskCard task={mockTask} onStatusChange={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('testing')).toBeInTheDocument();
    expect(screen.getByText('demo')).toBeInTheDocument();
  });

  test('calls onDelete when trash icon clicked', () => {
    const onDelete = vi.fn();
    render(<TaskCard task={mockTask} onStatusChange={() => {}} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  test('calls onStatusChange on select change', () => {
    const onStatusChange = vi.fn();
    render(<TaskCard task={mockTask} onStatusChange={onStatusChange} onDelete={() => {}} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'in_progress' } });
    expect(onStatusChange).toHaveBeenCalledWith('1', 'in_progress');
  });
});
