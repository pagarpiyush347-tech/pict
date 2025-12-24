import { TrendingUp, TrendingDown, Package } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

export function StockList() {
  const { positions, stocks } = useAppData();

  // Get live stock data for positions
  const positionsWithLiveData = positions.map(position => {
    const liveStock = stocks.find(s => s.symbol === position.symbol);
    return {
      ...position,
      changePercent: liveStock?.changePercent || 0,
    };
  });

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-gray-900">My Holdings</h3>
        <span className="text-sm text-gray-600">{positions.length} {positions.length === 1 ? 'Stock' : 'Stocks'}</span>
      </div>
      
      {positions.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No holdings yet</p>
          <p className="text-sm text-gray-400">Buy stocks to see them here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {positionsWithLiveData.map((position) => (
            <div
              key={position.symbol}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-sm text-white">{position.symbol.substring(0, 2)}</span>
                </div>
                <div>
                  <p className="text-gray-900">{position.symbol}</p>
                  <p className="text-sm text-gray-500">{position.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{position.quantity} shares</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-900">₹{position.currentValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                <p className="text-sm text-gray-500">₹{position.currentPrice.toFixed(2)}/share</p>
                <div className="flex items-center gap-1 justify-end mt-1">
                  {position.pnl >= 0 ? (
                    <TrendingUp className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-600" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      position.pnl >= 0 ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    {position.pnl >= 0 ? '+' : ''}₹{position.pnl.toFixed(2)} ({position.pnlPercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}