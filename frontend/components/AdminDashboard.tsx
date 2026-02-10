

import React, { useState } from 'react';
import { Property, User, Feedback } from '../types';
import { PlusIcon, ArrowLeftIcon, CurrencyDollarIcon, BuildingOfficeIcon, ClockIcon, UsersIcon, EyeIcon, PencilIcon, TrashIcon } from './icons';
import UserManagement from './UserManagement';
import FeedbackManagement from './FeedbackManagement';

interface AdminDashboardProps {
    stats: {
        totalValue: number;
        approvedCount: number;
        pendingCount: number;
        userCount: number;
    };
    pendingProperties: Property[];
    approvedProperties: Property[];
    allUsers: User[];
    allFeedback: Feedback[];
    currentUser: User;
    onApprove: (id: number) => void;
    onReject: (id: number) => void;
    onViewDetails: (property: Property) => void;
    onEditProperty: (property: Property) => void;
    onDeleteProperty: (id: number) => void;
    onAddNew: () => void;
    onBack: () => void;
    onUpdateUser: (userId: number, updates: Partial<Omit<User, 'id'>>) => void;
    onDeleteUser: (userId: number) => void;
    onDeleteFeedback: (feedbackId: string) => void;
}

type Tab = 'pending' | 'approved' | 'users' | 'feedback';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ stats, pendingProperties, approvedProperties, allUsers, allFeedback, currentUser, onApprove, onReject, onViewDetails, onEditProperty, onDeleteProperty, onAddNew, onBack, onUpdateUser, onDeleteUser, onDeleteFeedback }) => {
    const [activeTab, setActiveTab] = useState<Tab>('pending');

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(price);
    };

    const StatCard = ({ icon, title, value, color }: { icon: React.ReactNode, title: string, value: string | number, color: string }) => (
        <div className={`bg-white p-6 rounded-xl shadow-lg flex items-center space-x-4 border-l-4 ${color} transition-transform duration-300 hover:-translate-y-1`}>
            <div className="text-slate-500">{icon}</div>
            <div>
                <p className="text-sm text-slate-500 font-medium">{title}</p>
                <p className="text-2xl font-bold text-slate-800">{value}</p>
            </div>
        </div>
    );

    const propertiesToList = activeTab === 'pending' ? pendingProperties : approvedProperties;

    const renderTabContent = () => {
        switch(activeTab) {
            case 'users':
                return <UserManagement 
                            users={allUsers} 
                            currentUser={currentUser} 
                            onUpdateUser={onUpdateUser} 
                            onDeleteUser={onDeleteUser} 
                        />;
            case 'feedback':
                return <FeedbackManagement feedback={allFeedback} onDelete={onDeleteFeedback} />;
            case 'pending':
            case 'approved':
                return (
                    <div className="mt-6 overflow-x-auto">
                        {propertiesToList.length === 0 ? (
                            <p className="text-slate-500 py-8 text-center">There are no properties in this category.</p>
                        ) : (
                        <table className="min-w-full bg-white">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider">Property</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider">Price</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider hidden md:table-cell">Details</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider hidden sm:table-cell">Status</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-slate-600 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="text-slate-700">
                                {propertiesToList.map(prop => (
                                    <tr key={prop.id} className="border-b hover:bg-slate-50 transition-colors">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center space-x-3">
                                                <img src={prop.imageUrls[0]} alt={prop.address} className="h-12 w-16 object-cover rounded-md hidden sm:block" />
                                                <div>
                                                    <div className="font-medium">{prop.address}</div>
                                                    <div className="text-sm text-slate-500">{prop.city}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">{formatPrice(prop.listingType === 'rent' ? (prop.rentPrice || 0) : prop.price)}</td>
                                        <td className="py-3 px-4 hidden md:table-cell">{prop.bedrooms} bed / {prop.bathrooms} bath</td>
                                        <td className="py-3 px-4 hidden sm:table-cell">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${prop.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                                            {prop.status}
                                        </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center space-x-2">
                                                {activeTab === 'pending' ? (
                                                    <>
                                                        <button onClick={() => onViewDetails(prop)} className="p-2 text-slate-600 hover:text-blue-700 rounded-lg transition" title="View Details"><EyeIcon /></button>
                                                        <button onClick={() => onApprove(prop.id)} className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-1 px-3 rounded text-sm transition">Approve</button>
                                                        <button onClick={() => onReject(prop.id)} className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded text-sm transition">Reject</button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button onClick={() => onEditProperty(prop)} className="p-2 text-slate-600 hover:text-yellow-600 rounded-lg transition" title="Edit"><PencilIcon /></button>
                                                        <button onClick={() => onDeleteProperty(prop.id)} className="p-2 text-slate-600 hover:text-red-600 rounded-lg transition" title="Delete"><TrashIcon /></button>
                                                    </>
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
        }
    }


    return (
        <div className="bg-gray-50 rounded-xl shadow-lg p-4 sm:p-6 md:p-8 animate-in fade-in-0 slide-in-from-bottom-4 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-2">
                <div className="flex items-center gap-4">
                     <button onClick={onBack} className="flex items-center space-x-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors">
                        <ArrowLeftIcon />
                        <span className='hidden sm:inline'>Back</span>
                    </button>
                    <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
                </div>
                <button 
                    onClick={onAddNew}
                    className="flex items-center justify-center space-x-2 bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-800 transition duration-300 active:scale-95"
                >
                    <PlusIcon />
                    <span>Add New Property</span>
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<CurrencyDollarIcon />} title="Total Property Value" value={formatPrice(stats.totalValue)} color="border-emerald-500" />
                <StatCard icon={<BuildingOfficeIcon />} title="Approved Listings" value={stats.approvedCount} color="border-sky-500" />
                <StatCard icon={<ClockIcon />} title="Pending Approval" value={stats.pendingCount} color="border-amber-500" />
                <StatCard icon={<UsersIcon />} title="Total Users" value={stats.userCount} color="border-violet-500" />
            </div>

            {/* Management Section */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="border-b border-slate-200">
                    <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('pending')}
                            className={`${activeTab === 'pending' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors`}
                        >
                            <span>Pending Submissions</span>
                            <span className="ml-2 bg-amber-100 text-amber-700 text-xs font-semibold px-2 py-0.5 rounded-full">{pendingProperties.length}</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('approved')}
                            className={`${activeTab === 'approved' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
                        >
                            <span>All Properties</span>
                        </button>
                         <button
                            onClick={() => setActiveTab('users')}
                            className={`${activeTab === 'users' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors`}
                        >
                            <span>User Management</span>
                             <span className="ml-2 bg-violet-100 text-violet-700 text-xs font-semibold px-2 py-0.5 rounded-full">{allUsers.length}</span>
                        </button>
                         <button
                            onClick={() => setActiveTab('feedback')}
                            className={`${activeTab === 'feedback' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors`}
                        >
                            <span>Feedback</span>
                             <span className="ml-2 bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-0.5 rounded-full">{allFeedback.length}</span>
                        </button>
                    </nav>
                </div>
                {renderTabContent()}
            </div>
        </div>
    );
};

export default AdminDashboard;
