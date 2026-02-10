
import React from 'react';
import { InformationCircleIcon } from './icons';

interface AdminAlertProps {
  pendingCount: number;
  onNavigateToAdmin: () => void;
}

const AdminAlert: React.FC<AdminAlertProps> = ({ pendingCount, onNavigateToAdmin }) => {
  if (pendingCount === 0) return null;

  return (
    <div className="bg-amber-50 border-l-4 border-amber-500 text-amber-800 p-4 rounded-r-lg mb-8 shadow-lg flex items-center justify-between animate-in fade-in">
      <div className="flex items-center">
        <InformationCircleIcon />
        <p className="ml-3 font-medium">
          You have <span className="font-bold">{pendingCount}</span> {pendingCount === 1 ? 'property' : 'properties'} pending approval.
        </p>
      </div>
      <button
        onClick={onNavigateToAdmin}
        className="px-4 py-2 bg-amber-500 text-white text-sm font-semibold rounded-lg hover:bg-amber-600 transition-colors active:scale-95"
      >
        View Dashboard
      </button>
    </div>
  );
};

export default AdminAlert;