import { useState, useEffect } from 'react';
import { Search, Clock, TrendingUp, TrendingDown, Star, X, ChevronDown, Activity } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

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

  return (
    <div className="space-y-6">
      {/* Top Bar - Stock Info & Key Metrics */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center justify-between gap-6">
          {/* Stock Identity */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white text-xl">{selectedStock.symbol.substring(0, 2)}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-2xl text-gray-900">{selectedStock.symbol}</h2>
                <button
                  onClick={() => toggleWatchlist(selectedStock.symbol)}
                  className="text-gray-400 hover:text-yellow-500 transition-colors"
                >
                  {watchlist.includes(selectedStock.symbol) ? (
                    <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ) : (
                    <Star className="w-5 h-5" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-500">{selectedStock.name}</p>
              {userHolding > 0 && (
                <p className="text-xs text-blue-600 mt-1">Holding: {userHolding} shares</p>
              )}
            </div>
          </div>

          {/* Price & Change */}
          <div className="flex items-center gap-8">
            <div>
              <p className="text-xs text-gray-500 mb-1">Current Price</p>
              <p className="text-3xl text-gray-900">₹{selectedStock.price.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">24h Change</p>
              <p className={`text-2xl flex items-center gap-2 ${selectedStock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {selectedStock.change >= 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Market Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg px-4 py-3">
              <p className="text-xs text-gray-500 mb-1">High</p>
              <p className="text-lg text-gray-900">₹{highPrice.toFixed(2)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg px-4 py-3">
              <p className="text-xs text-gray-500 mb-1">Low</p>
              <p className="text-lg text-gray-900">₹{lowPrice.toFixed(2)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg px-4 py-3">
              <p className="text-xs text-gray-500 mb-1">Volume</p>
              <p className="text-lg text-gray-900">{volume}</p>
            </div>
            <div className="bg-gray-50 rounded-lg px-4 py-3">
              <p className="text-xs text-gray-500 mb-1">Time</p>
              <p className="text-sm text-gray-900">{timeString}</p>
            </div>
          </div>

          {/* Account Info */}
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg px-5 py-3 text-white min-w-[200px]">
              <p className="text-xs text-blue-100 mb-1">Portfolio Value</p>
              <p className="text-xl">₹{portfolioValue.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg px-5 py-3 text-white min-w-[200px]">
              <p className="text-xs text-purple-100 mb-1">Available Balance</p>
              <p className="text-xl">₹{paperTradingBalance.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>

        {/* BID/ASK Bar */}
        <div className="mt-6 pt-6 border-t border-gray-200 flex items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Activity className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-600">Market Depth:</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-green-700 font-medium">BID</span>
                <span className="text-lg text-green-700">₹{bidPrice.toFixed(2)}</span>
              </div>
              <div className="w-px h-6 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-red-700 font-medium">ASK</span>
                <span className="text-lg text-red-700">₹{askPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Spread: ₹{(askPrice - bidPrice).toFixed(2)}
          </div>
        </div>
      </div>

      {/* Main Trading Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            {/* Chart Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg text-gray-900">Price Chart</h3>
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
            </div>

            {/* Chart */}
            <div className="h-[450px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={selectedStock.change >= 0 ? '#10b981' : '#ef4444'} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={selectedStock.change >= 0 ? '#10b981' : '#ef4444'} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="time" 
                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                    tickLine={false}
                    axisLine={{ stroke: '#e5e7eb' }}
                  />
                  <YAxis 
                    domain={['dataMin - 50', 'dataMax + 50']}
                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                    tickLine={false}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickFormatter={(value) => `₹${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '12px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Price']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke={selectedStock.change >= 0 ? '#10b981' : '#ef4444'} 
                    strokeWidth={3}
                    dot={false}
                    activeDot={{ r: 6 }}
                    fill="url(#colorPrice)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Search Section */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mt-6">
            <h3 className="text-lg text-gray-900 mb-4">Search Stocks</h3>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by symbol or company name..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSearchResults(e.target.value.length > 0);
                }}
                onFocus={() => setShowSearchResults(searchTerm.length > 0)}
                className="w-full pl-12 pr-12 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
              {searchTerm && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setShowSearchResults(false);
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Search Results */}
            {showSearchResults && filteredStocks.length > 0 && (
              <div className="mt-4 max-h-80 overflow-y-auto border border-gray-200 rounded-lg">
                {filteredStocks.map((stock) => (
                  <button
                    key={stock.symbol}
                    onClick={() => handleStockSelect(stock)}
                    className="w-full text-left p-4 transition-all hover:bg-gray-50 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm">{stock.symbol.substring(0, 2)}</span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-900">{stock.symbol}</span>
                            {watchlist.includes(stock.symbol) && (
                              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                            )}
                          </div>
                          <span className="text-xs text-gray-500">{stock.name}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-gray-900 block mb-1">₹{stock.price.toFixed(2)}</span>
                        <span className={`text-xs flex items-center gap-1 ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {stock.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {showSearchResults && filteredStocks.length === 0 && (
              <div className="mt-4 p-8 text-center border border-gray-200 rounded-lg bg-gray-50">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No stocks found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Watchlist & Order */}
        <div className="lg:col-span-4 space-y-6">
          {/* Watchlist */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg text-gray-900">Watchlist</h3>
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {watchlistStocks.length} stocks
              </span>
            </div>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {watchlistStocks.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => handleStockSelect(stock)}
                  className={`w-full text-left p-4 rounded-lg transition-all ${
                    selectedStock.symbol === stock.symbol
                      ? 'bg-gray-900 text-white shadow-lg'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-medium ${selectedStock.symbol === stock.symbol ? 'text-white' : 'text-gray-900'}`}>
                      {stock.symbol}
                    </span>
                    <span className={`${selectedStock.symbol === stock.symbol ? 'text-white' : 'text-gray-900'}`}>
                      ₹{stock.price.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${selectedStock.symbol === stock.symbol ? 'text-gray-300' : 'text-gray-500'}`}>
                      {stock.name.length > 18 ? stock.name.substring(0, 18) + '...' : stock.name}
                    </span>
                    <span className={`text-xs flex items-center gap-1 ${
                      selectedStock.symbol === stock.symbol 
                        ? stock.change >= 0 ? 'text-green-300' : 'text-red-300'
                        : stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stock.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Order Panel */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg text-gray-900 mb-5">Place Order</h3>
            
            {/* Buy/Sell Toggle */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                onClick={() => setOrderType('buy')}
                className={`py-4 rounded-lg font-medium transition-all ${
                  orderType === 'buy'
                    ? 'bg-green-600 text-white shadow-lg shadow-green-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setOrderType('sell')}
                className={`py-4 rounded-lg font-medium transition-all ${
                  orderType === 'sell'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Sell
              </button>
            </div>

            {/* Order Type */}
            <div className="mb-5">
              <label className="block text-sm text-gray-700 mb-2">Order Type</label>
              <div className="relative">
                <select
                  value={orderTypeSelect}
                  onChange={(e) => setOrderTypeSelect(e.target.value as 'market' | 'limit' | 'stop')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white appearance-none"
                >
                  <option value="market">Market Order</option>
                  <option value="limit">Limit Order</option>
                  <option value="stop">Stop Loss</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-5">
              <label className="block text-sm text-gray-700 mb-2">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>

            {/* Price */}
            <div className="mb-5">
              <label className="block text-sm text-gray-700 mb-2">Price per Share</label>
              {orderTypeSelect === 'market' ? (
                <div className="bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
                  <p className="text-2xl text-gray-900">₹{selectedStock.price.toFixed(2)}</p>
                  <p className="text-xs text-gray-500 mt-1">Current market price</p>
                </div>
              ) : (
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(parseFloat(e.target.value) || selectedStock.price)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              )}
            </div>

            {/* Total */}
            <div className="mb-6 p-5 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Amount</span>
                <span className="text-2xl text-gray-900">₹{(price * quantity).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">{quantity} × ₹{price.toFixed(2)}</span>
                {orderType === 'buy' && (
                  <span className={price * quantity > paperTradingBalance ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
                    {price * quantity > paperTradingBalance ? '⚠ Insufficient Balance' : '✓ Sufficient Balance'}
                  </span>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={orderType === 'buy' && price * quantity > paperTradingBalance}
              className={`w-full py-4 rounded-lg font-medium transition-all shadow-lg ${
                orderType === 'buy'
                  ? price * quantity > paperTradingBalance
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
                    : 'bg-green-600 text-white hover:bg-green-700 shadow-green-200'
                  : 'bg-red-600 text-white hover:bg-red-700 shadow-red-200'
              }`}
            >
              {orderType === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
