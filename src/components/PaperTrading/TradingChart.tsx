import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Stock } from '../PaperTrading';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TradingChartProps {
  stock: Stock;
}

export function TradingChart({ stock }: TradingChartProps) {
  const [chartData, setChartData] = useState<any[]>([]);
  const [timeframe, setTimeframe] = useState('1D');

  useEffect(() => {
    // Generate initial chart data
    const data = [];
    let price = stock.open;
    for (let i = 0; i < 50; i++) {
      price = price * (1 + (Math.random() - 0.5) * 0.01);
      data.push({
        time: i,
        price: parseFloat(price.toFixed(2)),
      });
    }
    setChartData(data);
  }, [stock.symbol]);

  useEffect(() => {
    // Update chart with latest price
    const interval = setInterval(() => {
      setChartData(prev => {
        const newData = [...prev];
        newData.shift();
        newData.push({
          time: prev[prev.length - 1].time + 1,
          price: stock.price,
        });
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [stock.price]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 h-full">
      {/* Stock Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl text-gray-900">{stock.symbol}</h2>
            <p className="text-sm text-gray-500">{stock.name}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl text-gray-900">₹{stock.price.toFixed(2)}</p>
            <div className="flex items-center gap-1 justify-end mt-1">
              {stock.changePercent >= 0 ? (
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span className={`text-sm ${stock.changePercent >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {stock.change >= 0 ? '+' : ''}₹{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>

        {/* Stock Stats */}
        <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="text-xs text-gray-500">Open</p>
            <p className="text-sm text-gray-900">₹{stock.open.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">High</p>
            <p className="text-sm text-emerald-600">₹{stock.high.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Low</p>
            <p className="text-sm text-red-600">₹{stock.low.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Volume</p>
            <p className="text-sm text-gray-900">{(stock.volume / 1000).toFixed(0)}K</p>
          </div>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex items-center gap-2 mb-4">
        {['1D', '1W', '1M', '3M', '1Y'].map((tf) => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              timeframe === tf
                ? 'bg-gray-900 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            hide
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            domain={['dataMin - 10', 'dataMax + 10']}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
            formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Price']}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke={stock.changePercent >= 0 ? '#059669' : '#dc2626'}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
