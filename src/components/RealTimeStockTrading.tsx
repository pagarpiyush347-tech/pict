import { useState, useEffect } from 'react';
import { Search, Clock, TrendingUp, TrendingDown, Star, X, ChevronDown, Activity } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CryptoMarketScreener } from './CryptoMarketScreener';

export function RealTimeStockTrading() {
  const { stocks, paperTradingBalance, portfolioValue, buyStock, sellStock } = useAppData();
  const [selectedStock, setSelectedStock] = useState(stocks[0]);
  const [timeframe, setTimeframe] = useState<'1D' | '5D' | '1M' | '3M' | '6M' | 'YTD' | '1Y' | '5Y' | 'All'>('6M');
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(selectedStock.price);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [watchlist, setWatchlist] = useState<string[]>(stocks.slice(0, 5).map(s => s.symbol));
  const [currentTime, setCurrentTime] = useState(new Date());
  const [orderTypeSelect, setOrderTypeSelect] = useState<'market' | 'limit' | 'stop'>('market');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setPrice(selectedStock.price);
  }, [selectedStock]);

  const generateChartData = (stock: typeof stocks[0], period: string) => {
    const dataPoints: Record<string, number> = {
      '1D': 24, '5D': 120, '1M': 30, '3M': 90, '6M': 180,
      'YTD': 250, '1Y': 365, '5Y': 365 * 5, 'All': 365 * 10
    };

    const points = dataPoints[period] || 180;
    const data = [];
    let currentPrice = stock.price * (1 - stock.change / 100);
    
    for (let i = 0; i < points; i++) {
      const variance = (Math.random() - 0.5) * (stock.price * 0.015);
      currentPrice = currentPrice + variance + (stock.change / 100 * stock.price / points);
      data.push({
        time: i,
        price: parseFloat(currentPrice.toFixed(2))
      });
    }
    return data;
  };

  const chartData = generateChartData(selectedStock, timeframe);
  const filteredStocks = stocks.filter(stock =>
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const watchlistStocks = stocks.filter(stock => watchlist.includes(stock.symbol));

  const handlePlaceOrder = () => {
    const totalCost = price * quantity;
    
    if (orderType === 'buy') {
      if (totalCost > paperTradingBalance) {
        alert('Insufficient balance! You need ₹' + totalCost.toLocaleString('en-IN') + ' but only have ₹' + paperTradingBalance.toLocaleString('en-IN'));
        return;
      }
      buyStock(selectedStock.symbol, quantity, price);
      alert(`✓ Successfully bought ${quantity} shares of ${selectedStock.symbol} at ₹${price.toFixed(2)}`);
      setQuantity(1);
    } else {
      sellStock(selectedStock.symbol, quantity, price);
      alert(`✓ Successfully sold ${quantity} shares of ${selectedStock.symbol} at ₹${price.toFixed(2)}`);
      setQuantity(1);
    }
  };

  const handleStockSelect = (stock: typeof stocks[0]) => {
    setSelectedStock(stock);
    setSearchTerm('');
    setShowSearchResults(false);
  };

  const toggleWatchlist = (symbol: string) => {
    if (watchlist.includes(symbol)) {
      setWatchlist(watchlist.filter(s => s !== symbol));
    } else {
      setWatchlist([...watchlist, symbol]);
    }
  };

  const bidPrice = selectedStock.price * 0.9998;
  const askPrice = selectedStock.price * 1.0002;
  const highPrice = selectedStock.price * 1.02;
  const lowPrice = selectedStock.price * 0.98;
  const volume = (Math.random() * 2 + 0.5).toFixed(2) + 'M';
  const timeString = currentTime.toLocaleTimeString('en-IN', { 
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true 
  });
  const userHolding = selectedStock.quantity || 0;

  // Build TradingView URL
  const getInterval = () => {
    if (timeframe === '1D') return '5';
    if (timeframe === '5D') return '15';
    if (timeframe === '1M') return '60';
    if (timeframe === '3M') return 'D';
    if (timeframe === '6M') return 'D';
    if (timeframe === 'YTD') return 'D';
    if (timeframe === '1Y') return 'D';
    if (timeframe === '5Y') return 'W';
    return 'M';
  };
  
  const symbolEncoded = 'BSE' + ':' + selectedStock.symbol;
  const tradingViewUrl = 'https' + ':' + '//s.tradingview.com/widgetembed/?frameElementId=tradingview_' + selectedStock.symbol + '&symbol=' + encodeURIComponent(symbolEncoded) + '&interval=' + getInterval() + '&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=f1f3f6&theme=light&style=1&withdateranges=1&showpopupbutton=1&locale=en';

  return (
    <div className="space-y-6">
      {/* Chart Section - Full Width */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Chart Header with Stock Info */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-semibold">{selectedStock.symbol.substring(0, 2)}</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-gray-900">{selectedStock.symbol}</h3>
                  <Star className="w-4 h-4 text-yellow-500" />
                </div>
                <p className="text-sm text-gray-500">{selectedStock.name}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-gray-500">Current Price</span>
                <span className="text-2xl font-bold text-gray-900">₹{selectedStock.price.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-end gap-2 mt-1">
                <span className="text-sm text-gray-500">24h Change</span>
                <span className={`flex items-center gap-1 text-base font-semibold ${selectedStock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedStock.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div className="bg-gray-50 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-500 mb-1">High</p>
              <p className="text-sm font-semibold text-gray-900">₹{(selectedStock.price * 1.02).toFixed(2)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-500 mb-1">Low</p>
              <p className="text-sm font-semibold text-gray-900">₹{(selectedStock.price * 0.98).toFixed(2)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-500 mb-1">Volume</p>
              <p className="text-sm font-semibold text-gray-900">{(Math.random() * 2 + 0.5).toFixed(2)}M</p>
            </div>
            <div className="bg-gray-50 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-500 mb-1">Time</p>
              <p className="text-xs font-semibold text-gray-900">{currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</p>
            </div>
          </div>

          {/* Timeframe Buttons */}
          <div className="flex items-center gap-2">
            {(['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'All'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setTimeframe(period)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  timeframe === period
                    ? 'bg-gray-900 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {period}
              </button>
            ))}
          </div>

          {/* Stock search connects to chart selection */}
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-900 mb-2">Search stocks</p>
            <div className="relative">
              <input
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Type a symbol or company name"
              />
              {searchTerm && (
                <button
                  className="absolute right-2 top-2 text-gray-400 hover:text-gray-600"
                  onClick={() => {
                    setSearchTerm('');
                    setShowSearchResults(false);
                  }}
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {showSearchResults && searchTerm && (
                <div className="absolute z-20 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg max-h-64 overflow-auto">
                  {filteredStocks.length === 0 && (
                    <div className="px-4 py-3 text-sm text-gray-500">No matches found</div>
                  )}
                  {filteredStocks.map((stock) => (
                    <button
                      key={stock.symbol}
                      onClick={() => handleStockSelect(stock)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center justify-between"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{stock.symbol}</p>
                        <p className="text-xs text-gray-500">{stock.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">₹{stock.price.toFixed(2)}</p>
                        <p className={`text-xs font-medium ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TradingView Chart */}
        <div className="relative w-full" style={{ height: '600px', minHeight: '600px' }}>
          <iframe
            src={tradingViewUrl}
            style={{ width: '100%', height: '100%', margin: '0', padding: '0' }}
            frameBorder="0"
            scrolling="no"
            title="TradingView Advanced Chart"
          />
        </div>
      </div>

      {/* Cryptocurrency Market Screener - Full Width */}
      {/* <CryptoMarketScreener /> */}
    </div>
  );
}
