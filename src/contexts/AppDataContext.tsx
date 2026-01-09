import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Stock, Position, Transaction } from '../components/PaperTrading';

interface AppDataContextType {
  // Paper Trading Data
  paperTradingBalance: number;
  setPaperTradingBalance: (balance: number | ((prev: number) => number)) => void;
  positions: Position[];
  setPositions: (positions: Position[] | ((prev: Position[]) => Position[])) => void;
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[] | ((prev: Transaction[]) => Transaction[])) => void;
  stocks: Stock[];
  setStocks: (stocks: Stock[]) => void;
  
  // Trading Functions
  buyStock: (symbol: string, quantity: number, price: number) => void;
  sellStock: (symbol: string, quantity: number, price: number) => void;
  
  // Portfolio Data
  portfolioValue: number;
  totalPnL: number;
  totalPnLPercent: number;
  
  // Budget Data
  monthlyBudget: number;
  totalExpenses: number;
  budgetCategories: BudgetCategory[];
  setBudgetCategories: (categories: BudgetCategory[] | ((prev: BudgetCategory[]) => BudgetCategory[])) => void;
  budgetExpenses: BudgetExpense[];
  addBudgetExpense: (expense: Omit<BudgetExpense, 'id'>) => void;
  
  // Savings Goals
  savingsGoals: SavingsGoal[];
  setSavingsGoals: (goals: SavingsGoal[] | ((prev: SavingsGoal[]) => SavingsGoal[])) => void;
  
  // User Transactions (Income/Expense)
  userTransactions: UserTransaction[];
  setUserTransactions: (transactions: UserTransaction[] | ((prev: UserTransaction[]) => UserTransaction[])) => void;
  addUserTransaction: (transaction: Omit<UserTransaction, 'id'>) => void;
  updateUserTransaction: (id: number, transaction: UserTransaction) => void;
  deleteUserTransaction: (id: number) => void;
}

export interface UserTransaction {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  time: string;
  paymentMethod: string;
  splitPeople?: { name: string; amount: number }[];
  splitCategories?: { category: string; amount: number }[];
  isSplit?: boolean;
}

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  icon: string;
  color: string;
}

export interface BudgetExpense {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string; // ISO date string
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  icon: string;
  color: string;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

const initialStocks: Stock[] = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2544.90, change: 0, changePercent: 0, volume: 1234567, high: 2560, low: 2520, open: 2530 },
  { symbol: 'INFY', name: 'Infosys', price: 1597.80, change: 0, changePercent: 0, volume: 987654, high: 1610, low: 1585, open: 1590 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1678.50, change: 0, changePercent: 0, volume: 2345678, high: 1690, low: 1665, open: 1670 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3891.50, change: 0, changePercent: 0, volume: 567890, high: 3920, low: 3875, open: 3880 },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1098.75, change: 0, changePercent: 0, volume: 3456789, high: 1110, low: 1090, open: 1095 },
  { symbol: 'SBIN', name: 'State Bank of India', price: 745.60, change: 0, changePercent: 0, volume: 4567890, high: 755, low: 740, open: 742 },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1234.30, change: 0, changePercent: 0, volume: 1876543, high: 1245, low: 1225, open: 1230 },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever', price: 2456.80, change: 0, changePercent: 0, volume: 654321, high: 2470, low: 2445, open: 2450 },
  { symbol: 'ITC', name: 'ITC Limited', price: 456.90, change: 0, changePercent: 0, volume: 5678901, high: 462, low: 454, open: 455 },
  { symbol: 'WIPRO', name: 'Wipro Limited', price: 567.40, change: 0, changePercent: 0, volume: 2345678, high: 575, low: 562, open: 565 },
];

const initialBudgetCategories: BudgetCategory[] = [
  { id: '1', name: 'Food & Dining', allocated: 8000, spent: 6234, icon: '🍔', color: 'from-orange-500 to-red-500' },
  { id: '2', name: 'Transportation', allocated: 3000, spent: 2156, icon: '🚗', color: 'from-blue-500 to-cyan-500' },
  { id: '3', name: 'Entertainment', allocated: 2000, spent: 1890, icon: '🎮', color: 'from-purple-500 to-pink-500' },
  { id: '4', name: 'Shopping', allocated: 5000, spent: 3421, icon: '🛍️', color: 'from-pink-500 to-rose-500' },
  { id: '5', name: 'Bills & Utilities', allocated: 4000, spent: 3890, icon: '💡', color: 'from-yellow-500 to-orange-500' },
  { id: '6', name: 'Education', allocated: 6000, spent: 4200, icon: '📚', color: 'from-green-500 to-emerald-500' },
];

const initialSavingsGoals: SavingsGoal[] = [
  {
    id: '1',
    name: 'Emergency Fund',
    targetAmount: 50000,
    currentAmount: 32000,
    deadline: '2025-06-30',
    category: 'Safety',
    icon: '🛡️',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: '2',
    name: 'Laptop for College',
    targetAmount: 75000,
    currentAmount: 48000,
    deadline: '2025-08-15',
    category: 'Education',
    icon: '💻',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: '3',
    name: 'Trip to Goa',
    targetAmount: 25000,
    currentAmount: 18500,
    deadline: '2025-12-20',
    category: 'Travel',
    icon: '✈️',
    color: 'from-orange-500 to-red-500',
  },
];

export function AppDataProvider({ children }: { children: ReactNode }) {
  // Paper Trading State
  const [paperTradingBalance, setPaperTradingBalance] = useState(100000);
  const [positions, setPositions] = useState<Position[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stocks, setStocks] = useState<Stock[]>(initialStocks);
  
  // Budget State - Load from localStorage or use initial data
  const [budgetCategories, setBudgetCategories] = useState<BudgetCategory[]>(() => {
    const saved = localStorage.getItem('budgetCategories');
    return saved ? JSON.parse(saved) : initialBudgetCategories;
  });
  const [budgetExpenses, setBudgetExpenses] = useState<BudgetExpense[]>(() => {
    const saved = localStorage.getItem('budgetExpenses');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Savings Goals State - Load from localStorage or use initial data
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem('savingsGoals');
    return saved ? JSON.parse(saved) : initialSavingsGoals;
  });
  
  // User Transactions State - Load from localStorage
  const [userTransactions, setUserTransactions] = useState<UserTransaction[]>(() => {
    const saved = localStorage.getItem('userTransactions');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Persist data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('savingsGoals', JSON.stringify(savingsGoals));
  }, [savingsGoals]);

  useEffect(() => {
    localStorage.setItem('budgetCategories', JSON.stringify(budgetCategories));
  }, [budgetCategories]);

  useEffect(() => {
    localStorage.setItem('budgetExpenses', JSON.stringify(budgetExpenses));
  }, [budgetExpenses]);

  useEffect(() => {
    localStorage.setItem('userTransactions', JSON.stringify(userTransactions));
  }, [userTransactions]);

  // Calculate portfolio metrics
  const portfolioValue = positions.reduce((sum, pos) => sum + pos.currentValue, 0) + paperTradingBalance;
  const totalPnL = portfolioValue - 100000;
  const totalPnLPercent = (totalPnL / 100000) * 100;
  
  // Calculate budget metrics
  const monthlyBudget = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);
  const totalExpenses = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);

  // Budget functions
  const addBudgetExpense = (expense: Omit<BudgetExpense, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const newExpense: BudgetExpense = { id, ...expense };
    setBudgetExpenses(prev => [newExpense, ...prev]);

    // Increment spent in the matching category
    setBudgetCategories(prev => prev.map(cat =>
      cat.name === expense.category
        ? { ...cat, spent: (cat.spent || 0) + (expense.amount || 0) }
        : cat
    ));
  };
  
  // Real-time stock price updates every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prevStocks =>
        prevStocks.map(stock => {
          const changePercent = (Math.random() - 0.5) * 0.5;
          const newPrice = stock.price * (1 + changePercent / 100);
          const change = newPrice - stock.open;

          return {
            ...stock,
            price: parseFloat(newPrice.toFixed(2)),
            change: parseFloat(change.toFixed(2)),
            changePercent: parseFloat(((change / stock.open) * 100).toFixed(2)),
            high: Math.max(stock.high, newPrice),
            low: Math.min(stock.low, newPrice),
          };
        })
      );
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Update positions with current stock prices
  useEffect(() => {
    setPositions(prevPositions =>
      prevPositions.map(position => {
        const currentStock = stocks.find(s => s.symbol === position.symbol);
        if (!currentStock) return position;

        const currentValue = position.quantity * currentStock.price;
        const pnl = currentValue - position.invested;
        const pnlPercent = (pnl / position.invested) * 100;

        return {
          ...position,
          currentPrice: currentStock.price,
          currentValue,
          pnl,
          pnlPercent,
        };
      })
    );
  }, [stocks]);

  // Trading Functions
  const buyStock = (symbol: string, quantity: number, price: number) => {
    const currentStock = stocks.find(s => s.symbol === symbol);
    if (!currentStock) return;

    const totalCost = quantity * price;
    if (totalCost > paperTradingBalance) return;

    setPaperTradingBalance(prev => prev - totalCost);
    setTransactions(prev => [...prev, { 
      id: `${Date.now()}-${symbol}`,
      type: 'BUY', 
      symbol, 
      name: currentStock.name,
      quantity, 
      price, 
      total: totalCost,
      timestamp: new Date()
    }]);

    // Update stocks with new quantity
    setStocks(prev => prev.map(stock =>
      stock.symbol === symbol
        ? { ...stock, quantity: (stock.quantity || 0) + quantity }
        : stock
    ));

    const existingPosition = positions.find(pos => pos.symbol === symbol);
    if (existingPosition) {
      setPositions(prev => prev.map(pos =>
        pos.symbol === symbol
          ? {
            ...pos,
            quantity: pos.quantity + quantity,
            invested: pos.invested + totalCost,
          }
          : pos
      ));
    } else {
      setPositions(prev => [...prev, {
        symbol,
        name: currentStock.name,
        quantity,
        buyPrice: price,
        invested: totalCost,
        currentPrice: price,
        currentValue: totalCost,
        pnl: 0,
        pnlPercent: 0,
      }]);
    }
  };

  const sellStock = (symbol: string, quantity: number, price: number) => {
    const currentStock = stocks.find(s => s.symbol === symbol);
    if (!currentStock) return;

    const existingPosition = positions.find(pos => pos.symbol === symbol);
    if (!existingPosition || quantity > existingPosition.quantity) return;

    const totalRevenue = quantity * price;
    setPaperTradingBalance(prev => prev + totalRevenue);
    setTransactions(prev => [...prev, { 
      id: `${Date.now()}-${symbol}`,
      type: 'SELL', 
      symbol, 
      name: currentStock.name,
      quantity, 
      price, 
      total: totalRevenue,
      timestamp: new Date()
    }]);

    // Update stocks with reduced quantity
    setStocks(prev => prev.map(stock =>
      stock.symbol === symbol
        ? { ...stock, quantity: Math.max(0, (stock.quantity || 0) - quantity) }
        : stock
    ));

    if (quantity === existingPosition.quantity) {
      setPositions(prev => prev.filter(pos => pos.symbol !== symbol));
    } else {
      const investedPerShare = existingPosition.invested / existingPosition.quantity;
      setPositions(prev => prev.map(pos =>
        pos.symbol === symbol
          ? {
            ...pos,
            quantity: pos.quantity - quantity,
            invested: pos.invested - (investedPerShare * quantity),
          }
          : pos
      ));
    }
  };

  const value: AppDataContextType = {
    paperTradingBalance,
    setPaperTradingBalance,
    positions,
    setPositions,
    transactions,
    setTransactions,
    stocks,
    setStocks,
    buyStock,
    sellStock,
    portfolioValue,
    totalPnL,
    totalPnLPercent,
    monthlyBudget,
    totalExpenses,
    budgetCategories,
    setBudgetCategories,
    budgetExpenses,
    addBudgetExpense,
    savingsGoals,
    setSavingsGoals,
    userTransactions,
    setUserTransactions,
    addUserTransaction: (transaction: Omit<UserTransaction, 'id'>) => {
      const id = Date.now();
      const newTransaction: UserTransaction = { id, ...transaction };
      setUserTransactions(prev => [newTransaction, ...prev]);
      
      // If it's an expense, also add to budget expenses
      if (transaction.type === 'expense') {
        addBudgetExpense({
          description: transaction.description,
          category: transaction.category,
          amount: transaction.amount,
          date: transaction.date
        });
      }
    },
    updateUserTransaction: (id: number, transaction: UserTransaction) => {
      setUserTransactions(prev => prev.map(t => t.id === id ? transaction : t));
      
      // Update budget expense if it's an expense transaction
      if (transaction.type === 'expense') {
        // Find and update the corresponding budget expense
        setBudgetExpenses(prev => {
          const expenseIndex = prev.findIndex(e => 
            e.description === transaction.description && 
            e.date === transaction.date
          );
          if (expenseIndex !== -1) {
            const updated = [...prev];
            updated[expenseIndex] = {
              ...updated[expenseIndex],
              description: transaction.description,
              category: transaction.category,
              amount: transaction.amount,
              date: transaction.date
            };
            return updated;
          }
          return prev;
        });
        
        // Update budget category spent amount
        setBudgetCategories(prev => prev.map(cat => {
          const categoryExpenses = budgetExpenses.filter(e => e.category === cat.name);
          const totalSpent = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
          return { ...cat, spent: totalSpent };
        }));
      }
    },
    deleteUserTransaction: (id: number) => {
      const transaction = userTransactions.find(t => t.id === id);
      setUserTransactions(prev => prev.filter(t => t.id !== id));
      
      // Remove from budget expenses if it's an expense
      if (transaction && transaction.type === 'expense') {
        setBudgetExpenses(prev => {
          const filtered = prev.filter(e => 
            !(e.description === transaction.description && 
              e.date === transaction.date &&
              e.amount === transaction.amount)
          );
          return filtered;
        });
        
        // Update budget category spent amount
        setBudgetCategories(prev => prev.map(cat => {
          const categoryExpenses = budgetExpenses.filter(e => e.category === cat.name);
          const totalSpent = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
          return { ...cat, spent: totalSpent };
        }));
      }
    },
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
}