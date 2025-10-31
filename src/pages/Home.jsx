import React, { useEffect, useState } from 'react';
import CoinCard from '../components/CoinCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTheme } from '../context/ThemeContext';
import { fetchTopCryptos } from '../utils/api';

const Home = () => {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('market_cap_desc');
    const [filterBy, setFilterBy] = useState('all');
    const [watchlist, setWatchlist] = useLocalStorage('watchlist', []);
    const [portfolio, setPortfolio] = useLocalStorage('portfolio', {});
    const [favorites, setFavorites] = useLocalStorage('favorites', []);
    const { isDarkMode } = useTheme();

    useEffect(() => {
        const getCoins = async () => {
            try {
                const data = await fetchTopCryptos();
                setCoins(data);
            } catch (error) {
                console.error('Error fetching the coins:', error);
            } finally {
                setLoading(false);
            }
        };

        getCoins();
    }, []);

    const filteredCoins = coins
        .filter(coin => {
            const matchesSearch = coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                coin.symbol.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesFilter = filterBy === 'all' ||
                                (filterBy === 'favorites' && favorites.includes(coin.id)) ||
                                (filterBy === 'gainers' && coin.price_change_percentage_24h > 0) ||
                                (filterBy === 'losers' && coin.price_change_percentage_24h < 0) ||
                                (filterBy === 'high_volume' && coin.total_volume > 100000000);

            return matchesSearch && matchesFilter;
        })
        .sort((a, b) => {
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
                case 'market_cap_asc':
                    return a.market_cap - b.market_cap;
                case 'market_cap_desc':
                default:
                    return b.market_cap - a.market_cap;
                case 'volume_asc':
                    return a.total_volume - b.total_volume;
                case 'volume_desc':
                    return b.total_volume - a.total_volume;
            }
        });

    const addToPortfolio = (coin, amount) => {
        setPortfolio((prev) => ({
            ...prev,
            [coin.id]: (prev[coin.id] || 0) + amount,
        }));
    };

    const addToWatchlist = (coin) => {
        if (!watchlist.includes(coin.id)) {
            setWatchlist([...watchlist, coin.id]);
        }
    };

    return (
        <div className={`min-h-screen ${isDarkMode ? 'bg-dark-primary text-dark-primary' : 'bg-gradient-to-br from-primary-50 to-secondary-50 text-gray-900'} transition-all duration-500`}>
            <div className="w-full max-w-full mx-auto p-6">
                <h1 className={`text-4xl font-bold mb-8 text-center animate-fade-in ${isDarkMode ? 'text-dark-primary' : 'bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent'}`}>Top 50 Cryptocurrencies</h1>

                {/* Controls */}
                <div className="mb-8 space-y-6 animate-slide-in-left">
                    <div className="flex justify-center">
                        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                    </div>

                    <div className="flex flex-wrap gap-6 justify-center animate-bounce-in">
                        {/* Sort Controls */}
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
                                <option value="market_cap_asc">Market Cap (Low to High)</option>
                                <option value="price_desc">Price (High to Low)</option>
                                <option value="price_asc">Price (Low to High)</option>
                                <option value="change_desc">24h Change (Highest)</option>
                                <option value="change_asc">24h Change (Lowest)</option>
                                <option value="name_asc">Name (A-Z)</option>
                                <option value="name_desc">Name (Z-A)</option>
                                <option value="volume_desc">Volume (High to Low)</option>
                                <option value="volume_asc">Volume (Low to High)</option>
                            </select>
                        </div>

                        {/* Filter Controls */}
                        <div className="flex items-center space-x-2">
                            <label className={`text-sm font-medium ${isDarkMode ? 'text-dark-secondary' : 'text-gray-700'}`}>Filter:</label>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { value: 'all', label: 'All Coins' },
                                    { value: 'favorites', label: '⭐ Favorites' },
                                    { value: 'gainers', label: '📈 Gainers' },
                                    { value: 'losers', label: '📉 Losers' },
                                    { value: 'high_volume', label: '🔥 High Volume' }
                                ].map(({ value, label }) => (
                                    <button
                                        key={value}
                                        onClick={() => setFilterBy(value)}
                                        className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 ${
                                            filterBy === value
                                                ? `bg-primary-500 text-white shadow-lg`
                                                : isDarkMode
                                                ? 'bg-dark-secondary text-dark-secondary hover:bg-dark-accent hover:text-dark-primary'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                        title={`Filter by ${label.toLowerCase()}`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-slide-in-right">
                        {filteredCoins.map((coin, index) => (
                            <div key={coin.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                <CoinCard
                                    coin={coin}
                                    onAddToWatchlist={addToWatchlist}
                                    onAddToPortfolio={addToPortfolio}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;