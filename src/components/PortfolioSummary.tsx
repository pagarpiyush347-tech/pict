import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useAppData } from '../contexts/AppDataContext';
import { Package } from 'lucide-react';

const COLORS = ['#1f2937', '#374151', '#4b5563', '#6b7280', '#9ca3af', '#d1d5db', '#e5e7eb', '#f3f4f6'];

export function PortfolioSummary() {
  const { positions, paperTradingBalance, portfolioValue } = useAppData();

  // Calculate portfolio distribution based on actual holdings
  const portfolioData = positions.map((position, index) => ({
    name: position.symbol,
    value: (position.currentValue / portfolioValue) * 100,
    amount: position.currentValue,
    color: COLORS[index % COLORS.length],
  }));

  // Add cash as part of portfolio
  if (paperTradingBalance > 0) {
    portfolioData.push({
      name: 'Cash',
      value: (paperTradingBalance / portfolioValue) * 100,
      amount: paperTradingBalance,
      color: '#10b981',
    });
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-gray-900 mb-2">Portfolio Distribution</h3>
      <p className="text-sm text-gray-500 mb-6">
        Live asset allocation breakdown
      </p>
      
      {portfolioData.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No holdings yet</p>
          <p className="text-sm text-gray-400">Start buying stocks to see distribution</p>
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={portfolioData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {portfolioData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: any) => `${Number(value).toFixed(2)}%`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-6 space-y-3">
            {portfolioData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-700">{item.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">₹{item.amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  <p className="text-xs text-gray-500">{item.value.toFixed(2)}%</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}