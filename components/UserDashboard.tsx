
import React from 'react';
import { Property, User } from '../types';
import PropertyCard from './PropertyCard';
import { ArrowLeftIcon } from './icons';

interface UserDashboardProps {
  bookedProperties: Property[];
  onBack: () => void;
  onViewProperty: (property: Property) => void;
  user: User;
  language: string;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ bookedProperties, onBack, onViewProperty, user, language }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 animate-in fade-in-0 slide-in-from-bottom-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold text-slate-800">My Properties</h1>
        <button onClick={onBack} className="flex items-center space-x-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors self-start sm:self-center">
          <ArrowLeftIcon />
          <span>Back to Listings</span>
        </button>
      </div>

      {bookedProperties.length === 0 ? (
        <div className="text-center py-16 text-slate-500 text-lg rounded-lg bg-slate-50">
          <p className="font-semibold text-xl text-slate-700">You haven't booked any properties yet.</p>
          <p className="mt-2 text-base">When you buy a property, it will appear here.</p>
           <button onClick={onBack} className="mt-6 bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-800 transition">
              Explore Properties
            </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bookedProperties.map((property, index) => (
             <div key={property.id} className="animate-in fade-in-0 slide-in-from-bottom-4" style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}>
              <PropertyCard
                property={property}
                language={language}
                user={user}
                onDelete={() => {}} // Not applicable
                onEdit={() => {}}   // Not applicable
                onViewDetails={onViewProperty}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
