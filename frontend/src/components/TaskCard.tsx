import React from 'react';
import { Task } from '../types';
import { Trash2, Clock } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  task: Task;
  onStatusChange: (id: string, status: Task['status']) => void;
  onDelete: (id: string) => void;
}

const priorityColors: Record<Task['priority'], string> = {
  low: 'bg-gray-100 text-gray-600',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

export const TaskCard: React.FC<Props> = ({ task, onStatusChange, onDelete }) => (
  <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between gap-2">
      <div className="flex-1 min-w-0">
        <h3 className={clsx('font-medium text-gray-900 truncate', task.status === 'done' && 'line-through text-gray-400')}>
          {task.title}
        </h3>
        {task.description && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{task.description}</p>
        )}
      </div>
      <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 shrink-0">
        <Trash2 size={16} />
      </button>
    </div>

    <div className="flex items-center gap-2 mt-3 flex-wrap">
      <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-full', priorityColors[task.priority])}>
        {task.priority}
      </span>

      {task.dueDate && (
        <span className="flex items-center gap-1 text-xs text-gray-500">
          <Clock size={12} />
          {new Date(task.dueDate).toLocaleDateString()}
        </span>
      )}

      {task.tags.map(tag => (
        <span key={tag} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
          {tag}
        </span>
      ))}
    </div>

    <div className="mt-3">
      <select
        value={task.status}
        onChange={e => onStatusChange(task.id, e.target.value as Task['status'])}
        className="text-xs border border-gray-200 rounded px-2 py-1 bg-white"
      >
        <option value="todo">To Do</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  </div>
);
