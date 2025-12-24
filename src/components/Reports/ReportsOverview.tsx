import { TrendingUp, TrendingDown, Calendar, Download, FileText } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

export function ReportsOverview() {
  // Portfolio performance data
  const performanceData = [
    { month: 'Jan', value: 98500 },
    { month: 'Feb', value: 101200 },
    { month: 'Mar', value: 104685 },
    { month: 'Apr', value: 103200 },
    { month: 'May', value: 106800 },
    { month: 'Jun', value: 104685 },
  ];

  // Asset performance data
  const assetPerformanceData = [
    { name: 'NVDA', returns: 24.5, invested: 15000, current: 18675 },
    { name: 'RELIANCE', returns: 12.3, invested: 20000, current: 22460 },
    { name: 'TCS', returns: 8.7, invested: 18000, current: 19566 },
    { name: 'INFY', returns: 6.2, invested: 12000, current: 12744 },
    { name: 'HDFC Bank', returns: 4.1, invested: 15000, current: 15615 },
    { name: 'ICICI Bank', returns: 2.8, invested: 10000, current: 10280 },
    { name: 'ITC', returns: -1.5, invested: 8000, current: 7880 },
    { name: 'GLD', returns: -3.8, invested: 6000, current: 5772 },
  ];

  const totalProfit = 4685.75;
  const totalProfitPercent = 4.69;
  const bestAsset = assetPerformanceData[0];
  const worstAsset = assetPerformanceData[assetPerformanceData.length - 1];

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-4">
        <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Select Date Range
        </button>
        <button className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Total Profit/Loss */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Profit/Loss</p>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl text-emerald-600 mb-1">
            ${totalProfit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm text-emerald-600">+{totalProfitPercent}% Since Investment</p>
        </div>

        {/* Best Performing Asset */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Best Performing Asset</p>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-3xl text-gray-900 mb-1">{bestAsset.name}</p>
          <p className="text-sm text-emerald-600">+{bestAsset.returns}% (3 months)</p>
        </div>

        {/* Worst Performing Asset */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Worst Performing Asset</p>
            <TrendingDown className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl text-gray-900 mb-1">{worstAsset.name}</p>
          <p className="text-sm text-red-600">{worstAsset.returns}% (3 months)</p>
        </div>

        {/* Recent Period */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Recent Period</p>
            <Calendar className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-3xl text-gray-900 mb-1">Q1 2025</p>
          <p className="text-sm text-gray-600">Jan 1, 2025 - Mar 31, 2025</p>
        </div>
      </div>

      {/* Portfolio Performance Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Portfolio Performance</h3>
          <p className="text-sm text-gray-500">6-month portfolio value trend</p>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={performanceData}>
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
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
              name="Portfolio Value"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Asset Performance Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Asset Performance Breakdown</h3>
          <p className="text-sm text-gray-500">Individual asset returns and performance</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm text-gray-700">Asset</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Invested</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Current Value</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">Returns</th>
                <th className="text-right py-3 px-4 text-sm text-gray-700">P&L</th>
              </tr>
            </thead>
            <tbody>
              {assetPerformanceData.map((asset, index) => {
                const profitLoss = asset.current - asset.invested;
                const isProfit = profitLoss >= 0;

                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-900">{asset.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      ${asset.invested.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      ${asset.current.toLocaleString('en-US')}
                    </td>
                    <td className={`py-3 px-4 text-sm text-right ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                      {isProfit ? '+' : ''}{asset.returns}%
                    </td>
                    <td className={`py-3 px-4 text-sm text-right ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                      {isProfit ? '+' : ''}${profitLoss.toLocaleString('en-US')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Returns Comparison */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 mb-1">Returns Comparison</h3>
          <p className="text-sm text-gray-500">Compare returns across all assets</p>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={assetPerformanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} label={{ value: 'Returns (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `${value}%`}
            />
            <Bar 
              dataKey="returns" 
              fill="#10b981"
              radius={[8, 8, 0, 0]}
              name="Returns (%)"
            >
              {assetPerformanceData.map((entry, index) => (
                <rect key={`rect-${index}`} fill={entry.returns >= 0 ? '#10b981' : '#ef4444'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
