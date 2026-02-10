
import React from 'react';
import { HomeIcon, LogoutIcon, DashboardIcon, PlusIcon } from './icons';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (view: 'list' | 'admin' | 'userDashboard') => void;
  onListProperty: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, onNavigate, onListProperty }) => {
  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-20 border-b border-slate-200">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <button onClick={() => onNavigate('list')} className="flex items-center space-x-3 cursor-pointer group">
            <div className="text-blue-700 group-hover:text-blue-600 transition-colors">
                <HomeIcon />
            </div>
            <span className="text-2xl font-bold text-slate-800">Property Pulse</span>
          </button>
          <div className="flex items-center space-x-4">
            {user && (
                 <div className="flex items-center space-x-6">
                    {user.type === 'admin' && (
                        <button onClick={() => onNavigate('admin')} className="flex items-center space-x-2 text-slate-600 hover:text-blue-700 transition-colors font-semibold">
                            <DashboardIcon />
                            <span>Admin Dashboard</span>
                        </button>
                    )}
                     {user.type === 'user' && (
                        <>
                          <button onClick={() => onNavigate('userDashboard')} className="flex items-center space-x-2 text-slate-600 hover:text-blue-700 transition-colors font-semibold">
                              <HomeIcon />
                              <span>My Properties</span>
                          </button>
                          <button onClick={onListProperty} className="flex items-center space-x-2 text-slate-600 hover:text-blue-700 transition-colors font-semibold">
                            <PlusIcon />
                              <span>List Your Property</span>
                          </button>
                        </>
                    )}
                    <div className="flex items-center space-x-4">
                      <span className="text-slate-600 hidden sm:block">
                          Welcome, <span className="font-semibold capitalize">{user.name}</span>
                      </span>
                      <button onClick={onLogout} className="flex items-center space-x-2 text-slate-600 hover:text-blue-700 transition-colors" aria-label="Logout">
                          <LogoutIcon />
                          <span className="hidden md:inline">Logout</span>
                      </button>
                    </div>
                 </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;