
import React, { useState } from 'react';
import { User } from '../types';
import { GoogleIcon, UserCircleIcon, LockIcon, CloseIcon } from './icons';
import * as api from '../services/api';

interface LoginProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
  showSuccessMessage: boolean;
  clearSuccessMessage: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToRegister, showSuccessMessage, clearSuccessMessage }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
        const user = await api.login(username, password);
        onLogin(user);
    } catch (err: any) {
        setError(err.message || 'Login failed.');
    } finally {
        setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
        const user = await api.login('google', ''); // Simplified for demo
        onLogin(user);
    } catch (err: any) {
        setError(err.message || 'Login failed.');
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
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 text-white animate-in fade-in-0 duration-1000">
            <div className="text-center mb-10">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter">Property Pulse</h1>
                <p className="mt-4 text-xl text-slate-300">Your Next Home, One Click Away.</p>
            </div>

            <div className="w-full max-w-sm p-8 space-y-6 bg-slate-800/80 rounded-2xl shadow-2xl backdrop-blur-sm border border-slate-700">
                <h2 className="text-2xl font-bold text-center">Sign In</h2>
                
                {showSuccessMessage && (
                  <div className="flex items-center justify-between bg-emerald-900/70 border border-emerald-600 text-emerald-200 text-sm p-3 rounded-md">
                    <span>Registration successful! Please sign in.</span>
                    <button onClick={clearSuccessMessage} className="p-1 rounded-full hover:bg-emerald-800"><CloseIcon /></button>
                  </div>
                )}
                {error && <p className="text-sm text-red-400 text-center bg-red-900/50 p-2 rounded-md">{error}</p>}
                
                <div className="text-xs p-3 bg-slate-900/50 rounded-lg">
                    <p className="font-bold mb-1">Demo Credentials:</p>
                    <ul className="list-disc list-inside ml-2 space-y-1">
                      <li><strong>Admin:</strong> `admin` / `admin`</li>
                      <li><strong>User:</strong> `user` / `user`</li>
                    </ul>
                </div>

                <form className="space-y-4" onSubmit={handleLogin}>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <UserCircleIcon />
                        </div>
                        <input
                          id="username"
                          name="username"
                          type="text"
                          autoComplete="username"
                          required
                          disabled={isLoading}
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="pl-10 block w-full bg-slate-700/50 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 transition disabled:opacity-50"
                          placeholder="Username (admin or user)"
                        />
                    </div>

                    <div className="relative">
                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <LockIcon />
                        </div>
                        <input
                          id="password"
                          name="password"
                          type="password"
                          autoComplete="current-password"
                          required
                          disabled={isLoading}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 block w-full bg-slate-700/50 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 transition disabled:opacity-50"
                          placeholder="Password"
                        />
                    </div>

                    <div className="pt-2">
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 transition active:scale-95 disabled:bg-blue-900 disabled:cursor-not-allowed"
                        >
                          {isLoading ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : 'Sign In'}
                        </button>
                    </div>
                </form>

                <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-slate-700"></div>
                    <span className="flex-shrink mx-4 text-slate-400 text-xs uppercase">OR</span>
                    <div className="flex-grow border-t border-slate-700"></div>
                </div>

                <div>
                    <button
                      onClick={handleGoogleLogin}
                      type="button"
                      disabled={isLoading}
                      className="w-full flex justify-center items-center space-x-3 py-3 px-4 border border-slate-600 rounded-md shadow-sm text-sm font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 transition disabled:opacity-50"
                    >
                      <GoogleIcon />
                      <span>Continue with Google</span>
                    </button>
                </div>

                 <p className="text-center text-sm text-slate-400 pt-2">
                    Don't have an account?{' '}
                    <button onClick={onSwitchToRegister} className="font-medium text-blue-400 hover:text-blue-300 underline">
                      Create one
                    </button>
                  </p>
            </div>
        </div>
    </div>
  );
};

export default Login;
