import { Save, Bell, Target, Calendar } from 'lucide-react';
import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export function BudgetSettings() {
  const [monthlyIncome, setMonthlyIncome] = useState(10000);
  const [categories, setCategories] = useState([
    { name: 'Stocks', budget: 3000, color: '#3b82f6', max: 10000 },
    { name: 'Bonds', budget: 1500, color: '#8b5cf6', max: 10000 },
    { name: 'Mutual Funds', budget: 2500, color: '#10b981', max: 10000 },
    { name: 'Real Estate', budget: 2000, color: '#6b7280', max: 10000 },
    { name: 'Cryptocurrency', budget: 1000, color: '#f59e0b', max: 10000 },
  ]);

  const handleSliderChange = (index: number, value: number) => {
    const newCategories = [...categories];
    newCategories[index].budget = value;
    setCategories(newCategories);
  };

  const totalBudget = categories.reduce((sum, cat) => sum + cat.budget, 0);

  // Data for pie chart
  const chartData = categories.map(cat => ({
    name: cat.name,
    value: cat.budget,
    color: cat.color
  }));

  return (
    <div className="space-y-6">
      {/* Monthly Budget Settings */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Monthly Budget Settings</h3>
          <p className="text-sm text-gray-500">Set your monthly income and expense limits</p>
        </div>

        <div className="mb-6">
          <label className="text-sm text-gray-700 mb-3 block">Monthly Income</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
            <input
              type="number"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
        </div>

        <div>
          <h4 className="text-sm text-gray-900 mb-4">Expense Categories</h4>
          <div className="space-y-5">
            {categories.map((category, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-700">{category.name}</label>
                  <div className="px-3 py-1 bg-blue-600 text-white rounded text-xs">
                    ${category.budget}
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max={category.max}
                  step="100"
                  value={category.budget}
                  onChange={(e) => handleSliderChange(index, Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, ${category.color} 0%, ${category.color} ${(category.budget / category.max) * 100}%, #e5e7eb ${(category.budget / category.max) * 100}%, #e5e7eb 100%)`
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Budget Allocation Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Budget Allocation</h3>
          <p className="text-sm text-gray-500">Visual breakdown of your budget</p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Pie Chart */}
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-3">
            {categories.map((category, index) => {
              const percentage = totalBudget > 0 ? ((category.budget / totalBudget) * 100).toFixed(1) : 0;
              return (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-900">${category.budget.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{percentage}%</p>
                  </div>
                </div>
              );
            })}
            <div className="pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-900">Total Budget</span>
                <span className="text-sm text-gray-900">${totalBudget.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-yellow-100 rounded-lg">
            <Bell className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <h3 className="text-gray-900">Notifications & Alerts</h3>
            <p className="text-sm text-gray-500">Manage budget alerts and reminders</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm text-gray-900 mb-1">Budget Warnings</p>
              <p className="text-xs text-gray-500">Alert when spending reaches 80% of budget</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-900"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm text-gray-900 mb-1">Over Budget Alerts</p>
              <p className="text-xs text-gray-500">Notify when exceeding category budget</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-900"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm text-gray-900 mb-1">Monthly Reports</p>
              <p className="text-xs text-gray-500">Receive monthly spending summary via email</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-900"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="text-sm text-gray-900 mb-1">Savings Goals</p>
              <p className="text-xs text-gray-500">Track progress towards savings targets</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-900"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      </div>
    </div>
  );
}