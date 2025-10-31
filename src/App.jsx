import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CoinDetails from './pages/CoinDetails';
import Watchlist from './pages/Watchlist';
import Portfolio from './pages/Portfolio';
import Favorites from './pages/Favorites';
import Transactions from './pages/Transactions';
import Alerts from './pages/Alerts';
import Navbar from './components/Navbar';
import { ThemeProvider } from './context/ThemeContext';

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coin/:id" element={<CoinDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/alerts" element={<Alerts />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;