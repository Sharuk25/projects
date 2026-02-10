
import React, { useState } from 'react';
import { User } from '../types';
import { GoogleIcon, UserCircleIcon, LockIcon } from './icons';
import * as api from '../services/api';

interface RegisterProps {
  onSwitchToLogin: () => void;
  onRegisterSuccess: () => void;
}

const Register: React.FC<RegisterProps> = ({ onSwitchToLogin, onRegisterSuccess }) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
        await api.register(name, username, password);
        onRegisterSuccess();
    } catch (err: any) {
        setError(err.message || 'Registration failed.');
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-900">
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-30" 
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1974&auto=format&fit=crop')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 text-white animate-in fade-in-0 duration-1000">
            <div className="text-center mb-10">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter">Property Pulse</h1>
                <p className="mt-4 text-xl text-slate-300">Join a community of homeowners and seekers.</p>
            </div>

            <div className="w-full max-w-sm p-8 space-y-6 bg-gray-900/60 rounded-2xl shadow-2xl backdrop-blur-sm border border-slate-700">
                <h2 className="text-2xl font-bold text-center">Create Account</h2>
                
                {error && <p className="text-sm text-red-400 text-center bg-red-900/50 p-2 rounded-md">{error}</p>}
                
                <form className="space-y-6" onSubmit={handleRegister}>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <UserCircleIcon />
                        </div>
                        <input
                          type="text"
                          required
                          disabled={isLoading}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="pl-10 block w-full bg-slate-700/50 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-blue-500 transition disabled:opacity-50"
                          placeholder="Full Name"
                        />
                    </div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <UserCircleIcon />
                        </div>
                        <input
                          type="text"
                          autoComplete="username"
                          required
                          disabled={isLoading}
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="pl-10 block w-full bg-slate-700/50 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-blue-500 transition disabled:opacity-50"
                          placeholder="Username"
                        />
                    </div>

                    <div className="relative">
                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <LockIcon />
                        </div>
                        <input
                          type="password"
                          autoComplete="new-password"
                          required
                          disabled={isLoading}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 block w-full bg-slate-700/50 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-blue-500 transition disabled:opacity-50"
                          placeholder="Password (min. 4 characters)"
                        />
                    </div>

                    <div>
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-blue-500 transition active:scale-95 disabled:bg-blue-900 disabled:cursor-not-allowed"
                        >
                          {isLoading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : 'Sign Up'}
                        </button>
                    </div>
                </form>

                 <p className="text-center text-sm text-slate-400">
                    Already have an account?{' '}
                    <button onClick={onSwitchToLogin} className="font-medium text-blue-500 hover:text-blue-400 underline">
                      Sign In
                    </button>
                  </p>
            </div>
        </div>
    </div>
  );
};

export default Register;