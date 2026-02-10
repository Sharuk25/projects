

import React, { useState, useEffect } from 'react';
import { Filter } from '../types';
import LanguageSelector from './LanguageSelector';
import { SearchIcon } from './icons';

interface HeroSectionProps {
  filters: Filter;
  onFilterChange: (filters: Filter) => void;
  propertyTypes: string[];
  selectedLanguage: string;
  onLanguageChange: (languageCode: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  filters: appliedFilters,
  onFilterChange: onSearch,
  propertyTypes,
  selectedLanguage,
  onLanguageChange,
}) => {
  const [localFilters, setLocalFilters] = useState<Filter>(appliedFilters);

  useEffect(() => {
    setLocalFilters(appliedFilters);
  }, [appliedFilters]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newFilters = { ...localFilters, [name]: value };
    setLocalFilters(newFilters);
    // Instant search on filter change
    onSearch(newFilters);
  };
  
  const handleSearchTermChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const { name, value } = e.target;
     setLocalFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localFilters);
  };

  return (
    <div className="relative rounded-xl overflow-hidden mb-12 shadow-lg animate-in fade-in-0 duration-500">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop')" }}></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
      <div className="relative container mx-auto px-4 py-16 md:py-24 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Discover Your Next Home</h1>
        <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl mx-auto">The premier platform for finding and listing high-quality properties.</p>

        <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-6 rounded-lg shadow-2xl max-w-4xl mx-auto">
          <form onSubmit={handleSearch} className="text-slate-800 text-left space-y-4">
            {/* Main search bar */}
            <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <SearchIcon className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        id="searchTerm"
                        name="searchTerm"
                        placeholder="Search by address, city, or neighborhood..."
                        value={localFilters.searchTerm}
                        onChange={handleSearchTermChange}
                        className="w-full p-4 pl-12 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        aria-label="Search by location"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300 active:scale-95 transform"
                >
                    <SearchIcon />
                    <span>Search</span>
                </button>
            </div>
            
            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                <div>
                    <label htmlFor="listingType" className="sr-only">Listing Type</label>
                    <select id="listingType" name="listingType" value={localFilters.listingType} onChange={handleInputChange} className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white">
                        <option value="all">Sale or Rent</option>
                        <option value="sale">For Sale</option>
                        <option value="rent">For Rent</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="type" className="sr-only">Property Type</label>
                    <select id="type" name="type" value={localFilters.type} onChange={handleInputChange} className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white">
                        <option value="all">All Types</option>
                        {propertyTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="minPrice" className="sr-only">Min Price</label>
                    <input type="number" id="minPrice" name="minPrice" placeholder="Min Price" value={localFilters.minPrice} onChange={handleInputChange} className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>
                <div>
                    <label htmlFor="maxPrice" className="sr-only">Max Price</label>
                    <input type="number" id="maxPrice" name="maxPrice" placeholder="Max Price" value={localFilters.maxPrice} onChange={handleInputChange} className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                </div>
            </div>
            
            <div className="flex justify-start pt-2">
                <LanguageSelector selectedLanguage={selectedLanguage} onLanguageChange={onLanguageChange} />
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
