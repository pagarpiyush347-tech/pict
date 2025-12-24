import express from 'express';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Mock stock data - In production, integrate with real APIs like Alpha Vantage, Yahoo Finance, etc.
const mockStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.25, change: 2.45, changePercent: 1.39 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.80, change: -1.20, changePercent: -0.83 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 5.32, changePercent: 1.42 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 151.94, change: 0.86, changePercent: 0.57 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: -3.22, changePercent: -1.28 },
  { symbol: 'META', name: 'Meta Platforms', price: 355.71, change: 4.89, changePercent: 1.39 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 495.22, change: 12.45, changePercent: 2.58 },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 155.44, change: 0.67, changePercent: 0.43 },
  { symbol: 'V', name: 'Visa Inc.', price: 245.20, change: 1.82, changePercent: 0.75 },
  { symbol: 'WMT', name: 'Walmart Inc.', price: 162.34, change: -0.45, changePercent: -0.28 }
];

// Get list of stocks
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { search } = req.query;
    
    let stocks = [...mockStocks];
    
    if (search) {
      const searchLower = search.toLowerCase();
      stocks = stocks.filter(stock => 
        stock.symbol.toLowerCase().includes(searchLower) ||
        stock.name.toLowerCase().includes(searchLower)
      );
    }

    res.json(stocks);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get stocks', 
      message: error.message 
    });
  }
});

// Get stock by symbol
router.get('/:symbol', authenticateToken, async (req, res) => {
  try {
    const { symbol } = req.params;
    
    const stock = mockStocks.find(
      s => s.symbol.toLowerCase() === symbol.toLowerCase()
    );

    if (!stock) {
      return res.status(404).json({ error: 'Stock not found' });
    }

    // Add some additional data for detailed view
    const stockDetails = {
      ...stock,
      open: stock.price - (Math.random() * 5 - 2.5),
      high: stock.price + (Math.random() * 3),
      low: stock.price - (Math.random() * 3),
      volume: Math.floor(Math.random() * 50000000) + 10000000,
      marketCap: Math.floor(Math.random() * 2000000000000) + 500000000000,
      pe: (Math.random() * 40 + 10).toFixed(2),
      dividend: (Math.random() * 3).toFixed(2),
      yearHigh: stock.price + (Math.random() * 50),
      yearLow: stock.price - (Math.random() * 50)
    };

    res.json(stockDetails);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get stock details', 
      message: error.message 
    });
  }
});

// Get stock historical data
router.get('/:symbol/history', authenticateToken, async (req, res) => {
  try {
    const { symbol } = req.params;
    const { period = '1M' } = req.query; // 1D, 1W, 1M, 3M, 1Y, 5Y
    
    const stock = mockStocks.find(
      s => s.symbol.toLowerCase() === symbol.toLowerCase()
    );

    if (!stock) {
      return res.status(404).json({ error: 'Stock not found' });
    }

    // Generate mock historical data
    const periods = {
      '1D': 78, // 5-minute intervals for 6.5 hours
      '1W': 5,
      '1M': 30,
      '3M': 90,
      '1Y': 365,
      '5Y': 1825
    };

    const dataPoints = periods[period] || 30;
    const history = [];
    let currentPrice = stock.price;

    for (let i = dataPoints; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const volatility = 0.02;
      const change = (Math.random() - 0.5) * currentPrice * volatility;
      currentPrice += change;

      history.push({
        date: date.toISOString(),
        open: currentPrice + (Math.random() - 0.5) * 2,
        high: currentPrice + Math.random() * 3,
        low: currentPrice - Math.random() * 3,
        close: currentPrice,
        volume: Math.floor(Math.random() * 50000000) + 10000000
      });
    }

    res.json({
      symbol,
      period,
      data: history
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get stock history', 
      message: error.message 
    });
  }
});

// Search stocks
router.get('/search/:query', authenticateToken, async (req, res) => {
  try {
    const { query } = req.params;
    const queryLower = query.toLowerCase();
    
    const results = mockStocks.filter(stock => 
      stock.symbol.toLowerCase().includes(queryLower) ||
      stock.name.toLowerCase().includes(queryLower)
    );

    res.json(results);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to search stocks', 
      message: error.message 
    });
  }
});

export default router;
