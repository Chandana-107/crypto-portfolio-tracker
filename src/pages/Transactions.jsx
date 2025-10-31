import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTheme } from '../context/ThemeContext';

const Transactions = () => {
    const [transactions, setTransactions] = useLocalStorage('transactions', []);
    const [filter, setFilter] = useState('all');
    const { isDarkMode } = useTheme();

    const filteredTransactions = transactions.filter(transaction => {
        if (filter === 'all') return true;
        return transaction.type === filter;
    });

    const totalBuyValue = transactions
        .filter(t => t.type === 'buy')
        .reduce((sum, t) => sum + (t.amount * t.price), 0);

    const totalSellValue = transactions
        .filter(t => t.type === 'sell')
        .reduce((sum, t) => sum + (t.amount * t.price), 0);

    return (
        <div className={`min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-success-50 to-danger-50 text-gray-900'} transition-all duration-500`}>
            <div className="w-full max-w-full mx-auto p-6">
                <h1 className={`text-4xl font-bold mb-8 text-center animate-fade-in ${isDarkMode ? 'text-dark-primary' : 'bg-gradient-to-r from-success-600 to-danger-600 bg-clip-text text-transparent'}`}>📊 Transaction History</h1>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-in-left">
                    <div className={`p-6 rounded-2xl shadow-xl animate-bounce-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}>
                        <div className="flex items-center space-x-3 mb-3">
                            <div className="w-3 h-3 bg-success-500 rounded-full"></div>
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-success-700'}`}>Total Bought</p>
                        </div>
                        <p className="text-2xl font-bold text-success-600">${totalBuyValue.toFixed(2)}</p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>
                            {transactions.filter(t => t.type === 'buy').length} transactions
                        </p>
                    </div>

                    <div className={`p-6 rounded-2xl shadow-xl animate-bounce-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`} style={{ animationDelay: '0.1s' }}>
                        <div className="flex items-center space-x-3 mb-3">
                            <div className="w-3 h-3 bg-danger-500 rounded-full"></div>
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-danger-700'}`}>Total Sold</p>
                        </div>
                        <p className="text-2xl font-bold text-danger-600">${totalSellValue.toFixed(2)}</p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>
                            {transactions.filter(t => t.type === 'sell').length} transactions
                        </p>
                    </div>

                    <div className={`p-6 rounded-2xl shadow-xl animate-bounce-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`} style={{ animationDelay: '0.2s' }}>
                        <div className="flex items-center space-x-3 mb-3">
                            <div className="w-3 h-3 bg-info-500 rounded-full"></div>
                            <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-info-700'}`}>Net Position</p>
                        </div>
                        <p className={`text-2xl font-bold ${(totalBuyValue - totalSellValue) >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
                            ${(totalBuyValue - totalSellValue).toFixed(2)}
                        </p>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>
                            {transactions.length} total transactions
                        </p>
                    </div>
                </div>

                {/* Filter Controls */}
                <div className="mb-6 flex justify-center">
                    <div className="flex items-center space-x-4">
                        <label className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Filter:</label>
                        <div className="flex space-x-2">
                            {[
                                { value: 'all', label: 'All' },
                                { value: 'buy', label: '📈 Buys' },
                                { value: 'sell', label: '📉 Sells' }
                            ].map(({ value, label }) => (
                                <button
                                    key={value}
                                    onClick={() => setFilter(value)}
                                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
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
                        <button
                            onClick={() => setTransactions([])}
                            className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                                isDarkMode
                                    ? 'bg-danger-600 hover:bg-danger-700 text-white'
                                    : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white'
                            }`}
                            title="Clear all transaction history"
                        >
                            Clear Transactions
                        </button>
                    </div>
                </div>

                {/* Transactions List */}
                <div className={`rounded-2xl shadow-xl animate-fade-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm overflow-hidden`}>
                    {filteredTransactions.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className={`border-b ${isDarkMode ? 'border-dark-accent' : 'border-gray-200'}`}>
                                    <tr>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Date</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Type</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Coin</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Amount</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Price</th>
                                        <th className={`px-6 py-4 text-left text-sm font-semibold ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTransactions.map((transaction, index) => (
                                        <tr key={index} className={`border-b animate-fade-in ${isDarkMode ? 'border-dark-accent' : 'border-gray-100'} hover:bg-opacity-50 transition-colors ${
                                            isDarkMode ? 'hover:bg-dark-accent' : 'hover:bg-gray-50'
                                        }`} style={{ animationDelay: `${index * 0.05}s` }}>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                {new Date(transaction.date).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    transaction.type === 'buy'
                                                        ? 'bg-success-100 text-success-800'
                                                        : 'bg-danger-100 text-danger-800'
                                                }`}>
                                                    {transaction.type.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 text-sm font-medium ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                {transaction.coinName} ({transaction.coinSymbol?.toUpperCase()})
                                            </td>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                {transaction.amount}
                                            </td>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                ${transaction.price.toFixed(2)}
                                            </td>
                                            <td className={`px-6 py-4 text-sm font-semibold ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>
                                                ${(transaction.amount * transaction.price).toFixed(2)}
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
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <p className={`text-xl font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>No transactions yet</p>
                            <p className={`text-base ${isDarkMode ? 'text-dark-accent' : 'text-gray-500'}`}>Your transaction history will appear here once you start trading!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Transactions;
