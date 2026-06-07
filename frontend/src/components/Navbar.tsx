import React from 'react';
import { CheckSquare, LogOut } from 'lucide-react';

interface Props {
  userName: string;
  onLogout: () => void;
}

export const Navbar: React.FC<Props> = ({ userName, onLogout }) => (
  <nav className="bg-white border-b border-gray-200 px-6 py-4">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-2">
        <CheckSquare className="text-blue-600" size={24} />
        <span className="font-bold text-gray-900 text-lg">TaskFlow</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">Hi, {userName}</span>
        <button
          onClick={onLogout}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  </nav>
);
