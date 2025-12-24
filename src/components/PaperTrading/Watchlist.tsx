import { TrendingUp, TrendingDown } from 'lucide-react';
import { Stock } from '../PaperTrading';

interface WatchlistProps {
  stocks: Stock[];
  selectedStock: Stock;
  onSelectStock: (stock: Stock) => void;
}

export function Watchlist({ stocks, selectedStock, onSelectStock }: WatchlistProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 h-full">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-gray-900">Watchlist</h3>
        <p className="text-xs text-gray-500 mt-1">Live market prices</p>
      </div>
      <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 400px)' }}>
        {stocks.map((stock) => {
          const isSelected = stock.symbol === selectedStock.symbol;
          return (
            <button
              key={stock.symbol}
              onClick={() => onSelectStock(stock)}
              className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                isSelected ? 'bg-gray-50 border-l-4 border-l-gray-900' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-1">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 truncate">{stock.symbol}</p>
                  <p className="text-xs text-gray-500 truncate">{stock.name}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2">
                <p className="text-sm text-gray-900">₹{stock.price.toFixed(2)}</p>
                <div className="flex items-center gap-1">
                  {stock.changePercent >= 0 ? (
                    <TrendingUp className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-600" />
                  )}
                  <span className={`text-xs ${stock.changePercent >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
