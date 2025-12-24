import express from 'express';
import Portfolio from '../models/Portfolio.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get user's portfolio
router.get('/', authenticateToken, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.userId });
    
    // Create portfolio if it doesn't exist
    if (!portfolio) {
      portfolio = new Portfolio({
        userId: req.userId,
        positions: [],
        totalValue: 0,
        totalPnL: 0,
        totalPnLPercent: 0
      });
      await portfolio.save();
    }

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get portfolio', 
      message: error.message 
    });
  }
});

// Update portfolio positions
router.put('/positions', authenticateToken, async (req, res) => {
  try {
    const { positions, totalValue, totalPnL, totalPnLPercent } = req.body;

    let portfolio = await Portfolio.findOne({ userId: req.userId });

    if (!portfolio) {
      portfolio = new Portfolio({
        userId: req.userId,
        positions,
        totalValue,
        totalPnL,
        totalPnLPercent
      });
    } else {
      portfolio.positions = positions;
      portfolio.totalValue = totalValue;
      portfolio.totalPnL = totalPnL;
      portfolio.totalPnLPercent = totalPnLPercent;
      portfolio.updatedAt = new Date();
    }

    await portfolio.save();

    res.json({
      message: 'Portfolio updated successfully',
      portfolio
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to update portfolio', 
      message: error.message 
    });
  }
});

// Add position to portfolio
router.post('/positions', authenticateToken, async (req, res) => {
  try {
    const position = req.body;

    let portfolio = await Portfolio.findOne({ userId: req.userId });

    if (!portfolio) {
      portfolio = new Portfolio({
        userId: req.userId,
        positions: [position]
      });
    } else {
      // Check if position already exists
      const existingPositionIndex = portfolio.positions.findIndex(
        p => p.symbol === position.symbol
      );

      if (existingPositionIndex !== -1) {
        // Update existing position
        portfolio.positions[existingPositionIndex] = {
          ...portfolio.positions[existingPositionIndex].toObject(),
          ...position
        };
      } else {
        // Add new position
        portfolio.positions.push(position);
      }
    }

    await portfolio.save();

    res.json({
      message: 'Position added successfully',
      portfolio
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to add position', 
      message: error.message 
    });
  }
});

// Remove position from portfolio
router.delete('/positions/:symbol', authenticateToken, async (req, res) => {
  try {
    const { symbol } = req.params;

    const portfolio = await Portfolio.findOne({ userId: req.userId });

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    portfolio.positions = portfolio.positions.filter(
      p => p.symbol !== symbol
    );

    await portfolio.save();

    res.json({
      message: 'Position removed successfully',
      portfolio
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to remove position', 
      message: error.message 
    });
  }
});

export default router;
