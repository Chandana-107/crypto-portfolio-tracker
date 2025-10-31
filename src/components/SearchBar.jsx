import React from 'react';
import { useTheme } from '../context/ThemeContext';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
    const { isDarkMode } = useTheme();

    return (
        <div className="mb-8">
            <div className="relative max-w-md mx-auto">
                <input
                    type="text"
                    placeholder="Search cryptocurrencies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full pl-12 pr-4 py-4 rounded-2xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 text-lg ${
                        isDarkMode
                            ? 'bg-dark-secondary border-dark-accent text-dark-primary placeholder-dark-accent focus:bg-dark-primary'
                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
                    }`}
                />
                <div className={`absolute left-4 top-4 p-1 rounded-lg ${isDarkMode ? 'bg-primary-600' : 'bg-primary-500'}`}>
                    <svg
                        className="h-5 w-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default SearchBar;