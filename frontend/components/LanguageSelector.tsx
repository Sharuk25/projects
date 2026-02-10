
import React from 'react';
import { LANGUAGES } from '../constants';
import { LanguageIcon } from './icons';

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (languageCode: string) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onLanguageChange }) => {
  return (
    <div className="relative inline-block w-full md:w-auto">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
        <LanguageIcon />
      </div>
      <select
        value={selectedLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="appearance-none w-full bg-white border border-slate-300 text-slate-700 py-3 pl-10 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {LANGUAGES.map(lang => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
  );
};

export default LanguageSelector;