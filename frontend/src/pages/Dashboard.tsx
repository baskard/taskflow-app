import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { TaskList } from '../components/TaskList';
import { AddTaskModal } from '../components/AddTaskModal';
import { Navbar } from '../components/Navbar';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import { Task } from '../types';

interface Props {
  user: { id: string; name: string; email: string };
  onLogout: () => void;
}

export const Dashboard: React.FC<Props> = ({ user, onLogout }) => {
  const [showModal, setShowModal] = useState(false);
  const { data: tasks = [], isLoading } = useTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const handleStatusChange = (id: string, status: Task['status']) => {
    updateTask.mutate({ id, data: { status } });
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this task?')) deleteTask.mutate(id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userName={user.name} onLogout={onLogout} />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            <p className="text-gray-500 text-sm mt-1">{tasks.length} tasks total</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            <Plus size={18} />
            New Task
          </button>
        </div>

        {isLoading ? (
          <div className="text-center text-gray-400 py-20">Loading tasks...</div>
        ) : (
          <TaskList tasks={tasks} onStatusChange={handleStatusChange} onDelete={handleDelete} />
        )}
      </main>

      {showModal && (
        <AddTaskModal
          onClose={() => setShowModal(false)}
          onCreate={data => createTask.mutate(data)}
        />
      )}
    </div>
  );
};
