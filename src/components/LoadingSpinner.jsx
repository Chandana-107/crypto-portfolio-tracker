import React from 'react';
import { useTheme } from '../context/ThemeContext';

const LoadingSpinner = () => {
    const { isDarkMode } = useTheme();

    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="text-center">
                <div className="relative mb-6">
                    <div className={`animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 mx-auto ${isDarkMode ? 'border-primary-400' : 'border-primary-500'}`}></div>
                    <div className={`absolute inset-2 animate-spin rounded-full h-8 w-8 border-t-4 border-b-4 mx-auto ${isDarkMode ? 'border-secondary-400' : 'border-secondary-500'} border-opacity-50`}></div>
                    <div className={`absolute inset-4 animate-spin rounded-full h-4 w-4 border-t-4 border-b-4 mx-auto ${isDarkMode ? 'border-accent-400' : 'border-accent-500'} border-opacity-30`}></div>
                </div>
                <p className={`text-xl font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Loading...</p>
            </div>
        </div>
    );
};

export default LoadingSpinner;