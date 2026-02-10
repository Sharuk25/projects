
import React, { useState } from 'react';
import { Property } from '../types';
import { CameraIcon, TrashIcon, CloseIcon } from './icons';

interface PropertyFormProps {
    onSubmit: (data: Omit<Property, 'id' | 'status' | 'bookedByUserId'>) => void;
    initialData?: Property | null;
    propertyTypes: string[];
}

const PropertyForm: React.FC<PropertyFormProps> = ({ onSubmit, initialData, propertyTypes }) => {
    const [listingType, setListingType] = useState<'sale' | 'rent'>(initialData?.listingType || 'sale');
    const [formData, setFormData] = useState({
        address: initialData?.address || '',
        city: initialData?.city || '',
        price: initialData?.price || 0,
        rentPrice: initialData?.rentPrice || 0,
        bedrooms: initialData?.bedrooms || 0,
        bathrooms: initialData?.bathrooms || 0,
        sqft: initialData?.sqft || 0,
        type: initialData?.type || propertyTypes[0] || '',
        description: initialData?.description || '',
        imageUrl360: initialData?.imageUrl360 || '',
    });
    
    const [imageUrls, setImageUrls] = useState<string[]>(initialData?.imageUrls || []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isNumber = type === 'number';
        setFormData(prev => ({ ...prev, [name]: isNumber ? Number(value) : value }));
    };
    
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            files.forEach(file => {
                if (file.type === 'image/jpeg') {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        setImageUrls(prev => [...prev, reader.result as string]);
                    };
                    reader.readAsDataURL(file);
                } else {
                    alert('Please upload only JPG files.');
                }
            });
        }
    };

    const handleRemoveImage = (indexToRemove: number) => {
        setImageUrls(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (imageUrls.length === 0) {
            alert('Please upload at least one image for the property.');
            return;
        }
        const submissionData = {
            ...formData,
            imageUrls,
            listingType,
            price: listingType === 'sale' ? formData.price : 0,
            rentPrice: listingType === 'rent' ? formData.rentPrice : 0,
        };
        onSubmit(submissionData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Property Images (JPG only)</label>
                    <div className="mt-1 group">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-700 hover:text-blue-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                            <div className="w-full flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md hover:border-blue-500 transition-colors">
                                <div className="space-y-1 text-center">
                                    <CameraIcon />
                                    <div className="flex text-sm text-slate-600">
                                        <span className="group-hover:text-blue-700 transition-colors">Upload files</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple accept="image/jpeg" onChange={handleImageChange} />
                                    </div>
                                    <p className="text-xs text-slate-500">Click to select files</p>
                                </div>
                            </div>
                        </label>
                    </div>
                     {imageUrls.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {imageUrls.map((url, index) => (
                                <div key={index} className="relative group">
                                    <img src={url} alt={`Preview ${index}`} className="h-32 w-full object-cover rounded-md" />
                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                                        <button 
                                            type="button"
                                            onClick={() => handleRemoveImage(index)} 
                                            className="h-8 w-8 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                            aria-label="Remove image"
                                        >
                                           <TrashIcon />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700">Listing Type</label>
                    <select value={listingType} onChange={(e) => setListingType(e.target.value as 'sale' | 'rent')} className="mt-1 w-full p-2 border border-slate-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500">
                        <option value="sale">For Sale</option>
                        <option value="rent">For Rent</option>
                    </select>
                </div>
                {listingType === 'sale' ? (
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Price ($)</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                    </div>
                ) : (
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Rent per Month ($)</label>
                        <input type="number" name="rentPrice" value={formData.rentPrice} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-slate-700">Address</label>
                    <input type="text" name="address" value={formData.address} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700">City</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700">Square Feet</label>
                    <input type="number" name="sqft" value={formData.sqft} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700">Bedrooms</label>
                    <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700">Bathrooms</label>
                    <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="md:col-span-2">
                     <label className="block text-sm font-medium text-slate-700">Property Type</label>
                     <select name="type" value={formData.type} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500">
                        {propertyTypes.map(type => <option key={type} value={type}>{type}</option>)}
                     </select>
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700">360° Image URL (Optional)</label>
                    <input type="text" name="imageUrl360" placeholder="https://example.com/image_360.jpg" value={formData.imageUrl360} onChange={handleChange} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700">Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="mt-1 w-full p-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
            </div>
            <div className="flex justify-end pt-4">
                <button type="submit" className="bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-800 transition active:scale-95">
                    {initialData ? 'Save Changes' : 'Submit for Approval'}
                </button>
            </div>
        </form>
    );
};

export default PropertyForm;
