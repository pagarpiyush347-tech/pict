import { TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function ProfitLossReport() {
  // Monthly P&L data
  const monthlyPnL = [
    { month: 'Jan 2025', profit: 850, loss: 120, net: 730 },
    { month: 'Feb 2025', profit: 1200, loss: 350, net: 850 },
    { month: 'Mar 2025', profit: 2100, loss: 280, net: 1820 },
    { month: 'Apr 2025', profit: 980, loss: 450, net: 530 },
    { month: 'May 2025', profit: 1850, loss: 200, net: 1650 },
    { month: 'Jun 2025', profit: 1150, loss: 345, net: 805 },
  ];

  // Category-wise P&L
  const categoryPnL = [
    { category: 'Stocks', profit: 5280, loss: 890, net: 4390, count: 8 },
    { category: 'Mutual Funds', profit: 2450, loss: 320, net: 2130, count: 5 },
    { category: 'Bonds', profit: 890, loss: 45, net: 845, count: 3 },
    { category: 'Crypto', profit: 1240, loss: 890, net: 350, count: 4 },
    { category: 'Real Estate', profit: 450, loss: 180, net: 270, count: 1 },
  ];

  const totalProfit = monthlyPnL.reduce((sum, item) => sum + item.profit, 0);
  const totalLoss = monthlyPnL.reduce((sum, item) => sum + item.loss, 0);
  const netProfitLoss = totalProfit - totalLoss;
  const profitMargin = ((netProfitLoss / totalProfit) * 100).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Total Profit */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Profit</p>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl text-emerald-600 mb-1">
            ${totalProfit.toLocaleString('en-US')}
          </p>
          <p className="text-sm text-gray-500">From all transactions</p>
        </div>

        {/* Total Loss */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Loss</p>
            <TrendingDown className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl text-red-600 mb-1">
            ${totalLoss.toLocaleString('en-US')}
          </p>
          <p className="text-sm text-gray-500">From all transactions</p>
        </div>

        {/* Net P&L */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Net P&L</p>
            <DollarSign className="w-5 h-5 text-gray-600" />
          </div>
          <p className={`text-3xl mb-1 ${netProfitLoss >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {netProfitLoss >= 0 ? '+' : ''}${netProfitLoss.toLocaleString('en-US')}
          </p>
          <p className="text-sm text-gray-500">Overall balance</p>
        </div>

        {/* Profit Margin */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Profit Margin</p>
            <Percent className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-3xl text-gray-900 mb-1">
            {profitMargin}%
          </p>
          <p className="text-sm text-gray-500">Net profit percentage</p>
        </div>
      </div>

      {/* Monthly P&L Trend */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Monthly Profit & Loss Trend</h3>
          <p className="text-sm text-gray-500">Track your monthly profit and loss over time</p>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={monthlyPnL}>
            <defs>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `$${value.toLocaleString('en-US')}`}
            />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="profit" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorProfit)"
              name="Profit"
            />
            <Area 
              type="monotone" 
              dataKey="loss" 
              stroke="#ef4444" 
              fillOpacity={1} 
              fill="url(#colorLoss)"
              name="Loss"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Category-wise P&L */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Category-wise Profit & Loss</h3>
          <p className="text-sm text-gray-500">Breakdown by investment category</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm text-gray-700">Category</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Transactions</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Total Profit</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Total Loss</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Net P&L</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {categoryPnL.map((category, index) => {
                const isProfit = category.net >= 0;

                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-900">{category.category}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">{category.count}</td>
                    <td className="py-3 px-4 text-sm text-emerald-600 text-right">
                      +${category.profit.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 px-4 text-sm text-red-600 text-right">
                      -${category.loss.toLocaleString('en-US')}
                    </td>
                    <td className={`py-3 px-4 text-sm text-right ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                      {isProfit ? '+' : ''}${category.net.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        isProfit ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {isProfit ? 'Profitable' : 'Loss'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Details */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Monthly P&L Details</h3>
          <p className="text-sm text-gray-500">Detailed monthly breakdown</p>
        </div>

        <div className="space-y-3">
          {monthlyPnL.map((month, index) => {
            const isProfit = month.net >= 0;
            const profitPercentage = ((month.profit / (month.profit + month.loss)) * 100).toFixed(1);

            return (
              <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-gray-900">{month.month}</p>
                  <p className={`text-sm ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isProfit ? '+' : ''}${month.net.toLocaleString('en-US')} Net
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Profit</p>
                    <p className="text-sm text-emerald-600">+${month.profit.toLocaleString('en-US')}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Loss</p>
                    <p className="text-sm text-red-600">-${month.loss.toLocaleString('en-US')}</p>
                  </div>
                </div>
                <div className="relative w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-emerald-500"
                    style={{ width: `${profitPercentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
