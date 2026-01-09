import { useMemo, useState } from 'react';
import { Wallet, TrendingDown, PiggyBank, Plus, FileText, Bell } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useAppData } from '../../contexts/AppDataContext';

export function BudgetOverview() {
  const [showAddExpense, setShowAddExpense] = useState(false);
  const { budgetCategories, monthlyBudget, budgetExpenses, addBudgetExpense, userTransactions } = useAppData();
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [notifications, setNotifications] = useState({
    budgetWarnings: true,
    overBudgetAlerts: true,
    monthlyReports: true,
    savingsGoals: false
  });
  const [newAmount, setNewAmount] = useState('');
  const [newDate, setNewDate] = useState('');

  // Derive expenses from transaction history so budget stays in sync
  const expenseTransactions = useMemo(
    () => userTransactions.filter((t) => t.type === 'expense'),
    [userTransactions]
  );

  const spentByCategory = useMemo(() => {
    return expenseTransactions.reduce<Record<string, number>>((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});
  }, [expenseTransactions]);

  const monthlyExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
  const totalAllocated = budgetCategories.reduce((sum, c) => sum + (c.allocated || 0), 0);
  const monthlyIncome = totalAllocated > 0 ? totalAllocated : monthlyBudget; // Use total allocated from planner or fallback to fixed budget
  const savings = Math.max(0, monthlyIncome - monthlyExpenses);
  const savingsRate = monthlyIncome > 0 ? (savings / monthlyIncome) * 100 : 0;

  // Income vs Expenses by Month
  const incomeExpenseData = [
    { month: 'Jan', income: 80000, expenses: 52000 },
    { month: 'Feb', income: 82000, expenses: 54000 },
    { month: 'Mar', income: 85000, expenses: 51000 },
    { month: 'Apr', income: 85000, expenses: 58000 },
    { month: 'May', income: 88000, expenses: 55000 },
    { month: 'Jun', income: 85000, expenses: 56420 },
  ];

  // Expense Categories - only show categories with allocated budget
  const palette = ['#93c5fd', '#86efac', '#fcd34d', '#c4b5fd', '#fca5a5', '#fdba74', '#67e8f9', '#d4d4d8'];
  const expenseCategories = budgetCategories
    .filter(cat => cat.allocated > 0) // Only show categories with budget
    .map((cat, idx) => ({
      name: cat.name,
      budget: cat.allocated,
      spent: spentByCategory[cat.name] || 0,
      color: palette[idx % palette.length],
      icon: cat.icon || '📊',
    }));

  // Recent Expenses (live from transaction history, fallback to budgetExpenses)
  const recentExpenses = expenseTransactions.length > 0
    ? [...expenseTransactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5)
    : budgetExpenses.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Monthly Income */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Monthly Income</p>
            <div className="p-2 bg-blue-50 rounded-lg">
              <Wallet className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-4xl text-gray-900 mb-2">Rs. {monthlyIncome.toLocaleString('en-IN')}</p>
          <p className="text-xs text-gray-500">Total of income</p>
        </div>

        {/* Monthly Expenses */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Monthly Expenses</p>
            <div className="p-2 bg-red-50 rounded-lg">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <p className="text-4xl text-gray-900 mb-2">Rs. {monthlyExpenses.toLocaleString('en-IN')}</p>
          <p className="text-xs text-gray-500">Total of expense</p>
        </div>

        {/* Savings */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">Savings</p>
            <div className="p-2 bg-emerald-50 rounded-lg">
              <PiggyBank className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <p className="text-4xl text-gray-900 mb-2">Rs. {savings.toLocaleString('en-IN')}</p>
          <p className="text-xs text-emerald-600">{savingsRate.toFixed(1)}% of income</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => setShowAddExpense(true)}
          className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Expense
        </button>
        <button 
          onClick={() => {
            // Prepare CSV data
            const headers = ['Category', 'Icon', 'Allocated', 'Spent', 'Remaining', 'Status'];
            const csvRows = [headers.join(',')];
            
            // Add category data
            expenseCategories.forEach(cat => {
              const remaining = cat.budget - cat.spent;
              const percentSpent = (cat.spent / cat.budget) * 100;
              const status = percentSpent > 100 ? 'Over Budget' : percentSpent >= 80 ? 'Almost There' : 'On Track';
              
              const row = [
                cat.name,
                cat.icon,
                cat.budget,
                cat.spent,
                remaining,
                status
              ];
              csvRows.push(row.join(','));
            });
            
            // Add summary
            csvRows.push('');
            csvRows.push('Summary');
            csvRows.push(`Total Budget,${monthlyIncome}`);
            csvRows.push(`Total Expenses,${monthlyExpenses}`);
            csvRows.push(`Savings,${savings}`);
            csvRows.push(`Savings Rate,${savingsRate.toFixed(1)}%`);
            
            // Add recent expenses
            if (recentExpenses.length > 0) {
              csvRows.push('');
              csvRows.push('Recent Expenses');
              csvRows.push('Date,Category,Description,Amount');
              recentExpenses.forEach(exp => {
                csvRows.push(`${exp.date},${exp.category},"${exp.description}",${exp.amount}`);
              });
            }
            
            const csvContent = csvRows.join('\n');
            
            // Create and download file
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            
            link.setAttribute('href', url);
            link.setAttribute('download', `budget_data_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
          className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <FileText className="w-5 h-5" />
          Export Data
        </button>
      </div>

      {/* Budget Overview Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Budget Overview</h3>
          <p className="text-sm text-gray-500">Summary of your budget allocation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Total Budget Card */}
          <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
            <p className="text-sm text-blue-900 mb-2">Total Monthly Budget</p>
            <p className="text-3xl text-blue-900 mb-1">Rs. {monthlyBudget.toLocaleString('en-IN')}</p>
            <p className="text-xs text-blue-700">Allocated across 8 categories</p>
          </div>

          {/* Budget Utilization Card */}
          <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
            <p className="text-sm text-purple-900 mb-2">Budget Utilization</p>
            <p className="text-3xl text-purple-900 mb-1">
              {monthlyBudget > 0 ? ((monthlyExpenses / monthlyBudget) * 100).toFixed(1) : '0'}%
            </p>
            <p className="text-xs text-purple-700">Of total allocated budget</p>
          </div>
        </div>
      </div>

      {/* Income vs. Expenses Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Income vs. Expenses</h3>
          <p className="text-sm text-gray-500">Monthly comparison of your income and expenses</p>
        </div>
        
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={incomeExpenseData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
            />
            <Legend />
            <Bar dataKey="income" fill="#93c5fd" name="Income" radius={[8, 8, 0, 0]} />
            <Bar dataKey="expenses" fill="#fca5a5" name="Expenses" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Budget Limits */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1 flex items-center gap-2">
            <TrendingDown className="w-5 h-5" />
            Category Budget Limits
          </h3>
          <p className="text-sm text-gray-500">Budget allocation and spending by category</p>
        </div>

        <div className="space-y-6">
          {expenseCategories.map((category, index) => {
            const percentSpent = category.budget > 0 ? (category.spent / category.budget) * 100 : 0;
            const isOverBudget = percentSpent > 100;
            const remaining = category.budget - category.spent;
            
            return (
              <div key={index} className={`p-5 rounded-xl border-2 transition-all hover:shadow-md ${
                isOverBudget 
                  ? 'bg-red-50 border-red-200' 
                  : percentSpent >= 80 
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm border border-gray-200">
                      {category.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">{category.name}</p>
                      <p className="text-xs text-gray-500">
                        Spent: ₹{category.spent.toLocaleString('en-IN')} ({percentSpent.toFixed(0)}%)
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">₹{category.budget.toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-500">Budget limit</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="relative w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-2.5 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.min(percentSpent, 100)}%`,
                        backgroundColor: isOverBudget ? '#ef4444' : percentSpent >= 80 ? '#f59e0b' : '#10b981'
                      }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className={remaining >= 0 ? 'text-emerald-600 font-medium' : 'text-red-600 font-medium'}>
                      {remaining >= 0 ? `₹${remaining.toLocaleString('en-IN')} left` : `₹${Math.abs(remaining).toLocaleString('en-IN')} over`}
                    </span>
                    <span className={`px-2 py-1 rounded-full ${
                      isOverBudget 
                        ? 'bg-red-100 text-red-700'
                        : percentSpent >= 80
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {isOverBudget ? 'Over Budget!' : percentSpent >= 80 ? 'Almost there' : 'On track'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Expense Modal */}
      {showAddExpense && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl text-gray-900 mb-4">Add New Expense</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Description</label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Enter description"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  <option value="">Select category</option>
                  {expenseCategories.map((cat) => (
                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Amount</label>
                <input
                  type="number"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="₹0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Date</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddExpense(false)}
                  className="flex-1 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    const amt = parseFloat(newAmount);
                    if (!newCategory || isNaN(amt) || amt <= 0) {
                      alert('Please select a category and enter a valid amount.');
                      return;
                    }
                    const dateStr = newDate || new Date().toISOString().slice(0, 10);
                    addBudgetExpense({
                      description: newDesc || 'Expense',
                      category: newCategory,
                      amount: amt,
                      date: dateStr,
                    });
                    // reset and close
                    setNewDesc('');
                    setNewCategory('');
                    setNewAmount('');
                    setNewDate('');
                    setShowAddExpense(false);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Add Expense
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}