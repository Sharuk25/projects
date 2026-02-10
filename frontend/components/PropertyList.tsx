
import React from 'react';
import { Property, User } from '../types';
import PropertyCard from './PropertyCard';

interface PropertyListProps {
  properties: Property[];
  language: string;
  user: User | null;
  onDeleteProperty: (id: number) => void;
  onEditProperty: (property: Property) => void;
  onViewProperty: (property: Property) => void;
}

const PropertyList: React.FC<PropertyListProps> = ({ properties, language, user, onDeleteProperty, onEditProperty, onViewProperty }) => {
  if (properties.length === 0) {
    return <div className="text-center py-16 text-slate-500 text-lg">No properties match your current filters.</div>;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">All Properties</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property, index) => (
          <div key={property.id} className="animate-in fade-in-0 slide-in-from-bottom-4" style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}>
            <PropertyCard 
                property={property} 
                language={language}
                user={user}
                onDelete={onDeleteProperty}
                onEdit={onEditProperty}
                onViewDetails={onViewProperty}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyList;