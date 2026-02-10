
import React from 'react';
import { Feedback } from '../types';
import { TrashIcon } from './icons';

interface FeedbackManagementProps {
    feedback: Feedback[];
    onDelete: (id: string) => void;
}

const FeedbackManagement: React.FC<FeedbackManagementProps> = ({ feedback, onDelete }) => {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="mt-6 space-y-4">
            {feedback.length === 0 ? (
                <p className="text-slate-500 py-8 text-center">No feedback submissions yet.</p>
            ) : (
                feedback.map(item => (
                    <div key={item._id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative group">
                        <p className="text-slate-800 whitespace-pre-wrap">{item.message}</p>
                        <div className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-200">
                            <span>From: <strong className="font-medium capitalize">{item.userName || 'Anonymous'}</strong></span>
                            <span className="mx-2">|</span>
                            <span>{formatDate(item.createdAt)}</span>
                        </div>
                        <button
                            onClick={() => {
                                if (window.confirm('Are you sure you want to delete this feedback?')) {
                                    onDelete(item._id);
                                }
                            }}
                            className="absolute top-2 right-2 p-2 text-slate-400 hover:text-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Delete Feedback"
                            aria-label="Delete Feedback"
                        >
                            <TrashIcon />
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default FeedbackManagement;
