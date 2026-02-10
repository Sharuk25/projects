
import React from 'react';
import { Property, User } from '../types';
import PropertyCard from './PropertyCard';

interface FeaturedPropertiesProps {
  properties: Property[];
  language: string;
  user: User | null;
  onDeleteProperty: (id: number) => void;
  onEditProperty: (property: Property) => void;
  onViewProperty: (property: Property) => void;
}

const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({ properties, language, user, onDeleteProperty, onEditProperty, onViewProperty }) => {
  if (properties.length === 0) {
    return null;
  }

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-slate-800 mb-6">Featured Listings</h2>
      <div className="flex overflow-x-auto space-x-8 pb-6 -mb-6">
        {properties.map((property, index) => (
          <div 
            key={property.id} 
            className="flex-shrink-0 w-full sm:w-[45%] md:w-[32%] lg:w-[31%] xl:w-[24%] animate-in fade-in-0"
            style={{ animationDelay: `${index * 75}ms`, animationFillMode: 'backwards' }}
          >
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

export default FeaturedProperties;