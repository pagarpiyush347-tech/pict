import { useState } from 'react';
import { Wallet, TrendingDown, PiggyBank, Plus, FileText, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

export function BudgetOverview() {
  const [showAddExpense, setShowAddExpense] = useState(false);

  const monthlyIncome = 85000;
  const monthlyExpenses = 56420;
  const savings = monthlyIncome - monthlyExpenses;
  const savingsRate = (savings / monthlyIncome) * 100;

  // Income vs Expenses by Month
  const incomeExpenseData = [
    { month: 'Jan', income: 80000, expenses: 52000 },
    { month: 'Feb', income: 82000, expenses: 54000 },
    { month: 'Mar', income: 85000, expenses: 51000 },
    { month: 'Apr', income: 85000, expenses: 58000 },
    { month: 'May', income: 88000, expenses: 55000 },
    { month: 'Jun', income: 85000, expenses: 56420 },
  ];

  // Expense Categories
  const expenseCategories = [
    { name: 'Housing', budget: 25000, spent: 25000, color: '#93c5fd', icon: '🏠' },
    { name: 'Food & Dining', budget: 12000, spent: 10850, color: '#86efac', icon: '🍽️' },
    { name: 'Transportation', budget: 8000, spent: 7200, color: '#fcd34d', icon: '🚗' },
    { name: 'Utilities', budget: 5000, spent: 4800, color: '#c4b5fd', icon: '💡' },
    { name: 'Entertainment', budget: 6000, spent: 4570, color: '#fca5a5', icon: '🎬' },
    { name: 'Shopping', budget: 8000, spent: 6200, color: '#fdba74', icon: '🛍️' },
    { name: 'Healthcare', budget: 4000, spent: 2800, color: '#67e8f9', icon: '⚕️' },
    { name: 'Others', budget: 3000, spent: 2000, color: '#d4d4d8', icon: '📦' },
  ];

  // Recent Expenses
  const recentExpenses = [
    { id: 1, description: 'Grocery Shopping', category: 'Food & Dining', amount: 2850, date: '2024-12-14', type: 'expense' },
    { id: 2, description: 'Monthly Rent', category: 'Housing', amount: 25000, date: '2024-12-13', type: 'expense' },
    { id: 3, description: 'Uber Ride', category: 'Transportation', amount: 450, date: '2024-12-13', type: 'expense' },
    { id: 4, description: 'Netflix Subscription', category: 'Entertainment', amount: 799, date: '2024-12-12', type: 'expense' },
    { id: 5, description: 'Monthly Salary', category: 'Income', amount: 85000, date: '2024-12-10', type: 'income' },
  ];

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
        <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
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
            <p className="text-3xl text-blue-900 mb-1">
              Rs. {expenseCategories.reduce((sum, cat) => sum + cat.budget, 0).toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-blue-700">Allocated across 8 categories</p>
          </div>

          {/* Budget Utilization Card */}
          <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
            <p className="text-sm text-purple-900 mb-2">Budget Utilization</p>
            <p className="text-3xl text-purple-900 mb-1">
              {((monthlyExpenses / expenseCategories.reduce((sum, cat) => sum + cat.budget, 0)) * 100).toFixed(1)}%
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

      {/* Expense Categories */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Expense Categories</h3>
          <p className="text-sm text-gray-500">Budget allocation and spending by category</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {expenseCategories.map((category, index) => {
            const percentSpent = (category.spent / category.budget) * 100;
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
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm">
                      {category.icon}
                    </div>
                    <div>
                      <p className="text-sm text-gray-900 mb-1">{category.name}</p>
                      <p className="text-xs text-gray-500">
                        ₹{category.spent.toLocaleString('en-IN')} / ₹{category.budget.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs ${
                    isOverBudget 
                      ? 'bg-red-100 text-red-700'
                      : percentSpent >= 80
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {percentSpent.toFixed(0)}%
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="relative w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-2.5 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.min(percentSpent, 100)}%`,
                        backgroundColor: isOverBudget ? '#ef4444' : percentSpent >= 80 ? '#f59e0b' : category.color
                      }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className={remaining >= 0 ? 'text-emerald-600' : 'text-red-600'}>
                      {remaining >= 0 ? `₹${remaining.toLocaleString('en-IN')} left` : `₹${Math.abs(remaining).toLocaleString('en-IN')} over`}
                    </span>
                    <span className="text-gray-500">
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
                  placeholder="Enter description"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Category</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900">
                  <option>Select category</option>
                  {expenseCategories.map((cat) => (
                    <option key={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Amount</label>
                <input
                  type="number"
                  placeholder="₹0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Date</label>
                <input
                  type="date"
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
                  onClick={() => setShowAddExpense(false)}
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