import { TrendingUp, TrendingDown, Package, ExternalLink } from 'lucide-react';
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

  const openTradingView = (symbol: string) => {
    window.open(`https://www.tradingview.com/chart/?symbol=BSE%3A${symbol}`, '_blank');
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900">My Holdings</h3>
            <p className="text-sm text-gray-500 mt-0.5">Real-time portfolio tracking</p>
          </div>
          <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-semibold rounded-full">
            {positions.length} {positions.length === 1 ? 'Stock' : 'Stocks'}
          </span>
        </div>
      </div>
      
      {positions.length === 0 ? (
        <div className="text-center py-16 px-6">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-gray-900 font-medium mb-2">No holdings yet</p>
          <p className="text-sm text-gray-500">Buy stocks from the chart above to build your portfolio</p>
        </div>
      ) : (
        <div className="p-6">
          <div className="space-y-3">
            {positionsWithLiveData.map((position) => (
              <div
                key={position.symbol}
                className="group relative border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all bg-white"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left: Stock Info */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-base font-bold">{position.symbol.substring(0, 2)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-base font-bold text-gray-900">{position.symbol}</p>
                        <button
                          onClick={() => openTradingView(position.symbol)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          title="View on TradingView"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-blue-600 hover:text-blue-700" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-500 truncate">{position.name}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-400">{position.quantity} shares</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-400">Avg: ₹{position.buyPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Value & P&L */}
                  <div className="text-right flex-shrink-0">
                    <p className="text-lg font-bold text-gray-900">
                      ₹{position.currentValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-sm text-gray-500 mt-0.5">
                      ₹{position.currentPrice.toFixed(2)}/share
                    </p>
                    <div className="flex items-center gap-1 justify-end mt-2">
                      {position.pnl >= 0 ? (
                        <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5 text-red-600" />
                      )}
                      <span
                        className={`text-sm font-semibold ${
                          position.pnl >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {position.pnl >= 0 ? '+' : ''}₹{position.pnl.toFixed(2)}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          position.pnl >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        ({position.pnlPercent.toFixed(2)}%)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Investment Details Bar */}
                <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-gray-500">Invested: </span>
                      <span className="font-semibold text-gray-700">₹{position.invested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Returns: </span>
                      <span className={`font-semibold ${position.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {position.pnl >= 0 ? '+' : ''}{position.pnlPercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    Live data from TradingView
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Portfolio Summary Footer */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Invested</span>
              <span className="text-sm font-bold text-gray-900">
                ₹{positions.reduce((sum, pos) => sum + pos.invested, 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-gray-600">Current Value</span>
              <span className="text-sm font-bold text-gray-900">
                ₹{positions.reduce((sum, pos) => sum + pos.currentValue, 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-gray-600">Total P&L</span>
              <span className={`text-sm font-bold ${
                positions.reduce((sum, pos) => sum + pos.pnl, 0) >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {positions.reduce((sum, pos) => sum + pos.pnl, 0) >= 0 ? '+' : ''}
                ₹{positions.reduce((sum, pos) => sum + pos.pnl, 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}