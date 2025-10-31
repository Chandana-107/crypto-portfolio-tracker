import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/watchlist', label: 'Watchlist' },
        { path: '/portfolio', label: 'Portfolio' },
        { path: '/favorites', label: 'Favorites' },
        { path: '/transactions', label: 'Transactions' },
        { path: '/alerts', label: 'Alerts' }
    ];

    return (
        <nav className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${isDarkMode ? 'bg-dark-primary/90 border-dark-accent text-dark-primary' : 'bg-white/90 border-gray-200 text-gray-900'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDarkMode ? 'bg-primary-600' : 'bg-gradient-to-br from-primary-500 to-primary-600'}`}>
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold">CryptoTracker</span>
                        </div>
                        <div className="hidden md:flex space-x-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                                        location.pathname === item.path
                                            ? `bg-primary-500 text-white shadow-lg`
                                            : `hover:bg-gray-100 ${isDarkMode ? 'hover:bg-dark-secondary text-dark-secondary' : 'text-gray-700'}`
                                    }`}
                                >
                                    <span>{item.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 hover:scale-105 ${
                            isDarkMode
                                ? 'bg-dark-secondary hover:bg-dark-accent text-dark-primary border border-dark-accent'
                                : 'bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200'
                        }`}
                    >
                        {isDarkMode ? (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                                <span>Light</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                                <span>Dark</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;