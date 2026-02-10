
import React from 'react';
import { Filter } from '../types';

interface FilterControlsProps {
    filters: Filter;
    onFilterChange: (filters: Filter) => void;
    propertyTypes: string[];
}

const FilterControls: React.FC<FilterControlsProps> = ({ filters, onFilterChange, propertyTypes }) => {

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        onFilterChange({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
                 <label htmlFor="minPrice" className="block text-sm font-medium text-slate-700 mb-1">Min Price</label>
                <input
                    type="number"
                    name="minPrice"
                    id="minPrice"
                    placeholder="Any"
                    value={filters.minPrice}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
            </div>
            <div>
                <label htmlFor="maxPrice" className="block text-sm font-medium text-slate-700 mb-1">Max Price</label>
                <input
                    type="number"
                    name="maxPrice"
                    id="maxPrice"
                    placeholder="Any"
                    value={filters.maxPrice}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
            </div>
            <div>
                 <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-1">Property Type</label>
                <select
                    name="type"
                    id="type"
                    value={filters.type}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white"
                >
                    <option value="all">All Types</option>
                    {propertyTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default FilterControls;