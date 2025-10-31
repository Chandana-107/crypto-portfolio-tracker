export const fetchTopCryptos = async () => {
    const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1');
    if (!response.ok) {
        throw new Error('Failed to fetch cryptocurrencies');
    }
    return response.json();
};

export const fetchCoinDetails = async (id) => {
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`);
    if (!response.ok) {
        throw new Error('Failed to fetch coin details');
    }
    return response.json();
};

export const fetchHistoricalData = async (id, days) => {
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=${days}`);
    if (!response.ok) {
        throw new Error('Failed to fetch historical data');
    }
    return response.json();
};