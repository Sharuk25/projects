

import React, { useState, useEffect, useCallback } from 'react';
import { Property, User } from '../types';
import * as api from '../services/api';
import { BedIcon, BathIcon, RulerIcon, ArrowLeftIcon, ThreeSixtyIcon } from './icons';
import Modal from './Modal';
import ThreeSixtyViewer from './ThreeSixtyViewer';

interface PropertyDetailProps {
  property: Property;
  language: string;
  onBack: () => void;
  user: User | null;
  onProceedToPayment: (property: Property) => void;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property, language, onBack, user, onProceedToPayment }) => {
  const [translatedDescription, setTranslatedDescription] = useState(property.description);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mainImage, setMainImage] = useState(property.imageUrls?.[0] || 'https://picsum.photos/seed/fallback/800/600');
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
  
  const displayPrice = property.listingType === 'rent'
    ? <><span className="text-4xl font-bold text-slate-900">{formatPrice(property.rentPrice || 0)}</span><span className="text-2xl font-medium text-slate-500">/month</span></>
    : <h1 className="text-4xl font-bold text-slate-900">{formatPrice(property.price)}</h1>;

  const actionButtonText = property.listingType === 'rent' ? 'Rent Property' : 'Buy Property';
  
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(`${property.address}, ${property.city}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 animate-in fade-in-0 slide-in-from-bottom-4">
            <div className="mb-6">
                <button onClick={onBack} className="flex items-center space-x-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors">
                    <ArrowLeftIcon />
                    <span>Back to Listings</span>
                </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3">
                    <img className="h-96 w-full object-cover rounded-lg shadow-md mb-4" src={mainImage} alt={`Main view of ${property.address}`} />
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                        {property.imageUrls?.map((url, index) => (
                            <button key={index} onClick={() => setMainImage(url)} className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 rounded-md group">
                                <img 
                                    src={url} 
                                    alt={`Thumbnail ${index + 1}`} 
                                    className={`w-full h-24 object-cover rounded-md cursor-pointer border-2 transition-all ${mainImage === url ? 'border-blue-700 shadow-md' : 'border-transparent opacity-70 group-hover:opacity-100 group-hover:border-slate-300'}`}
                                />
                            </button>
                        ))}
                    </div>
                     {property.imageUrl360 && (
                        <div className="mt-4">
                            <button 
                                onClick={() => setIs360ModalOpen(true)}
                                className="w-full flex items-center justify-center space-x-2 bg-slate-800 text-white py-3 rounded-lg font-semibold hover:bg-slate-900 transition-all duration-300 active:scale-95 transform"
                            >
                                <ThreeSixtyIcon />
                                <span>View 360° Tour</span>
                            </button>
                        </div>
                    )}
                </div>
                <div className="lg:col-span-2 flex flex-col">
                    <div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-baseline gap-2">{displayPrice}</div>
                            <span className={`text-sm font-bold uppercase px-3 py-1.5 rounded-full text-white ${property.listingType === 'rent' ? 'bg-emerald-600' : 'bg-blue-600'}`}>
                              For {property.listingType}
                            </span>
                        </div>
                        <p className="text-2xl text-slate-700 mt-2">{property.address}</p>
                        <p className="text-lg text-slate-500">{property.city}</p>
                        
                        <div className="flex items-center flex-wrap justify-start gap-x-6 gap-y-2 text-slate-600 mt-6 border-t pt-6">
                            <div className="flex items-center space-x-2">
                                <BedIcon />
                                <span className="font-medium">{property.bedrooms}</span>
                                <span>beds</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <BathIcon />
                                <span className="font-medium">{property.bathrooms}</span>
                                <span>baths</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RulerIcon />
                                <span className="font-medium">{property.sqft.toLocaleString()}</span>
                                <span>sqft</span>
                            </div>
                        </div>
                    </div>
                    {user && (
                        <div className="mt-8 flex-grow flex items-end">
                        {property.status === 'approved' && (
                            <button 
                                onClick={() => onProceedToPayment(property)}
                                className="w-full bg-amber-500 text-white py-3 rounded-lg font-bold text-lg hover:bg-amber-600 transition duration-300 shadow-lg transform hover:-translate-y-1 active:scale-95"
                            >
                                {actionButtonText}
                            </button>
                        )}
                        {property.status === 'booked' && (
                            <div className="w-full text-center bg-slate-200 text-slate-600 py-3 rounded-lg font-bold text-lg">
                                This property is booked
                            </div>
                        )}
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3">
                    <h2 className="text-2xl font-bold text-slate-800 mb-3">Description</h2>
                    <div className="text-slate-600 space-y-4 leading-relaxed">
                        {isTranslating ? (
                        <div className="flex items-center justify-center h-24">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                        ) : (
                        <p>{translatedDescription}</p>
                        )}
                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold text-slate-800 mb-3">Location</h2>
                    <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden border">
                        <iframe
                            title="Property Location"
                            src={mapUrl}
                            className="w-full h-full"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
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

export default PropertyDetail;
