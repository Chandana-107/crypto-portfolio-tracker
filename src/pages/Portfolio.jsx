import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchCoinDetails } from '../utils/api';
import { useTheme } from '../context/ThemeContext';

const Portfolio = () => {
    const [portfolio, setPortfolio] = useLocalStorage('portfolio', {});
    const [totalValue, setTotalValue] = useState(0);
    const [loading, setLoading] = useState(true);
    const [transactions, setTransactions] = useLocalStorage('transactions', []);
    const [showTransactionHistory, setShowTransactionHistory] = useState(false);
    const { isDarkMode } = useTheme();

    useEffect(() => {
        const fetchPortfolioValue = async () => {
            setLoading(true);
            let value = 0;
            for (const [coin, amount] of Object.entries(portfolio)) {
                const coinData = await fetchCoinDetails(coin);
                value += coinData.market_data.current_price.usd * amount;
            }
            setTotalValue(value);
            setLoading(false);
        };

        fetchPortfolioValue();
    }, [portfolio]);

    const handleInputChange = (coin, amount) => {
        setPortfolio((prev) => ({
            ...prev,
            [coin]: amount,
        }));
    };

    return (
        <div className={`min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-success-50 to-warning-50 text-gray-900'} transition-all duration-500`}>
            <div className="w-full max-w-full mx-auto p-6">
                <h1 className={`text-4xl font-bold mb-8 text-center animate-fade-in ${isDarkMode ? 'text-dark-primary' : 'bg-gradient-to-r from-success-600 to-warning-600 bg-clip-text text-transparent'}`}>Portfolio</h1>
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className={`animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 ${isDarkMode ? 'border-primary-400' : 'border-primary-500'}`}></div>
                    </div>
                ) : (
                    <div className="max-w-5xl mx-auto">
                        <div className={`rounded-2xl p-8 mb-8 shadow-xl animate-slide-in-left ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold">Total Portfolio Value</h2>
                                <div className="flex space-x-3">
                                    <div className={`px-4 py-2 rounded-full ${isDarkMode ? 'bg-dark-accent' : 'bg-gradient-to-r from-success-100 to-warning-100'}`}>
                                        <span className="text-sm font-medium text-success-600">Live Value</span>
                                    </div>
                                    <button
                                        onClick={() => setShowTransactionHistory(!showTransactionHistory)}
                                        className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                                            isDarkMode
                                                ? 'bg-primary-600 hover:bg-primary-700 text-white'
                                                : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white'
                                        }`}
                                    >
                                        {showTransactionHistory ? 'Hide History' : 'Show History'}
                                    </button>
                                    <button
                                        onClick={() => setPortfolio({})}
                                        className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                                            isDarkMode
                                                ? 'bg-danger-600 hover:bg-danger-700 text-white'
                                                : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white'
                                        }`}
                                        title="Clear all portfolio holdings"
                                    >
                                        Clear Portfolio
                                    </button>
                                </div>
                            </div>
                            <p className="text-5xl font-bold text-success-500">${totalValue.toFixed(2)}</p>
                            <div className="mt-4 flex items-center space-x-2">
                                <div className="w-3 h-3 bg-success-500 rounded-full animate-pulse"></div>
                                <span className={`text-sm ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>Updated in real-time</span>
                            </div>
                        </div>
                        <div className={`rounded-2xl p-8 shadow-xl animate-slide-in-right ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}>
                            <h3 className="text-2xl font-bold mb-6">Your Holdings</h3>
                            {Object.keys(portfolio).length > 0 ? (
                                <div className="space-y-6">
                                    {Object.keys(portfolio).map((coin, index) => (
                                        <div key={coin} className={`flex items-center justify-between p-6 rounded-xl transition-all duration-200 hover:shadow-md animate-fade-in ${isDarkMode ? 'bg-dark-accent hover:bg-opacity-80' : 'bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200'}`} style={{ animationDelay: `${index * 0.1}s` }}>
                                            <div className="flex items-center space-x-6">
                                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-primary-600' : 'bg-primary-500'}`}>
                                                    <span className="text-white font-bold text-lg capitalize">{coin.charAt(0)}</span>
                                                </div>
                                                <div>
                                                    <span className="text-xl font-semibold capitalize">{coin}</span>
                                                    <div className={`text-sm mt-1 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>
                                                        Amount: <span className="font-medium text-primary-600">{portfolio[coin]}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <div className="text-right">
                                                    <div className={`text-sm ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>Current Amount</div>
                                                    <div className="text-lg font-semibold text-success-600">${(portfolio[coin] * 50000).toFixed(2)}</div>
                                                </div>
                                                <input
                                                    type="number"
                                                    value={portfolio[coin]}
                                                    onChange={(e) => handleInputChange(coin, e.target.value)}
                                                    className={`w-28 px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 text-center font-medium ${
                                                        isDarkMode
                                                            ? 'bg-dark-primary border-dark-accent text-dark-primary placeholder-dark-accent focus:bg-dark-secondary'
                                                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
                                                    }`}
                                                    placeholder="0"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-16">
                                    <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full mb-8 ${isDarkMode ? 'bg-dark-secondary' : 'bg-gradient-to-br from-gray-100 to-gray-200'}`}>
                                        <svg className={`w-16 h-16 ${isDarkMode ? 'text-dark-accent' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <p className={`text-2xl font-medium mb-4 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>Your portfolio is empty</p>
                                    <p className={`text-lg ${isDarkMode ? 'text-dark-accent' : 'text-gray-500'}`}>Start building your crypto portfolio by adding some holdings!</p>
                                </div>
                            )}
                        </div>

                        {/* Transaction History Section */}
                        {showTransactionHistory && transactions.length > 0 && (
                            <div className={`rounded-2xl p-8 mt-8 shadow-xl animate-fade-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}>
                                <h3 className="text-2xl font-bold mb-6">Recent Transactions</h3>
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
                                            {transactions.slice(-5).reverse().map((transaction, index) => (
                                                <tr key={index} className={`border-b ${isDarkMode ? 'border-dark-accent' : 'border-gray-100'} hover:bg-opacity-50 transition-colors ${
                                                    isDarkMode ? 'hover:bg-dark-accent' : 'hover:bg-gray-50'
                                                }`}>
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
                                <div className="mt-4 text-center">
                                    <a
                                        href="/transactions"
                                        className={`inline-flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                                            isDarkMode
                                                ? 'bg-primary-600 hover:bg-primary-700 text-white'
                                                : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white'
                                        }`}
                                    >
                                        View All Transactions
                                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Portfolio;