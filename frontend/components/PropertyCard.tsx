

import React, { useState, useEffect, useCallback } from 'react';
import { Property, User } from '../types';
import * as api from '../services/api';
import { BedIcon, BathIcon, RulerIcon, TrashIcon, PencilIcon, ThreeSixtyIcon } from './icons';
import Modal from './Modal';
import ThreeSixtyViewer from './ThreeSixtyViewer';

interface PropertyCardProps {
  property: Property;
  language: string;
  user: User | null;
  onDelete: (id: number) => void;
  onEdit: (property: Property) => void;
  onViewDetails: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, language, user, onDelete, onEdit, onViewDetails }) => {
  const [translatedDescription, setTranslatedDescription] = useState(property.description);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [is360ModalOpen, setIs360ModalOpen] = useState(false);

  const handleTranslation = useCallback(async () => {
    if (language === 'en' || !language) {
      setTranslatedDescription(property.description);
      setError(null);
      return;
    }

    setIsTranslating(true);
    setError(null);
    try {
      const translation = await api.translateText(property.description, language);
      setTranslatedDescription(translation);
    } catch (e) {
      setError('Failed to translate description. Please try again.');
      setTranslatedDescription(property.description); // Revert on error
      console.error(e);
    } finally {
      setIsTranslating(false);
    }
  }, [language, property.description]);

  useEffect(() => {
    handleTranslation();
  }, [handleTranslation]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const coverImage = property.imageUrls && property.imageUrls.length > 0
    ? property.imageUrls[0]
    : 'https://picsum.photos/seed/fallback/600/400';

  const displayPrice = property.listingType === 'rent'
    ? `${formatPrice(property.rentPrice || 0)} / mo`
    : formatPrice(property.price);

  return (
    <>
      <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 flex flex-col h-full hover:shadow-2xl hover:-translate-y-2">
         {property.status === 'booked' && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10 rounded-xl">
            <span className="text-white text-3xl font-bold border-4 border-white/80 py-2 px-6 rounded-lg transform -rotate-12 select-none">
              BOOKED
            </span>
          </div>
        )}
        <div className="overflow-hidden relative">
          <img className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105" src={coverImage} alt={`View of ${property.address}`} />
           <div className={`absolute top-3 right-3 text-xs font-bold uppercase px-3 py-1 rounded-full text-white ${property.listingType === 'rent' ? 'bg-emerald-600' : 'bg-blue-600'}`}>
            For {property.listingType}
          </div>
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex-grow">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-gray-900">{displayPrice}</h3>
                <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">{property.type}</span>
              </div>
              <p className="text-lg text-slate-800 mt-1 font-medium">{property.address}</p>
              <p className="text-sm text-slate-500">{property.city}</p>
              <div className="flex items-center justify-start space-x-6 text-slate-600 mt-4 border-t pt-4">
                  <div className="flex items-center space-x-2">
                      <BedIcon />
                      <span>{property.bedrooms} beds</span>
                  </div>
                  <div className="flex items-center space-x-2">
                      <BathIcon />
                      <span>{property.bathrooms} baths</span>
                  </div>
                  <div className="flex items-center space-x-2">
                      <RulerIcon />
                      <span>{property.sqft.toLocaleString()} sqft</span>
                  </div>
              </div>
              <div className="mt-4 text-slate-600 text-sm h-24 overflow-y-auto pr-2">
                  {isTranslating ? (
                  <div className="flex items-center justify-center h-full">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                  ) : (
                  <p>{translatedDescription}</p>
                  )}
                  {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
              </div>
          </div>
          <div className="mt-6 flex items-center space-x-2">
              <button 
                onClick={() => onViewDetails(property)}
                disabled={property.status === 'booked'}
                className="w-full bg-blue-700 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition-all duration-300 disabled:bg-slate-300 disabled:cursor-not-allowed active:scale-95 transform"
              >
                View Details
              </button>
              {property.imageUrl360 && property.status !== 'booked' && (
                  <button
                      onClick={() => setIs360ModalOpen(true)}
                      className="p-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-blue-500 hover:text-white transition-colors duration-300"
                      aria-label="View 360 tour"
                  >
                      <ThreeSixtyIcon />
                  </button>
              )}
              {user?.type === 'admin' && property.status !== 'booked' && (
                <>
                  <button 
                    onClick={() => onEdit(property)}
                    className="p-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-yellow-400 hover:text-white transition-colors duration-300"
                    aria-label="Edit property"
                  >
                      <PencilIcon />
                  </button>
                  <button 
                    onClick={() => onDelete(property.id)}
                    className="p-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-red-500 hover:text-white transition-colors duration-300"
                    aria-label="Delete property"
                  >
                      <TrashIcon />
                  </button>
                </>
              )}
          </div>
        </div>
      </div>
      {is360ModalOpen && property.imageUrl360 && (
          <Modal onClose={() => setIs360ModalOpen(false)} title="360° Property Tour">
              <ThreeSixtyViewer imageUrl={property.imageUrl360} />
          </Modal>
      )}
    </>
  );
};

export default PropertyCard;
