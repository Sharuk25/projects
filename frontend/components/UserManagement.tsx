
import React from 'react';
import { User } from '../types';
import { TrashIcon } from './icons';

interface UserManagementProps {
    users: User[];
    currentUser: User;
    onUpdateUser: (userId: number, updates: Partial<Omit<User, 'id'>>) => void;
    onDeleteUser: (userId: number) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, currentUser, onUpdateUser, onDeleteUser }) => {
    return (
        <div className="mt-6 overflow-x-auto">
            {users.length === 0 ? (
                <p className="text-slate-500 py-8 text-center">No users found.</p>
            ) : (
            <table className="min-w-full bg-white">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider">Username</th>
                        <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider hidden sm:table-cell">Role</th>
                        <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-slate-700">
                    {users.map(user => (
                        <tr key={user.id} className="border-b hover:bg-slate-50 transition-colors">
                            <td className="py-3 px-4 capitalize">{user.name}</td>
                            <td className="py-3 px-4">{user.username}</td>
                            <td className="py-3 px-4 hidden sm:table-cell">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${user.type === 'admin' ? 'bg-violet-100 text-violet-800' : 'bg-sky-100 text-sky-800'}`}>
                                {user.type}
                                </span>
                            </td>
                            <td className="py-3 px-4">
                                <div className="flex items-center space-x-2">
                                    {user.id !== currentUser.id ? (
                                        <>
                                            <button 
                                                onClick={() => onUpdateUser(user.id, { type: user.type === 'admin' ? 'user' : 'admin' })}
                                                className={`font-bold py-1 px-3 rounded text-sm transition ${user.type === 'admin' ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-emerald-500 hover:bg-emerald-600 text-white'}`}
                                            >
                                                {user.type === 'admin' ? 'Make User' : 'Make Admin'}
                                            </button>
                                            <button 
                                                onClick={() => onDeleteUser(user.id)} 
                                                className="p-2 text-slate-600 hover:text-red-600 rounded-lg transition" 
                                                title="Delete User"
                                            >
                                                <TrashIcon />
                                            </button>
                                        </>
                                    ) : (
                                        <span className="text-xs text-slate-400 italic">Current User</span>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            )}
        </div>
    );
};

export default UserManagement;