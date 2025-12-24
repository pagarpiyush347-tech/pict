import express from 'express';
import Transaction from '../models/Transaction.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all transactions for user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { limit = 50, skip = 0, tradingType } = req.query;
    
    const query = { userId: req.userId };
    if (tradingType) {
      query.tradingType = tradingType;
    }

    const transactions = await Transaction.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      total,
      hasMore: total > parseInt(skip) + parseInt(limit)
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get transactions', 
      message: error.message 
    });
  }
});

// Create new transaction
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { type, symbol, quantity, price, tradingType } = req.body;

    if (!type || !symbol || !quantity || !price) {
      return res.status(400).json({ 
        error: 'Missing required fields' 
      });
    }

    const transaction = new Transaction({
      userId: req.userId,
      type,
      symbol,
      quantity,
      price,
      total: quantity * price,
      tradingType: tradingType || 'paper',
      timestamp: new Date()
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction recorded successfully',
      transaction
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to create transaction', 
      message: error.message 
    });
  }
});

// Get transaction statistics
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const { tradingType = 'paper' } = req.query;

    const transactions = await Transaction.find({ 
      userId: req.userId,
      tradingType 
    });

    const stats = {
      totalTransactions: transactions.length,
      totalBuys: transactions.filter(t => t.type === 'buy').length,
      totalSells: transactions.filter(t => t.type === 'sell').length,
      totalBuyVolume: transactions
        .filter(t => t.type === 'buy')
        .reduce((sum, t) => sum + t.total, 0),
      totalSellVolume: transactions
        .filter(t => t.type === 'sell')
        .reduce((sum, t) => sum + t.total, 0),
      mostTradedStocks: getMostTradedStocks(transactions)
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get transaction stats', 
      message: error.message 
    });
  }
});

// Helper function to get most traded stocks
function getMostTradedStocks(transactions) {
  const stockCounts = {};
  
  transactions.forEach(t => {
    if (!stockCounts[t.symbol]) {
      stockCounts[t.symbol] = 0;
    }
    stockCounts[t.symbol]++;
  });

  return Object.entries(stockCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([symbol, count]) => ({ symbol, count }));
}

// Delete transaction
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({
      message: 'Transaction deleted successfully',
      transaction
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to delete transaction', 
      message: error.message 
    });
  }
});

export default router;
