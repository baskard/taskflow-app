import React from 'react';
import { Task } from '../types';
import { TaskCard } from './TaskCard';

interface Props {
  tasks: Task[];
  onStatusChange: (id: string, status: Task['status']) => void;
  onDelete: (id: string) => void;
}

const columns: { key: Task['status']; label: string }[] = [
  { key: 'todo', label: 'To Do' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
];

export const TaskList: React.FC<Props> = ({ tasks, onStatusChange, onDelete }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {columns.map(col => (
      <div key={col.key}>
        <h2 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
          {col.label}
          <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-0.5 rounded-full">
            {tasks.filter(t => t.status === col.key).length}
          </span>
        </h2>
        <div className="space-y-3">
          {tasks
            .filter(t => t.status === col.key)
            .map(task => (
              <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} />
            ))}
        </div>
      </div>
    ))}
  </div>
);
