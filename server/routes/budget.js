import express from 'express';
import Budget from '../models/Budget.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get user's budget
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { month } = req.query;
    const currentMonth = month || new Date().toISOString().slice(0, 7);

    let budget = await Budget.findOne({ 
      userId: req.userId,
      month: currentMonth 
    });

    // Create default budget if it doesn't exist
    if (!budget) {
      budget = new Budget({
        userId: req.userId,
        monthlyBudget: 0,
        categories: [],
        month: currentMonth,
        totalExpenses: 0
      });
      await budget.save();
    }

    res.json(budget);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get budget', 
      message: error.message 
    });
  }
});

// Update budget
router.put('/', authenticateToken, async (req, res) => {
  try {
    const { monthlyBudget, categories } = req.body;
    const currentMonth = new Date().toISOString().slice(0, 7);

    let budget = await Budget.findOne({ 
      userId: req.userId,
      month: currentMonth 
    });

    if (!budget) {
      budget = new Budget({
        userId: req.userId,
        monthlyBudget,
        categories,
        month: currentMonth,
        totalExpenses: categories?.reduce((sum, cat) => sum + cat.spent, 0) || 0
      });
    } else {
      if (monthlyBudget !== undefined) budget.monthlyBudget = monthlyBudget;
      if (categories) {
        budget.categories = categories;
        budget.totalExpenses = categories.reduce((sum, cat) => sum + cat.spent, 0);
      }
      budget.updatedAt = new Date();
    }

    await budget.save();

    res.json({
      message: 'Budget updated successfully',
      budget
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to update budget', 
      message: error.message 
    });
  }
});

// Add or update budget category
router.post('/categories', authenticateToken, async (req, res) => {
  try {
    const category = req.body;
    const currentMonth = new Date().toISOString().slice(0, 7);

    let budget = await Budget.findOne({ 
      userId: req.userId,
      month: currentMonth 
    });

    if (!budget) {
      budget = new Budget({
        userId: req.userId,
        monthlyBudget: 0,
        categories: [category],
        month: currentMonth
      });
    } else {
      const existingIndex = budget.categories.findIndex(
        c => c.name === category.name
      );

      if (existingIndex !== -1) {
        budget.categories[existingIndex] = category;
      } else {
        budget.categories.push(category);
      }
    }

    budget.totalExpenses = budget.categories.reduce(
      (sum, cat) => sum + cat.spent, 0
    );

    await budget.save();

    res.json({
      message: 'Category updated successfully',
      budget
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to update category', 
      message: error.message 
    });
  }
});

// Delete budget category
router.delete('/categories/:categoryId', authenticateToken, async (req, res) => {
  try {
    const { categoryId } = req.params;
    const currentMonth = new Date().toISOString().slice(0, 7);

    const budget = await Budget.findOne({ 
      userId: req.userId,
      month: currentMonth 
    });

    if (!budget) {
      return res.status(404).json({ error: 'Budget not found' });
    }

    budget.categories = budget.categories.filter(
      c => c._id.toString() !== categoryId
    );

    budget.totalExpenses = budget.categories.reduce(
      (sum, cat) => sum + cat.spent, 0
    );

    await budget.save();

    res.json({
      message: 'Category deleted successfully',
      budget
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to delete category', 
      message: error.message 
    });
  }
});

// Get budget history
router.get('/history', authenticateToken, async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.userId })
      .sort({ month: -1 })
      .limit(12);

    res.json(budgets);
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get budget history', 
      message: error.message 
    });
  }
});

export default router;
