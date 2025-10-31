import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ChartComponent from '../components/ChartComponent';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchCoinDetails, fetchHistoricalData } from '../utils/api';
import { useTheme } from '../context/ThemeContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

const CoinDetails = () => {
    const { id } = useParams();
    const [coin, setCoin] = useState(null);
    const [historicalData, setHistoricalData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeframe, setTimeframe] = useState('7'); // Default to 7 days
    const [showBuySellModal, setShowBuySellModal] = useState(false);
    const [transactionType, setTransactionType] = useState('buy');
    const [transactionAmount, setTransactionAmount] = useState('');
    const [alerts, setAlerts] = useLocalStorage('alerts', []);
    const [showAlertModal, setShowAlertModal] = useState(false);
    const [alertPrice, setAlertPrice] = useState('');
    const [alertCondition, setAlertCondition] = useState('above');
    const [transactions, setTransactions] = useLocalStorage('transactions', []);
    const [portfolio, setPortfolio] = useLocalStorage('portfolio', {});
    const { isDarkMode } = useTheme();

    useEffect(() => {
        const getCoinDetails = async () => {
            setLoading(true);
            try {
                const coinData = await fetchCoinDetails(id);
                const historicalPrices = await fetchHistoricalData(id, timeframe);
                setCoin(coinData);
                setHistoricalData(historicalPrices.prices ? historicalPrices : { prices: [] });
            } catch (error) {
                console.error("Error fetching coin details:", error);
                setCoin(null);
                setHistoricalData({ prices: [] });
                // Show user-friendly error message
                alert(`Failed to load cryptocurrency details. Please check your internet connection and try again. Error: ${error.message}`);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            getCoinDetails();
        }
    }, [id, timeframe]);

    // Check for price alerts
    useEffect(() => {
        if (coin) {
            const currentPrice = coin.market_data.current_price.usd;
            const activeAlerts = alerts.filter(alert =>
                alert.coinId === id &&
                !alert.triggered &&
                ((alert.condition === 'above' && currentPrice >= alert.price) ||
                 (alert.condition === 'below' && currentPrice <= alert.price))
            );

            activeAlerts.forEach(alert => {
                // In a real app, you'd show a notification here
                console.log(`Price alert triggered for ${coin.name}: ${alert.condition} $${alert.price}`);
                // Mark alert as triggered
                setAlerts(prev => prev.map(a =>
                    a.id === alert.id ? { ...a, triggered: true } : a
                ));
            });
        }
    }, [coin, alerts, id, setAlerts]);

    const handleTransaction = () => {
        if (transactionAmount && parseFloat(transactionAmount) > 0) {
            const transaction = {
                id: Date.now(),
                coinId: id,
                coinName: coin.name,
                coinSymbol: coin.symbol,
                type: transactionType,
                amount: parseFloat(transactionAmount),
                price: coin.market_data.current_price.usd,
                date: new Date().toISOString(),
                total: parseFloat(transactionAmount) * coin.market_data.current_price.usd
            };

            setTransactions(prev => [transaction, ...prev]);

            // Update portfolio
            if (transactionType === 'buy') {
                setPortfolio(prev => ({
                    ...prev,
                    [id]: (prev[id] || 0) + parseFloat(transactionAmount)
                }));
            } else {
                setPortfolio(prev => ({
                    ...prev,
                    [id]: Math.max(0, (prev[id] || 0) - parseFloat(transactionAmount))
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
                coinId: id,
                coinName: coin.name,
                coinSymbol: coin.symbol,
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

    if (loading) return <LoadingSpinner />;

    if (!coin) {
        return (
            <div className={`flex justify-center items-center min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-danger-50 to-info-50 text-gray-900'} transition-all duration-500`}>
                <div className="text-center animate-fade-in">
                    <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 animate-float ${isDarkMode ? 'bg-dark-secondary' : 'bg-white shadow-lg'}`}>
                        <svg className={`w-12 h-12 ${isDarkMode ? 'text-dark-accent' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-.98-5.5-2.5M12 4.5c-2.34 0-4.29.98-5.5 2.5M12 4.5c2.34 0 4.29.98 5.5 2.5" />
                        </svg>
                    </div>
                    <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-dark-primary' : 'text-gray-900'}`}>Cryptocurrency Not Found</h2>
                    <p className={`text-lg mb-6 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>The cryptocurrency you're looking for doesn't exist or couldn't be loaded from our database.</p>
                    <button
                        onClick={() => navigate('/')}
                        className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 ${
                            isDarkMode
                                ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg'
                                : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-lg'
                        }`}
                    >
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-danger-50 to-info-50 text-gray-900'} transition-all duration-500`}>
            <div className="w-full max-w-full mx-auto p-6">
                <div className="max-w-6xl mx-auto">
                    <div className={`rounded-2xl p-8 mb-8 shadow-xl ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}>
                        <div className="flex items-center space-x-6 mb-8">
                            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${isDarkMode ? 'bg-primary-600' : 'bg-gradient-to-br from-primary-500 to-primary-600'}`}>
                                <span className="text-white font-bold text-2xl capitalize">{coin.name.charAt(0)}</span>
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold mb-2">{coin.name} ({coin.symbol.toUpperCase()})</h1>
                                <div className={`inline-flex items-center px-4 py-2 rounded-full ${isDarkMode ? 'bg-dark-accent' : 'bg-gradient-to-r from-success-100 to-warning-100'}`}>
                                    <span className="text-sm font-medium text-success-600">Rank #{coin.market_cap_rank}</span>
                                </div>
                            </div>
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className={`p-6 rounded-2xl transition-all duration-200 hover:shadow-lg ${isDarkMode ? 'bg-dark-accent hover:bg-opacity-80' : 'bg-gradient-to-br from-success-50 to-success-100 hover:from-success-100 hover:to-success-200'}`}>
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="w-3 h-3 bg-success-500 rounded-full"></div>
                                    <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-success-700'}`}>Current Price</p>
                                </div>
                                <p className="text-3xl font-bold text-success-600">${coin.market_data.current_price.usd.toLocaleString()}</p>
                            </div>
                            <div className={`p-6 rounded-2xl transition-all duration-200 hover:shadow-lg ${isDarkMode ? 'bg-dark-accent hover:bg-opacity-80' : 'bg-gradient-to-br from-info-50 to-info-100 hover:from-info-100 hover:to-info-200'}`}>
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="w-3 h-3 bg-info-500 rounded-full"></div>
                                    <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-info-700'}`}>Market Cap</p>
                                </div>
                                <p className="text-2xl font-semibold text-info-600">${coin.market_data.market_cap.usd.toLocaleString()}</p>
                            </div>
                            <div className={`p-6 rounded-2xl transition-all duration-200 hover:shadow-lg ${isDarkMode ? 'bg-dark-accent hover:bg-opacity-80' : 'bg-gradient-to-br from-warning-50 to-warning-100 hover:from-warning-100 hover:to-warning-200'}`}>
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="w-3 h-3 bg-warning-500 rounded-full"></div>
                                    <p className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-warning-700'}`}>24h Change</p>
                                </div>
                                <p className={`text-2xl font-semibold ${coin.market_data.price_change_percentage_24h >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
                                    {coin.market_data.price_change_percentage_24h >= 0 ? '+' : ''}{coin.market_data.price_change_percentage_24h.toFixed(2)}%
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-4 mt-8">
                            <button
                                onClick={() => {
                                    setTransactionType('buy');
                                    setShowBuySellModal(true);
                                }}
                                className={`flex-1 min-w-0 py-3 px-6 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 ${
                                    isDarkMode
                                        ? 'bg-success-600 hover:bg-success-700 text-white shadow-lg'
                                        : 'bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700 text-white shadow-lg'
                                }`}
                                title="Buy cryptocurrency - Enter amount to purchase"
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                    <span>Buy</span>
                                </div>
                            </button>

                            <button
                                onClick={() => {
                                    setTransactionType('sell');
                                    setShowBuySellModal(true);
                                }}
                                className={`flex-1 min-w-0 py-3 px-6 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 ${
                                    isDarkMode
                                        ? 'bg-danger-600 hover:bg-danger-700 text-white shadow-lg'
                                        : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white shadow-lg'
                                }`}
                                title="Sell cryptocurrency - Enter amount to sell"
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                    </svg>
                                    <span>Sell</span>
                                </div>
                            </button>

                            <button
                                onClick={() => setShowAlertModal(true)}
                                className={`flex-1 min-w-0 py-3 px-6 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 ${
                                    isDarkMode
                                        ? 'bg-warning-600 hover:bg-warning-700 text-white shadow-lg'
                                        : 'bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 text-white shadow-lg'
                                }`}
                                title="Set price alert - Get notified when price reaches target"
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.868 12.683A17.925 17.925 0 0112 21c7.962 0 12-1.21 12-2.683m-12 2.683a17.925 17.925 0 01-7.132-8.317M12 21c4.411 0 8-4.03 8-9s-3.589-9-8-9-8 4.03-8 9a9.06 9.06 0 001.832 5.683L4 21l4.868-8.317z" />
                                    </svg>
                                    <span>Set Alert</span>
                                </div>
                            </button>
                        </div>


                    </div>

                    <div className={`rounded-2xl p-8 mb-8 shadow-xl ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} backdrop-blur-sm`}>
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-3xl font-bold">Price Chart</h2>
                            <div className="flex space-x-3">
                                {[
                                    { label: '7 Days', value: '7' },
                                    { label: '30 Days', value: '30' },
                                    { label: '90 Days', value: '90' }
                                ].map(({ label, value }) => (
                                    <button
                                        key={value}
                                        onClick={() => setTimeframe(value)}
                                        className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                                            timeframe === value
                                                ? `bg-primary-500 text-white shadow-lg transform scale-105`
                                                : isDarkMode
                                                ? 'bg-dark-accent text-dark-secondary hover:bg-opacity-80 hover:text-dark-primary'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                                <button
                                    onClick={() => setTimeframe('7')}
                                    className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                                        isDarkMode
                                            ? 'bg-danger-600 hover:bg-danger-700 text-white'
                                            : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white'
                                    }`}
                                    title="Reset Chart"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <ChartComponent historicalData={historicalData} />
                    </div>
                </div>
            </div>

            {/* Buy/Sell Modal */}
            {showBuySellModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`rounded-2xl p-6 max-w-md w-full ${isDarkMode ? 'bg-dark-secondary border border-dark-accent' : 'bg-white border border-gray-200'} shadow-2xl`}>
                        <h3 className="text-xl font-bold mb-4">
                            {transactionType === 'buy' ? 'Buy' : 'Sell'} {coin.name} ({coin.symbol.toUpperCase()})
                        </h3>
                        <div className="mb-4">
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>
                                Amount ({coin.symbol.toUpperCase()}):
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
                                        Total: ${(parseFloat(transactionAmount || 0) * coin.market_data.current_price.usd).toFixed(2)}
                                    </p>
                                    <p className={`text-xs ${isDarkMode ? 'text-dark-secondary' : 'text-gray-500'}`}>
                                        Current price: ${coin.market_data.current_price.usd.toFixed(2)}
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
                        <h3 className="text-xl font-bold mb-4">Set Price Alert for {coin.name}</h3>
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
    );
};

export default CoinDetails;