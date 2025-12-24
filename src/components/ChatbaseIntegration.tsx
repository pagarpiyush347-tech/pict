import { useEffect } from 'react';
import { useAppData } from '../contexts/AppDataContext';
import { useAuth } from '../contexts/AuthContext';

declare global {
  interface Window {
    chatbase: any;
  }
}

export function ChatbaseIntegration() {
  const { 
    transactions, 
    portfolio, 
    budgets, 
    savingsGoals, 
    paperTradingBalance 
  } = useAppData();
  const { user } = useAuth();

  useEffect(() => {
    // Wait for Chatbase to load
    const checkChatbase = setInterval(() => {
      if (window.chatbase) {
        clearInterval(checkChatbase);
        
        // Calculate portfolio value
        const portfolioValue = portfolio.reduce((sum, stock) => 
          sum + (stock.currentPrice * stock.quantity), 0
        );

        // Calculate total budget spent
        const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
        const totalBudgetLimit = budgets.reduce((sum, budget) => sum + budget.limit, 0);

        // Calculate savings progress
        const totalSavingsTarget = savingsGoals.reduce((sum, goal) => sum + goal.targetAmount, 0);
        const totalSavingsCurrent = savingsGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);

        // Recent transactions summary
        const recentTransactions = transactions.slice(0, 5).map(t => ({
          category: t.category,
          amount: t.amount,
          date: t.date
        }));

        // Create context string with user's financial data
        const contextData = {
          user: {
            name: user?.name || 'User',
            email: user?.email
          },
          portfolio: {
            totalValue: portfolioValue.toFixed(2),
            stocks: portfolio.map(s => ({
              symbol: s.symbol,
              quantity: s.quantity,
              currentPrice: s.currentPrice,
              totalValue: (s.quantity * s.currentPrice).toFixed(2)
            }))
          },
          paperTrading: {
            balance: paperTradingBalance.toFixed(2)
          },
          budget: {
            totalSpent: totalSpent.toFixed(2),
            totalLimit: totalBudgetLimit.toFixed(2),
            remainingBudget: (totalBudgetLimit - totalSpent).toFixed(2),
            categories: budgets.map(b => ({
              category: b.category,
              spent: b.spent,
              limit: b.limit,
              remaining: (b.limit - b.spent).toFixed(2)
            }))
          },
          savings: {
            totalTarget: totalSavingsTarget.toFixed(2),
            totalCurrent: totalSavingsCurrent.toFixed(2),
            progress: ((totalSavingsCurrent / totalSavingsTarget) * 100).toFixed(1) + '%',
            goals: savingsGoals.map(g => ({
              name: g.name,
              target: g.targetAmount,
              current: g.currentAmount,
              deadline: g.deadline
            }))
          },
          recentTransactions: recentTransactions,
          summary: `User has a portfolio worth $${portfolioValue.toFixed(2)}, paper trading balance of $${paperTradingBalance.toFixed(2)}, has spent $${totalSpent.toFixed(2)} out of $${totalBudgetLimit.toFixed(2)} budget this month, and is ${((totalSavingsCurrent / totalSavingsTarget) * 100).toFixed(1)}% towards their savings goals.`
        };

        // Set context for Chatbase
        window.chatbase('setContext', {
          userFinancialData: JSON.stringify(contextData, null, 2)
        });

        // Set user identification
        if (user?.email) {
          window.chatbase('setUserId', user.email);
          window.chatbase('setUserData', {
            name: user.name,
            email: user.email
          });
        }

        console.log('Chatbase context updated with user data');
      }
    }, 100);

    // Cleanup
    return () => clearInterval(checkChatbase);
  }, [transactions, portfolio, budgets, savingsGoals, paperTradingBalance, user]);

  return null; // This component doesn't render anything
}
