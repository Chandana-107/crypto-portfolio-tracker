import React, { useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import CoinCard from '../components/CoinCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useTheme } from '../context/ThemeContext';

const Watchlist = () => {
    const [watchlist, setWatchlist] = useLocalStorage('watchlist', []);
    const [prices, setPrices] = useState({});
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('market_cap_desc');
    const [portfolio, setPortfolio] = useLocalStorage('portfolio', {});
    const { isDarkMode } = useTheme();

    useEffect(() => {
        const fetchPrices = async () => {
            if (watchlist.length > 0) {
                const ids = watchlist.join(',');
                const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);
                const data = await response.json();
                setPrices(data);
                setLoading(false);
            } else {
                setLoading(false);
            }
        };

        fetchPrices();
        const interval = setInterval(fetchPrices, 60000); // Refresh prices every minute
        return () => clearInterval(interval);
    }, [watchlist]);

    const removeFromWatchlist = (id) => {
        setWatchlist((prev) => prev.filter((coinId) => coinId !== id));
    };

    const addToPortfolio = (coin, amount) => {
        setPortfolio((prev) => ({
            ...prev,
            [coin.id]: (prev[coin.id] || 0) + amount,
        }));
    };

    // Mock coin data for watchlist (in real app, you'd fetch full coin data)
    const watchlistCoins = watchlist.map(coinId => ({
        id: coinId,
        name: coinId.charAt(0).toUpperCase() + coinId.slice(1).replace('-', ' '),
        symbol: coinId.toUpperCase().slice(0, 3),
        current_price: prices[coinId]?.usd || 0,
        price_change_percentage_24h: 0, // Would need to fetch this
        market_cap: 0, // Would need to fetch this
    }));

    const sortedWatchlistCoins = watchlistCoins.sort((a, b) => {
        switch (sortBy) {
            case 'name_asc':
                return a.name.localeCompare(b.name);
            case 'name_desc':
                return b.name.localeCompare(a.name);
            case 'price_asc':
                return a.current_price - b.current_price;
            case 'price_desc':
                return b.current_price - a.current_price;
            case 'market_cap_desc':
            default:
                return b.market_cap - a.market_cap;
        }
    });

    return (
        <div className={`min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-info-50 to-accent-50 text-gray-900'} transition-all duration-500`}>
            <div className="w-full max-w-full mx-auto p-6">
                <h1 className={`text-4xl font-bold mb-8 text-center animate-fade-in ${isDarkMode ? 'text-dark-primary' : 'bg-gradient-to-r from-info-600 to-accent-600 bg-clip-text text-transparent'}`}>Your Watchlist</h1>
                {/* Sort and Filter Controls */}
                {watchlist.length > 0 && !loading && (
                    <div className="mb-6 flex flex-wrap justify-center gap-4 animate-slide-in-right">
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
                                <option value="market_cap_desc">Market Cap (High to Low)</option>
                                <option value="price_desc">Price (High to Low)</option>
                                <option value="price_asc">Price (Low to High)</option>
                                <option value="name_asc">Name (A-Z)</option>
                                <option value="name_desc">Name (Z-A)</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>
                                Total Coins: {watchlist.length}
                            </span>
                        </div>
                    </div>
                )}

                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4 animate-fade-in">
                        {watchlist.length > 0 ? (
                            sortedWatchlistCoins.map((coin, index) => (
                                <div key={coin.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <CoinCard
                                        coin={coin}
                                        onRemove={removeFromWatchlist}
                                        onAddToPortfolio={addToPortfolio}
                                        showPortfolioButton={true}
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16 animate-fade-in">
                                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 animate-float ${isDarkMode ? 'bg-dark-secondary' : 'bg-white shadow-lg'}`}>
                                    <svg className={`w-12 h-12 ${isDarkMode ? 'text-dark-accent' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <p className={`text-xl font-medium mb-2 ${isDarkMode ? 'text-dark-secondary' : 'text-gray-600'}`}>Your watchlist is empty</p>
                                <p className={`text-base ${isDarkMode ? 'text-dark-accent' : 'text-gray-500'}`}>Add some cryptocurrencies from the home page to track their prices!</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Watchlist;