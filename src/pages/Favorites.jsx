import React, { useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import CoinCard from '../components/CoinCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useTheme } from '../context/ThemeContext';

const Favorites = () => {
    const [favorites, setFavorites] = useLocalStorage('favorites', []);
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('market_cap_desc');
    const [portfolio, setPortfolio] = useLocalStorage('portfolio', {});
    const { isDarkMode } = useTheme();

    useEffect(() => {
        const fetchFavoriteCoins = async () => {
            if (favorites.length > 0) {
                try {
                    const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${favorites.join(',')}&order=market_cap_desc&per_page=250&page=1`);
                    const data = await response.json();
                    setCoins(data);
                } catch (error) {
                    console.error('Error fetching favorite coins:', error);
                }
            }
            setLoading(false);
        };

        fetchFavoriteCoins();
    }, [favorites]);

    const addToPortfolio = (coin, amount) => {
        setPortfolio((prev) => ({
            ...prev,
            [coin.id]: (prev[coin.id] || 0) + amount,
        }));
    };

    const sortedCoins = coins.sort((a, b) => {
        switch (sortBy) {
            case 'name_asc':
                return a.name.localeCompare(b.name);
            case 'name_desc':
                return b.name.localeCompare(a.name);
            case 'price_asc':
                return a.current_price - b.current_price;
            case 'price_desc':
                return b.current_price - a.current_price;
            case 'change_asc':
                return a.price_change_percentage_24h - b.price_change_percentage_24h;
            case 'change_desc':
                return b.price_change_percentage_24h - a.price_change_percentage_24h;
            case 'market_cap_desc':
            default:
                return b.market_cap - a.market_cap;
        }
    });

    return (
        <div className={`min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-warning-50 to-accent-50 text-gray-900'} transition-all duration-500`}>
            <div className="w-full max-w-full mx-auto p-6">
                <h1 className={`text-4xl font-bold mb-8 text-center ${isDarkMode ? 'text-dark-primary' : 'bg-gradient-to-r from-warning-600 to-accent-600 bg-clip-text text-transparent'}`}>⭐ Your Favorites</h1>

            

                {/* Sort Controls */}
                {favorites.length > 0 && !loading && (
                    <div className="mb-6 flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <label className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Sort by:</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className={`px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 ${
                                    isDarkMode
                                        ? 'bg-dark-secondary border-dark-accent text-dark-primary'
                                        : 'bg-white border-gray-300 text-gray-900'
                                }`}
                            >
                                <option value="market_cap_desc">Market Cap ↓</option>
                                <option value="price_desc">Price ↓</option>
                                <option value="price_asc">Price ↑</option>
                                <option value="change_desc">24h Change ↓</option>
                                <option value="change_asc">24h Change ↑</option>
                                <option value="name_asc">Name A-Z</option>
                                <option value="name_desc">Name Z-A</option>
                            </select>
                        </div>
                        <button
                            onClick={() => setFavorites([])}
                            className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                                isDarkMode
                                    ? 'bg-danger-600 hover:bg-danger-700 text-white'
                                    : 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white'
                            }`}
                        >
                            <div className="flex items-center space-x-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                <span>Clear All Favorites</span>
                            </div>
                        </button>
                    </div>
                )}

                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4">
                        {favorites.length > 0 ? (
                            sortedCoins.map((coin) => (
                                <CoinCard
                                    key={coin.id}
                                    coin={coin}
                                    onAddToPortfolio={addToPortfolio}
                                    showPortfolioButton={true}
                                />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16">
                                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 ${isDarkMode ? 'bg-dark-secondary' : 'bg-white shadow-lg'}`}>
                                    <svg className={`w-12 h-12 ${isDarkMode ? 'text-dark-accent' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                    </svg>
                                </div>
                                <p className={`text-xl font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>No favorite coins yet</p>
                                <p className={`text-base ${isDarkMode ? 'text-dark-accent' : 'text-gray-500'}`}>Click the star icon on coins to add them to your favorites!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorites;
