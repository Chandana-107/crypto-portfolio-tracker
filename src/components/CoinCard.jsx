

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CoinCard = ({ coin, onAddToWatchlist, onRemove, coinId, price, onAddToPortfolio, showPortfolioButton = true }) => {
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();
    const [favorites, setFavorites] = useLocalStorage('favorites', []);
    const [showPortfolioModal, setShowPortfolioModal] = useState(false);
    const [portfolioAmount, setPortfolioAmount] = useState('');
    const [showBuySellModal, setShowBuySellModal] = useState(false);
    const [transactionType, setTransactionType] = useState('buy');
    const [transactionAmount, setTransactionAmount] = useState('');
    const [showAlertModal, setShowAlertModal] = useState(false);
    const [alertPrice, setAlertPrice] = useState('');
    const [alertCondition, setAlertCondition] = useState('above');
    const [transactions, setTransactions] = useLocalStorage('transactions', []);
    const [alerts, setAlerts] = useLocalStorage('alerts', []);
    const [portfolio, setPortfolio] = useLocalStorage('portfolio', {});

    // Handle different coin data structures
    const displayCoin = coin || { id: coinId, name: 'Unknown', symbol: 'UNK', current_price: price || 0, price_change_percentage_24h: 0, market_cap: 0 };

    const isFavorite = favorites.includes(displayCoin.id);

    const toggleFavorite = (e) => {
        e.stopPropagation();
        if (isFavorite) {
            setFavorites(favorites.filter(id => id !== displayCoin.id));
        } else {
            setFavorites([...favorites, displayCoin.id]);
        }
    };

    const handleAddToPortfolio = () => {
        if (portfolioAmount && parseFloat(portfolioAmount) > 0) {
            onAddToPortfolio(displayCoin, parseFloat(portfolioAmount));
            setShowPortfolioModal(false);
            setPortfolioAmount('');
        }
    };

    const handleTransaction = () => {
        if (transactionAmount && parseFloat(transactionAmount) > 0) {
            const transaction = {
                id: Date.now(),
                coinId: displayCoin.id,
                coinName: displayCoin.name,
                coinSymbol: displayCoin.symbol,
                type: transactionType,
                amount: parseFloat(transactionAmount),
                price: displayCoin.current_price,
                date: new Date().toISOString(),
                total: parseFloat(transactionAmount) * displayCoin.current_price
            };

            setTransactions(prev => [transaction, ...prev]);

            // Update portfolio
            if (transactionType === 'buy') {
                setPortfolio(prev => ({
                    ...prev,
                    [displayCoin.id]: (prev[displayCoin.id] || 0) + parseFloat(transactionAmount)
                }));
            } else {
                setPortfolio(prev => ({
                    ...prev,
                    [displayCoin.id]: Math.max(0, (prev[displayCoin.id] || 0) - parseFloat(transactionAmount))
                }));
            }

            setShowBuySellModal(false);
            setTransactionAmount('');
        }
    };

    const handleSetAlert = () => {
        if (alertPrice && parseFloat(alertPrice) > 0) {
            const alert = {
                id: Date.now(),
                coinId: displayCoin.id,
                coinName: displayCoin.name,
                coinSymbol: displayCoin.symbol,
                price: parseFloat(alertPrice),
                condition: alertCondition,
                triggered: false,
                createdAt: new Date().toISOString()
            };

            setAlerts(prev => [...prev, alert]);
            setShowAlertModal(false);
            setAlertPrice('');
        }
    };

    return (
        <>
            <div
                className={`rounded-2xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl hover:transform hover:scale-105 animate-fade-in ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}
            >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isDarkMode ? 'bg-primary-600' : 'bg-gradient-to-br from-primary-500 to-primary-600'}`}>
                        <span className="text-white font-bold text-lg capitalize">{displayCoin.name.charAt(0)}</span>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">{displayCoin.name}</h2>
                        <p className={`text-sm font-medium uppercase ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>{displayCoin.symbol}</p>
                    </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${displayCoin.price_change_percentage_24h >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {displayCoin.price_change_percentage_24h >= 0 ? '+' : ''}{displayCoin.price_change_percentage_24h?.toFixed(2) || '0.00'}%
                </div>
            </div>

            <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>Price</span>
                    <span className="text-3xl font-bold text-green-600">${displayCoin.current_price?.toLocaleString() || '0.00'}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>Market Cap</span>
                    <span className={`text-lg font-semibold ${isDarkMode ? 'text-dark-primary' : 'text-gray-700'}`}>${displayCoin.market_cap?.toLocaleString() || '0'}</span>
                </div>
            </div>

                <div className="space-y-3">
                <button
                    className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 animate-bounce-in shadow-md hover:shadow-lg ${
                        isDarkMode
                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                            : 'bg-blue-500 hover:bg-blue-600 text-white'
                    }`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onAddToWatchlist(displayCoin);
                    }}
                    title="Add to watchlist for monitoring"
                >
                    <div className="flex items-center justify-center space-x-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        <span>+ Add to Watchlist</span>
                    </div>
                </button>

                <div className="grid grid-cols-4 gap-3">
                    {showPortfolioButton && onAddToPortfolio && (
                        <button
                            className={`py-3 px-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 flex flex-col items-center justify-center space-y-1 ${
                                isDarkMode
                                    ? 'bg-secondary-600 hover:bg-secondary-700 text-white shadow-lg hover:shadow-xl'
                                    : 'bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white shadow-lg hover:shadow-xl'
                            }`}
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowPortfolioModal(true);
                            }}
                            title="Add cryptocurrency to your portfolio holdings"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-xs font-semibold">Portfolio</span>
                        </button>
                    )}

                    <button
                        className={`py-3 px-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 flex flex-col items-center justify-center space-y-1 ${
                            isDarkMode
                                ? 'bg-success-600 hover:bg-success-700 text-white shadow-lg hover:shadow-xl'
                                : 'bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700 text-white shadow-lg hover:shadow-xl'
                        }`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setTransactionType('buy');
                            setShowBuySellModal(true);
                        }}
                        title="Buy cryptocurrency"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        <span className="text-xs font-semibold">Buy</span>
                    </button>

                    <button
                        className={`py-3 px-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 flex flex-col items-center justify-center space-y-1 ${
                            isDarkMode
                                ? 'bg-danger-600 hover:bg-danger-700 text-white shadow-lg hover:shadow-xl'
                                : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white shadow-lg hover:shadow-xl'
                        }`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setTransactionType('sell');
                            setShowBuySellModal(true);
                        }}
                        title="Sell cryptocurrency"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                        <span className="text-xs font-semibold">Sell</span>
                    </button>

                    <button
                        className={`py-3 px-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 flex flex-col items-center justify-center space-y-1 ${
                            isDarkMode
                                ? 'bg-warning-600 hover:bg-warning-700 text-white shadow-lg hover:shadow-xl'
                                : 'bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 text-white shadow-lg hover:shadow-xl'
                        }`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowAlertModal(true);
                        }}
                        title="Set price alert"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.868 12.683A17.925 17.925 0 0112 21c7.962 0 12-1.21 12-2.683m-12 2.683a17.925 17.925 0 01-7.132-8.317M12 21c4.411 0 8-4.03 8-9s-3.589-9-8-9-8 4.03-8 9a9.06 9.06 0 001.832 5.683L4 21l4.868-8.317z" />
                        </svg>
                        <span className="text-xs font-semibold">Alert</span>
                    </button>
                </div>

                {onRemove && (
                    <button
                        className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 ${
                            isDarkMode
                                ? 'bg-danger-600 hover:bg-danger-700 text-white shadow-lg hover:shadow-xl'
                                : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white shadow-lg hover:shadow-xl'
                        }`}
                        onClick={(e) => {
                            e.stopPropagation();
                            onRemove(displayCoin.id);
                        }}
                        title="Remove from watchlist"
                    >
                        <div className="flex items-center justify-center space-x-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            <span>Remove from Watchlist</span>
                        </div>
                    </button>
                )}
            </div>

            {/* Portfolio Modal */}
            {showPortfolioModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`rounded-2xl p-6 max-w-md w-full ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} shadow-2xl`}>
                        <h3 className="text-xl font-bold mb-4">Add {displayCoin.name} to Portfolio</h3>
                        <div className="mb-4">
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>
                                Amount to Add:
                            </label>
                            <input
                                type="number"
                                value={portfolioAmount}
                                onChange={(e) => setPortfolioAmount(e.target.value)}
                                placeholder="Enter amount"
                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-dark-primary border-dark-accent text-dark-primary placeholder-dark-accent'
                                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                                }`}
                                min="0"
                                step="0.000001"
                            />
                        </div>
                        <div className="flex space-x-3">
                            <button
                                onClick={handleAddToPortfolio}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-secondary-600 hover:bg-secondary-700 text-white'
                                        : 'bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white'
                                }`}
                            >
                                Add to Portfolio
                            </button>
                            <button
                                onClick={() => setShowPortfolioModal(false)}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                                }`}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Buy/Sell Modal */}
            {showBuySellModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`rounded-2xl p-6 max-w-md w-full ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} shadow-2xl`}>
                        <h3 className="text-xl font-bold mb-4">
                            {transactionType === 'buy' ? 'Buy' : 'Sell'} {displayCoin.name} ({displayCoin.symbol.toUpperCase()})
                        </h3>
                        <div className="mb-4">
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>
                                Amount ({displayCoin.symbol.toUpperCase()}):
                            </label>
                            <input
                                type="number"
                                value={transactionAmount}
                                onChange={(e) => setTransactionAmount(e.target.value)}
                                placeholder="Enter amount"
                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-dark-primary border-dark-accent text-dark-primary placeholder-dark-accent'
                                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                                }`}
                                min="0"
                                step="0.000001"
                            />
                            {transactionAmount && (
                                <div className="mt-2 space-y-1">
                                    <p className={`text-sm ${isDarkMode ? 'text-dark-accent' : 'text-gray-600'}`}>
                                        Total: ${(parseFloat(transactionAmount || 0) * displayCoin.current_price).toFixed(2)}
                                    </p>
                                    <p className={`text-xs ${isDarkMode ? 'text-dark-secondary' : 'text-gray-500'}`}>
                                        Current price: ${displayCoin.current_price.toFixed(2)}
                                    </p>
                                </div>
                            )}
                        </div>
                        <div className="flex space-x-3">
                            <button
                                onClick={handleTransaction}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                                    transactionType === 'buy'
                                        ? (isDarkMode
                                            ? 'bg-success-600 hover:bg-success-700 text-white'
                                            : 'bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700 text-white')
                                        : (isDarkMode
                                            ? 'bg-danger-600 hover:bg-danger-700 text-white'
                                            : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white')
                                }`}
                            >
                                {transactionType === 'buy' ? 'Buy' : 'Sell'}
                            </button>
                            <button
                                onClick={() => {
                                    setShowBuySellModal(false);
                                    setTransactionAmount('');
                                }}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                                }`}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Alert Modal */}
            {showAlertModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`rounded-2xl p-6 max-w-md w-full ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} shadow-2xl`}>
                        <h3 className="text-xl font-bold mb-4">Set Price Alert for {displayCoin.name}</h3>
                        <div className="mb-4">
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>
                                Alert when price goes:
                            </label>
                            <select
                                value={alertCondition}
                                onChange={(e) => setAlertCondition(e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 mb-4 ${
                                    isDarkMode
                                        ? 'bg-dark-primary border-dark-accent text-dark-primary'
                                        : 'bg-white border-gray-300 text-gray-900'
                                }`}
                            >
                                <option value="above">Above</option>
                                <option value="below">Below</option>
                            </select>
                            <input
                                type="number"
                                value={alertPrice}
                                onChange={(e) => setAlertPrice(e.target.value)}
                                placeholder="Enter price"
                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-dark-primary border-dark-accent text-dark-primary placeholder-dark-accent'
                                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                                }`}
                                min="0"
                                step="0.01"
                            />
                        </div>
                        <div className="flex space-x-3">
                            <button
                                onClick={handleSetAlert}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-warning-600 hover:bg-warning-700 text-white'
                                        : 'bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 text-white'
                                }`}
                            >
                                Set Alert
                            </button>
                            <button
                                onClick={() => {
                                    setShowAlertModal(false);
                                    setAlertPrice('');
                                }}
                                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                                }`}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
        </>
    );
};

export default CoinCard;
