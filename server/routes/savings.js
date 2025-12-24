import express from 'express';
import SavingsGoal from '../models/SavingsGoal.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all savings goals for user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status } = req.query;
    
    const query = { userId: req.userId };
    if (status) {
      query.status = status;
    }

    const goals = await SavingsGoal.find(query).sort({ createdAt: -1 });

    res.json(goals);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get savings goals', 
      message: error.message 
    });
  }
});

// Create new savings goal
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, targetAmount, currentAmount, deadline, category, icon, color } = req.body;

    if (!name || !targetAmount || !deadline || !category) {
      return res.status(400).json({ 
        error: 'Missing required fields' 
      });
    }

    const goal = new SavingsGoal({
      userId: req.userId,
      name,
      targetAmount,
      currentAmount: currentAmount || 0,
      deadline,
      category,
      icon: icon || '🎯',
      color: color || '#3b82f6',
      status: 'active'
    });

    await goal.save();

    res.status(201).json({
      message: 'Savings goal created successfully',
      goal
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to create savings goal', 
      message: error.message 
    });
  }
});

// Update savings goal
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const goal = await SavingsGoal.findOneAndUpdate(
      { _id: id, userId: req.userId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!goal) {
      return res.status(404).json({ error: 'Savings goal not found' });
    }

    // Auto-update status if target reached
    if (goal.currentAmount >= goal.targetAmount && goal.status === 'active') {
      goal.status = 'completed';
      await goal.save();
    }

    res.json({
      message: 'Savings goal updated successfully',
      goal
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to update savings goal', 
      message: error.message 
    });
  }
});

// Add amount to savings goal
router.post('/:id/contribute', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const goal = await SavingsGoal.findOne({ 
      _id: id, 
      userId: req.userId 
    });

    if (!goal) {
      return res.status(404).json({ error: 'Savings goal not found' });
    }

    goal.currentAmount += amount;

    // Check if goal is completed
    if (goal.currentAmount >= goal.targetAmount && goal.status === 'active') {
      goal.status = 'completed';
    }

    await goal.save();

    res.json({
      message: 'Contribution added successfully',
      goal
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to add contribution', 
      message: error.message 
    });
  }
});

// Delete savings goal
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const goal = await SavingsGoal.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!goal) {
      return res.status(404).json({ error: 'Savings goal not found' });
    }

    res.json({
      message: 'Savings goal deleted successfully',
      goal
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to delete savings goal', 
      message: error.message 
    });
  }
});

// Get savings statistics
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const goals = await SavingsGoal.find({ userId: req.userId });

    const stats = {
      totalGoals: goals.length,
      activeGoals: goals.filter(g => g.status === 'active').length,
      completedGoals: goals.filter(g => g.status === 'completed').length,
      totalTargetAmount: goals.reduce((sum, g) => sum + g.targetAmount, 0),
      totalCurrentAmount: goals.reduce((sum, g) => sum + g.currentAmount, 0),
      averageProgress: goals.length > 0 
        ? goals.reduce((sum, g) => sum + (g.currentAmount / g.targetAmount * 100), 0) / goals.length 
        : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get savings statistics', 
      message: error.message 
    });
  }
});

export default router;
