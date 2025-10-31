
import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTheme } from '../context/ThemeContext';

const Alerts = () => {
    const [alerts, setAlerts] = useLocalStorage('alerts', []);
    const [filter, setFilter] = useState('all');
    const { isDarkMode } = useTheme();

    const filteredAlerts = alerts.filter(alert => {
        if (filter === 'all') return true;
        if (filter === 'active') return !alert.triggered;
        if (filter === 'triggered') return alert.triggered;
        return true;
    });

    const deleteAlert = (alertId) => {
        setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    };

    const activeAlerts = alerts.filter(alert => !alert.triggered).length;
    const triggeredAlerts = alerts.filter(alert => alert.triggered).length;

    return (
        <div className={`min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-warning-50 to-accent-50 text-gray-900'} transition-all duration-500`}>
            <div className="w-full max-w-full mx-auto p-6">
                <h1 className={`text-4xl font-bold mb-8 text-center animate-fade-in ${isDarkMode ? 'text-dark-primary' : 'bg-gradient-to-r from-warning-600 to-accent-600 bg-clip-text text-transparent'}`}>🔔 Price Alerts</h1>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-in-left">
                    <div className={`p-6 rounded-2xl shadow-xl animate-bounce-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}>
                        <div className="flex items-center space-x-3 mb-3">
                            <div className="w-3 h-3 bg-warning-500 rounded-full"></div>
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-warning-700'}`}>Active Alerts</p>
                        </div>
                        <p className="text-2xl font-bold text-warning-600">{activeAlerts}</p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>
                            Monitoring prices
                        </p>
                    </div>

                    <div className={`p-6 rounded-2xl shadow-xl animate-bounce-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`} style={{ animationDelay: '0.1s' }}>
                        <div className="flex items-center space-x-3 mb-3">
                            <div className="w-3 h-3 bg-success-500 rounded-full"></div>
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-success-700'}`}>Triggered</p>
                        </div>
                        <p className="text-2xl font-bold text-success-600">{triggeredAlerts}</p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>
                            Alerts activated
                        </p>
                    </div>

                    <div className={`p-6 rounded-2xl shadow-xl animate-bounce-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`} style={{ animationDelay: '0.2s' }}>
                        <div className="flex items-center space-x-3 mb-3">
                            <div className="w-3 h-3 bg-info-500 rounded-full"></div>
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-info-700'}`}>Total Alerts</p>
                        </div>
                        <p className="text-2xl font-bold text-info-600">{alerts.length}</p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>
                            All time
                        </p>
                    </div>
                </div>

                {/* Filter Controls */}
                <div className="mb-6 flex justify-between items-center animate-slide-in-right">
                    <div className="flex items-center space-x-2">
                        <label className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Filter:</label>
                        <div className="flex space-x-2">
                            {[
                                { value: 'all', label: 'All' },
                                { value: 'active', label: '🔔 Active' },
                                { value: 'triggered', label: '✅ Triggered' }
                            ].map(({ value, label }) => (
                                <button
                                    key={value}
                                    onClick={() => setFilter(value)}
                                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 animate-float ${
                                        filter === value
                                            ? `bg-primary-500 text-white shadow-lg`
                                            : isDarkMode
                                            ? 'bg-dark-secondary text-dark-secondary hover:bg-dark-accent hover:text-dark-primary'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                    {alerts.length > 0 && (
                        <button
                            onClick={() => setAlerts([])}
                            className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 animate-bounce-in ${
                                isDarkMode
                                    ? 'bg-danger-600 hover:bg-danger-700 text-white'
                                    : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white'
                            }`}
                        >
                            <div className="flex items-center space-x-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                <span>Clear All Alerts</span>
                            </div>
                        </button>
                    )}
                </div>

                {/* Alerts List */}
                <div className={`rounded-2xl shadow-xl animate-fade-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm overflow-hidden`}>
                    {filteredAlerts.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className={`border-b ${isDarkMode ? 'border-dark-accent' : 'border-gray-200'}`}>
                                    <tr>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Coin</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Condition</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Target Price</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Status</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Created</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredAlerts.map((alert, index) => (
                                        <tr key={alert.id} className={`border-b animate-fade-in ${isDarkMode ? 'border-dark-accent' : 'border-gray-100'} hover:bg-opacity-50 transition-colors ${
                                            isDarkMode ? 'hover:bg-dark-accent' : 'hover:bg-gray-50'
                                        }`} style={{ animationDelay: `${index * 0.05}s` }}>
                                            <td className={`px-6 py-4 text-sm font-medium ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                {alert.coinName} ({alert.coinSymbol?.toUpperCase()})
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    alert.condition === 'above'
                                                        ? 'bg-success-100 text-success-800'
                                                        : 'bg-danger-100 text-danger-800'
                                                }`}>
                                                    {alert.condition.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                ${alert.price.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    alert.triggered
                                                        ? 'bg-success-100 text-success-800'
                                                        : 'bg-warning-100 text-warning-800'
                                                }`}>
                                                    {alert.triggered ? 'Triggered' : 'Active'}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                {new Date(alert.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => deleteAlert(alert.id)}
                                                    className={`p-2 rounded-lg transition-all duration-200 animate-bounce-in ${
                                                        isDarkMode
                                                            ? 'text-danger-400 hover:text-danger-300 hover:bg-dark-accent'
                                                            : 'text-danger-600 hover:text-danger-700 hover:bg-danger-50'
                                                    }`}
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-16 animate-fade-in">
                            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 animate-float ${isDarkMode ? 'bg-dark-secondary' : 'bg-white shadow-lg'}`}>
                                <svg className={`w-12 h-12 ${isDarkMode ? 'text-dark-accent' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-5 5v-5zM4.868 12.683A17.925 17.925 0 0112 21c7.962 0 12-1.21 12-2.683m-12 2.683a17.925 17.925 0 01-7.132-8.317M12 21c4.411 0 8-4.03 8-9s-3.589-9-8-9-8 4.03-8 9a9.06 9.06 0 001.832 5.683L4 21l4.868-8.317z" />
                                </svg>
                            </div>
                            <p className={`text-xl font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>No alerts set</p>
                            <p className={`text-base ${isDarkMode ? 'text-dark-accent' : 'text-gray-500'}`}>Create price alerts from individual coin pages to get notified!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Alerts;
