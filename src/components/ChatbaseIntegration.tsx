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
    positions, 
    budgetCategories, 
    savingsGoals, 
    paperTradingBalance,
    portfolioValue 
  } = useAppData();
  const { user } = useAuth();

  useEffect(() => {
    // Wait for Chatbase to load
    const checkChatbase = setInterval(() => {
      if (window.chatbase) {
        clearInterval(checkChatbase);
        
        // Calculate portfolio value from positions
        const currentPortfolioValue = positions?.reduce((sum, position) => 
          sum + (position?.currentValue || 0), 0
        ) || 0;

        // Calculate total budget spent
        const totalSpent = budgetCategories?.reduce((sum, budget) => sum + (budget?.spent || 0), 0) || 0;
        const totalBudgetLimit = budgetCategories?.reduce((sum, budget) => sum + (budget?.allocated || 0), 0) || 0;

        // Calculate savings progress
        const totalSavingsTarget = savingsGoals?.reduce((sum, goal) => sum + (goal?.targetAmount || 0), 0) || 0;
        const totalSavingsCurrent = savingsGoals?.reduce((sum, goal) => sum + (goal?.currentAmount || 0), 0) || 0;

        // Recent transactions summary
        const recentTransactions = transactions?.slice(0, 5).map(t => ({
          type: t?.type || 'Unknown',
          symbol: t?.symbol || 'N/A',
          quantity: t?.quantity || 0,
          price: t?.price || 0,
          timestamp: t?.timestamp
        })) || [];

        // Create context string with user's financial data
        const contextData = {
          user: {
            name: user?.name || 'User',
            email: user?.email
          },
          portfolio: {
            totalValue: currentPortfolioValue.toFixed(2),
            positions: positions?.map(p => ({
              symbol: p?.symbol || 'N/A',
              quantity: p?.quantity || 0,
              currentPrice: p?.currentPrice || 0,
              totalValue: (p?.currentValue || 0).toFixed(2)
            })) || []
          },
          paperTrading: {
            balance: paperTradingBalance.toFixed(2)
          },
          budget: {
            totalSpent: totalSpent.toFixed(2),
            totalLimit: totalBudgetLimit.toFixed(2),
            remainingBudget: (totalBudgetLimit - totalSpent).toFixed(2),
            categories: budgetCategories?.map(b => ({
              category: b?.name || 'Unknown',
              spent: b?.spent || 0,
              allocated: b?.allocated || 0,
              remaining: ((b?.allocated || 0) - (b?.spent || 0)).toFixed(2)
            })) || []
          },
          savings: {
            totalTarget: totalSavingsTarget.toFixed(2),
            totalCurrent: totalSavingsCurrent.toFixed(2),
            progress: totalSavingsTarget > 0 
              ? ((totalSavingsCurrent / totalSavingsTarget) * 100).toFixed(1) + '%'
              : '0%',
            goals: savingsGoals?.map(g => ({
              name: g?.name || 'Unknown',
              target: g?.targetAmount || 0,
              current: g?.currentAmount || 0,
              deadline: g?.deadline || 'N/A'
            })) || []
          },
          recentTransactions: recentTransactions,
          summary: `User has a portfolio worth ₹${currentPortfolioValue.toFixed(2)}, paper trading balance of ₹${paperTradingBalance.toFixed(2)}, has spent ₹${totalSpent.toFixed(2)} out of ₹${totalBudgetLimit.toFixed(2)} budget this month, and is ${totalSavingsTarget > 0 ? ((totalSavingsCurrent / totalSavingsTarget) * 100).toFixed(1) : '0'}% towards their savings goals.`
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
  }, [transactions, positions, budgetCategories, savingsGoals, paperTradingBalance, portfolioValue, user]);

  return null; // This component doesn't render anything
}
