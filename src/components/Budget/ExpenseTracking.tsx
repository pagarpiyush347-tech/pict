import { Calendar, Filter, Download, Search } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export function ExpenseTracking() {
  const dailyExpenses = [
    { date: '2024-12-15', expenses: [
      { category: 'Food & Dining', description: 'Lunch at Restaurant', amount: 850, time: '13:30' },
      { category: 'Transportation', description: 'Uber Ride', amount: 250, time: '09:15' },
    ]},
    { date: '2024-12-14', expenses: [
      { category: 'Food & Dining', description: 'Grocery Shopping', amount: 2850, time: '18:45' },
      { category: 'Shopping', description: 'Clothing Store', amount: 3200, time: '16:20' },
      { category: 'Entertainment', description: 'Movie Tickets', amount: 600, time: '20:00' },
    ]},
    { date: '2024-12-13', expenses: [
      { category: 'Housing', description: 'Monthly Rent', amount: 25000, time: '10:00' },
      { category: 'Utilities', description: 'Electricity Bill', amount: 1800, time: '11:30' },
      { category: 'Transportation', description: 'Fuel', amount: 2500, time: '15:00' },
    ]},
  ];

  const categoryData = [
    { name: 'Housing', value: 44.3, amount: 25000, color: '#93c5fd' },
    { name: 'Food', value: 19.2, amount: 10850, color: '#86efac' },
    { name: 'Transport', value: 12.8, amount: 7200, color: '#fcd34d' },
    { name: 'Utilities', value: 8.5, amount: 4800, color: '#c4b5fd' },
    { name: 'Entertainment', value: 8.1, amount: 4570, color: '#fca5a5' },
    { name: 'Others', value: 7.1, amount: 4000, color: '#d4d4d8' },
  ];

  const totalExpenses = categoryData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search expenses..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
          </div>
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Date Range
          </button>
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Category
          </button>
          <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-gray-900 mb-1">Expense Breakdown</h3>
            <p className="text-sm text-gray-500">Distribution by category</p>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number, name: string, props: any) => [
                  `₹${props.payload.amount.toLocaleString('en-IN')} (${value}%)`,
                  name
                ]}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2">
            {categoryData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="text-gray-900">₹{item.amount.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-gray-900 mb-1">Spending Summary</h3>
            <p className="text-sm text-gray-500">This month's statistics</p>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Expenses</p>
              <p className="text-2xl text-gray-900">₹{totalExpenses.toLocaleString('en-IN')}</p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Daily Average</p>
              <p className="text-2xl text-gray-900">₹{Math.round(totalExpenses / 30).toLocaleString('en-IN')}</p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Largest Expense</p>
              <p className="text-2xl text-gray-900">₹25,000</p>
              <p className="text-xs text-gray-500 mt-1">Monthly Rent</p>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Transactions</p>
              <p className="text-2xl text-gray-900">47</p>
              <p className="text-xs text-gray-500 mt-1">This month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Expenses List */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Expense History</h3>
          <p className="text-sm text-gray-500">Detailed transaction history</p>
        </div>

        <div className="space-y-6">
          {dailyExpenses.map((day, dayIndex) => {
            const dayTotal = day.expenses.reduce((sum, exp) => sum + exp.amount, 0);
            
            return (
              <div key={dayIndex}>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
                  <p className="text-sm text-gray-900">{day.date}</p>
                  <p className="text-sm text-gray-900">Total: ₹{dayTotal.toLocaleString('en-IN')}</p>
                </div>
                
                <div className="space-y-2">
                  {day.expenses.map((expense, expIndex) => (
                    <div key={expIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 mb-1">{expense.description}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">{expense.category}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-500">{expense.time}</span>
                        </div>
                      </div>
                      <p className="text-sm text-red-600">-₹{expense.amount.toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
