# Crypto Portfolio Tracker

## Overview
The Crypto Portfolio Tracker is a web application that allows users to track their cryptocurrency investments. Users can view real-time prices, add coins to a watchlist, and calculate the total value of their portfolio.

## Features
- **Home Page**: Displays a list of the top 50 cryptocurrencies with a search bar and watchlist functionality.
- **Coin Details Page**: Provides detailed information about a selected cryptocurrency, including historical price charts.
- **Watchlist Page**: Lists user-added cryptocurrencies with real-time price updates.
- **Portfolio Page**: Allows users to input their holdings and calculates the total portfolio value in USD.
- **Dark/Light Mode**: Users can toggle between dark and light themes.

## Tech Stack
- **Frontend**: React, Vite, TailwindCSS
- **Charting**: Chart.js
- **API**: CoinGecko API
- **State Management**: LocalStorage for watchlist and portfolio data

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/crypto-portfolio-tracker.git
   ```
2. Navigate to the project directory:
   ```bash
   cd crypto-portfolio-tracker
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the application:
   ```bash
   npm run dev
   ```
5. Open your browser and go to `http://localhost:5173`.

## Deployment
To deploy the application, you can use platforms like Vercel or Netlify. Follow their documentation for deploying React applications.

## API Usage
The application fetches data from the CoinGecko API. Ensure you adhere to their usage guidelines.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.