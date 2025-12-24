import { useState } from 'react';
import { TrendingUp, Building2, PiggyBank, Repeat, BarChart3, PieChart } from 'lucide-react';
import { PieChart as RechartsPC, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export function PortfolioOverview() {
  const portfolioValue = 8547650;
  const totalInvested = 7200000;
  const totalReturns = portfolioValue - totalInvested;
  const returnsPercent = (totalReturns / totalInvested) * 100;

  const bonds = {
    total: 1250000,
    activeCount: 8,
    icon: Building2,
    color: 'bg-blue-100'
  };

  const mutualFunds = {
    total: 2393342,
    availableCount: 15,
    icon: BarChart3,
    color: 'bg-emerald-100'
  };

  const sips = {
    total: 2447650,
    activeCount: 6,
    icon: Repeat,
    color: 'bg-purple-100'
  };

  const assetAllocation = [
    { name: 'Equity Stocks', value: 35, amount: 2991678, color: '#93c5fd' },
    { name: 'Mutual Funds', value: 28, amount: 2393342, color: '#86efac' },
    { name: 'Bonds', value: 20, amount: 1709530, color: '#c4b5fd' },
    { name: 'Fixed Deposits', value: 12, amount: 1025718, color: '#fcd34d' },
    { name: 'Gold', value: 5, amount: 427382, color: '#fca5a5' },
  ];

  const investmentDistribution = [
    { name: 'Large Cap', value: 40, color: '#93c5fd' },
    { name: 'Mid Cap', value: 25, color: '#bfdbfe' },
    { name: 'Small Cap', value: 15, color: '#dbeafe' },
    { name: 'Debt Funds', value: 12, color: '#86efac' },
    { name: 'International', value: 8, color: '#c4b5fd' },
  ];

  return (
    <div className="space-y-6">
      {/* Portfolio Dashboard Card */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl mb-1 text-gray-900">Portfolio Dashboard</h2>
            <p className="text-gray-600 text-sm">Financial summary and insights</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 mb-1">TOTAL PORTFOLIO VALUE</p>
            <p className="text-3xl text-gray-900">₹{portfolioValue.toLocaleString('en-IN')}</p>
            <p className="text-sm text-emerald-600 mt-1">
              +₹{totalReturns.toLocaleString('en-IN')} ({returnsPercent.toFixed(2)}%)
            </p>
          </div>
        </div>
      </div>

      {/* Investment Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Bonds */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 ${bonds.color} rounded-lg`}>
              <bonds.icon className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-sm text-gray-500 mb-1">Total Bonds</p>
          <p className="text-2xl text-gray-900 mb-1">
            ₹{bonds.total.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-gray-500">{bonds.activeCount} Active Bonds</p>
        </div>

        {/* Total Mutual Funds */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 ${mutualFunds.color} rounded-lg`}>
              <mutualFunds.icon className="w-6 h-6 text-emerald-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-sm text-gray-500 mb-1">Total Mutual Funds</p>
          <p className="text-2xl text-gray-900 mb-1">
            ₹{mutualFunds.total.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-gray-500">{mutualFunds.availableCount} Available Funds</p>
        </div>

        {/* Total SIPs */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 ${sips.color} rounded-lg`}>
              <sips.icon className="w-6 h-6 text-purple-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-sm text-gray-500 mb-1">Total SIPs</p>
          <p className="text-2xl text-gray-900 mb-1">
            ₹{sips.total.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-gray-500">{sips.activeCount} Active SIPs</p>
        </div>
      </div>

      {/* Asset Allocation and Investment Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Asset Allocation */}
        <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-xl border-2 border-indigo-200 p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-gray-900 mb-1 text-xl font-bold flex items-center gap-2">
                <span className="text-2xl">📊</span>
                Asset Allocation
              </h3>
              <p className="text-sm text-indigo-600 font-medium">Distribution of your investments</p>
            </div>
            <div className="bg-indigo-100 px-3 py-1 rounded-full">
              <span className="text-xs font-semibold text-indigo-700">Live Data</span>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPC>
              <Pie
                data={assetAllocation}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {assetAllocation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: 'white'
                }}
                formatter={(value: number, name: string, props: any) => [
                  `₹${props.payload.amount.toLocaleString('en-IN')} (${value}%)`,
                  name
                ]}
              />
              <Legend />
            </RechartsPC>
          </ResponsiveContainer>

          <div className="mt-4 space-y-3">
            {assetAllocation.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm bg-white p-3 rounded-lg hover:bg-indigo-50 transition-colors duration-200 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full shadow-md" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700 font-medium">{item.name}</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{item.value}%</span>
                </div>
                <span className="text-gray-900 font-semibold">₹{item.amount.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Distribution */}
        <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 rounded-xl border-2 border-green-200 p-6 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-gray-900 mb-1 text-xl font-bold flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                Investment Distribution
              </h3>
              <p className="text-sm text-green-600 font-medium">Most diversified one of your portfolio</p>
            </div>
            <div className="bg-green-100 px-3 py-1 rounded-full">
              <span className="text-xs font-semibold text-green-700">Optimized</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <RechartsPC>
              <Pie
                data={investmentDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {investmentDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
            </RechartsPC>
          </ResponsiveContainer>

          <div className="mt-4 space-y-3">
            {investmentDistribution.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-gray-900">{item.value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}