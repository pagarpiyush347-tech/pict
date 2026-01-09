import { Save, Bell, Target, Calendar, DollarSign, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useAppData } from '../../contexts/AppDataContext';

export function BudgetSettings() {
  const { budgetCategories, setBudgetCategories } = useAppData();
  const [notifications, setNotifications] = useState({
    budgetWarnings: true,
    overBudgetAlerts: true,
    monthlyReports: true,
    savingsGoals: false
  });

  const totalBudget = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);

  const handleCategoryBudgetChange = (categoryId: string, newAmount: number) => {
    setBudgetCategories(prev => prev.map(cat => 
      cat.id === categoryId ? { ...cat, allocated: newAmount } : cat
    ));
  };

  const handleSaveSettings = () => {
    // Save notification preferences to localStorage
    localStorage.setItem('budgetNotifications', JSON.stringify(notifications));
    alert('✅ Settings saved successfully!');
  };

  // Data for pie chart - only show categories with budget
  const chartData = budgetCategories
    .filter(cat => cat.allocated > 0)
    .map(cat => ({
      name: cat.name,
      value: cat.allocated,
      color: cat.color || '#3b82f6',
      icon: cat.icon
    }));

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Budget Settings</h2>
            <p className="text-gray-300">Manage your budget categories and preferences</p>
          </div>
          <div className="hidden md:block p-4 bg-white/10 rounded-xl backdrop-blur-sm">
            <DollarSign className="w-8 h-8" />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-gray-300 mb-1">Total Budget</p>
            <p className="text-2xl font-bold">₹{totalBudget.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-gray-300 mb-1">Categories</p>
            <p className="text-2xl font-bold">{budgetCategories.filter(c => c.allocated > 0).length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-gray-300 mb-1">Active Alerts</p>
            <p className="text-2xl font-bold">{Object.values(notifications).filter(Boolean).length}</p>
          </div>
        </div>
      </div>
      {/* Category Budget Adjustments */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Category Budget Limits
          </h3>
          <p className="text-sm text-gray-500">Adjust budget allocation for each category</p>
        </div>

        <div className="space-y-6">
          {budgetCategories.filter(cat => cat.allocated > 0).map((category) => {
            const percentSpent = category.allocated > 0 ? (category.spent / category.allocated) * 100 : 0;
            return (
              <div key={category.id} className="p-5 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm border border-gray-200">
                      {category.icon}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-900">{category.name}</label>
                      <p className="text-xs text-gray-500">
                        Spent: ₹{category.spent.toLocaleString('en-IN')} ({percentSpent.toFixed(0)}%)
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <input
                      type="number"
                      value={category.allocated}
                      onChange={(e) => handleCategoryBudgetChange(category.id, Number(e.target.value))}
                      className="w-32 px-3 py-2 text-right border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 font-medium"
                      min="0"
                      step="100"
                    />
                    <p className="text-xs text-gray-500 mt-1">Budget limit</p>
                  </div>
                </div>
                <div className="relative w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${Math.min(percentSpent, 100)}%`,
                      backgroundColor: percentSpent > 100 ? '#ef4444' : percentSpent >= 80 ? '#f59e0b' : '#10b981'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Budget Allocation Visualization */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Budget Distribution</h3>
          <p className="text-sm text-gray-500">Visual breakdown of your budget allocation</p>
        </div>

        {chartData.length > 0 ? (
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Pie Chart */}
            <div className="flex-shrink-0">
              <ResponsiveContainer width={350} height={350}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={130}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '8px 12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex-1 w-full space-y-3">
              {chartData.map((item, index) => {
                const percentage = totalBudget > 0 ? ((item.value / totalBudget) * 100).toFixed(1) : 0;
                return (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-6 h-6 rounded-lg shadow-sm"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{item.icon}</span>
                        <span className="text-sm font-medium text-gray-900">{item.name}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-gray-900">₹{item.value.toLocaleString('en-IN')}</p>
                      <p className="text-xs text-gray-500">{percentage}% of total</p>
                    </div>
                  </div>
                );
              })}
              <div className="pt-3 mt-3 border-t-2 border-gray-200">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl text-white">
                  <span className="font-semibold">Total Budget</span>
                  <span className="text-lg font-bold">₹{totalBudget.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p className="mb-2">No budget categories set</p>
            <p className="text-sm">Go to Budget Planner to create your budget</p>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2 font-medium"
        >
          Reset
        </button>
        <button 
          onClick={handleSaveSettings}
          className="px-8 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 font-medium"
        >
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      </div>
    </div>
  );
}