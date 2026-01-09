// AI Insights Generation Logic

export interface Insight {
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
}

export interface UserProfile {
  monthly_income?: number;
  monthly_budget?: number;
  name?: string;
}

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

export interface Transaction {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
}

export const calculateTotalSpending = (transactions: Transaction[]): number => {
  return transactions.reduce((total, t) => total + Math.abs(t.amount), 0);
};

export const calculateMonthlySavings = (monthlyIncome: number, totalExpenses: number): number => {
  return monthlyIncome - totalExpenses;
};

export const calculateGoalProgress = (goal: SavingsGoal): number => {
  const progress = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
  return Math.min(progress, 100);
};

export const calculateBudgetUsage = (
  transactions: Transaction[],
  budgetCategories: BudgetCategory[]
): Record<string, any> => {
  const categorySpending: Record<string, number> = {};

  budgetCategories.forEach((category) => {
    categorySpending[category.name] = 0;
  });

  transactions.forEach((transaction) => {
    if (transaction.category) {
      categorySpending[transaction.category] = 
        (categorySpending[transaction.category] || 0) + Math.abs(transaction.amount);
    }
  });

  const budgetUsage: Record<string, any> = {};
  budgetCategories.forEach((category) => {
    const spent = categorySpending[category.name] || 0;
    const budget = category.allocated || 0;
    const remaining = budget - spent;
    const percentage = budget > 0 ? (spent / budget) * 100 : 0;

    budgetUsage[category.name] = {
      spent,
      budget,
      remaining,
      percentage,
      isOverBudget: spent > budget,
    };
  });

  return budgetUsage;
};

export const generateAIInsights = (
  userProfile: UserProfile,
  transactions: Transaction[],
  budgetCategories: BudgetCategory[],
  savingsGoals: SavingsGoal[]
): Insight[] => {
  const insights: Insight[] = [];
  const totalBudget = userProfile?.monthly_budget || 0;
  const totalSpent = calculateTotalSpending(transactions);
  const spentPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  // Welcome insight for new users with no transactions
  if (!transactions || transactions.length === 0) {
    insights.push({
      type: 'info',
      title: 'Welcome to Finance AI Coach! 🎉',
      message: 'Start by adding your first transaction to unlock personalized financial insights and recommendations.',
      priority: 'high',
    });

    if (totalBudget > 0) {
      insights.push({
        type: 'info',
        title: 'Budget Setup Complete',
        message: `Your monthly budget is set to ₹${totalBudget.toFixed(0)}. Add transactions to track your spending against this budget.`,
        priority: 'medium',
      });
    }

    if (!savingsGoals || savingsGoals.length === 0) {
      insights.push({
        type: 'info',
        title: 'Set Financial Goals',
        message: 'Create savings goals to stay motivated and track your financial progress.',
        priority: 'medium',
      });
    }

    return insights.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }

  // Budget insights
  if (spentPercentage > 90) {
    insights.push({
      type: 'warning',
      title: 'Budget Alert',
      message: `You've used ${spentPercentage.toFixed(1)}% of your monthly budget. Consider reducing expenses.`,
      priority: 'high',
    });
  } else if (spentPercentage > 75) {
    insights.push({
      type: 'warning',
      title: 'Budget Watch',
      message: `You're at ${spentPercentage.toFixed(1)}% of your monthly budget. Keep an eye on spending.`,
      priority: 'medium',
    });
  } else if (spentPercentage > 0 && spentPercentage <= 50) {
    insights.push({
      type: 'success',
      title: 'Great Budget Management',
      message: `You've only used ${spentPercentage.toFixed(1)}% of your monthly budget. Keep up the excellent spending discipline!`,
      priority: 'low',
    });
  }

  // Category-specific insights
  const budgetUsage = calculateBudgetUsage(transactions, budgetCategories);
  if (Object.keys(budgetUsage).length > 0) {
    Object.entries(budgetUsage).forEach(([category, usage]) => {
      if (usage.isOverBudget) {
        insights.push({
          type: 'warning',
          title: `${category} Over Budget`,
          message: `You've exceeded your ${category} budget by ₹${(usage.spent - usage.budget).toFixed(0)}.`,
          priority: 'high',
        });
      } else if (usage.percentage > 80) {
        insights.push({
          type: 'warning',
          title: `${category} Budget Alert`,
          message: `You've used ${usage.percentage.toFixed(1)}% of your ${category} budget.`,
          priority: 'medium',
        });
      }
    });
  }

  // Savings insights
  const monthlyIncome = userProfile?.monthly_income || 0;
  const monthlySavings = calculateMonthlySavings(monthlyIncome, totalSpent);
  const savingsRate = monthlyIncome > 0 ? (monthlySavings / monthlyIncome) * 100 : 0;

  if (savingsRate > 20) {
    insights.push({
      type: 'success',
      title: 'Great Savings Rate',
      message: `You're saving ${savingsRate.toFixed(1)}% of your income. Excellent financial discipline!`,
      priority: 'low',
    });
  } else if (savingsRate < 10 && monthlyIncome > 0) {
    insights.push({
      type: 'warning',
      title: 'Low Savings Rate',
      message: `Your savings rate is ${savingsRate.toFixed(1)}%. Try to save at least 20% of your income.`,
      priority: 'high',
    });
  }

  // Goal insights
  if (savingsGoals && savingsGoals.length > 0) {
    savingsGoals.forEach((goal) => {
      const progress = calculateGoalProgress(goal);
      const daysLeft = Math.ceil(
        (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );

      if (progress >= 100) {
        insights.push({
          type: 'success',
          title: 'Goal Achieved!',
          message: `Congratulations! You've reached your goal: ${goal.name}`,
          priority: 'low',
        });
      } else if (daysLeft < 30 && progress < 80) {
        insights.push({
          type: 'warning',
          title: 'Goal Behind Schedule',
          message: `Your goal "${goal.name}" is ${progress.toFixed(1)}% complete with ${daysLeft} days left.`,
          priority: 'medium',
        });
      }
    });
  }

  return insights.sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });
};
