import { useState, useEffect } from 'react';
import { Search, TrendingUp, TrendingDown, ShoppingCart, Briefcase, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

export function RealStockBuying() {
  const {
    stocks,
    paperTradingBalance,
    setPaperTradingBalance,
    positions,
    setPositions,
    setTransactions,
  } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStock, setSelectedStock] = useState(stocks[0]);
  const [buyQuantity, setBuyQuantity] = useState(1);
  const [notification, setNotification] = useState<{type: 'success' | 'error' | 'info', message: string} | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [pendingOrder, setPendingOrder] = useState<any>(null);

  // Update selected stock with live prices
  useEffect(() => {
    const updatedStock = stocks.find(s => s.symbol === selectedStock.symbol);
    if (updatedStock) {
      setSelectedStock(updatedStock);
    }
  }, [stocks, selectedStock.symbol]);

  // Auto-hide notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const filteredStocks = stocks.filter(stock =>
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentPosition = positions.find(p => p.symbol === selectedStock.symbol);
  const totalCost = selectedStock.price * buyQuantity;
  const canAfford = totalCost <= paperTradingBalance;

  const handleBuyClick = () => {
    if (buyQuantity < 1) {
      setNotification({ type: 'error', message: '❌ Quantity must be at least 1 share' });
      return;
    }

    if (!canAfford) {
      setNotification({ type: 'error', message: '❌ Insufficient balance! Please reduce quantity or add funds' });
      return;
    }

    setPendingOrder({
      stock: selectedStock,
      quantity: buyQuantity,
      totalCost: totalCost,
    });
    setShowConfirmation(true);
  };

  const confirmPurchase = () => {
    if (!pendingOrder) return;

    const { stock, quantity, totalCost } = pendingOrder;

    // Deduct balance
    setPaperTradingBalance(prev => prev - totalCost);

    // Update positions
    setPositions(prev => {
      const existingPosition = prev.find(p => p.symbol === stock.symbol);
      if (existingPosition) {
        const totalQuantity = existingPosition.quantity + quantity;
        const totalInvested = existingPosition.invested + totalCost;
        const avgBuyPrice = totalInvested / totalQuantity;

        return prev.map(p =>
          p.symbol === stock.symbol
            ? {
                ...p,
                quantity: totalQuantity,
                buyPrice: avgBuyPrice,
                invested: totalInvested,
                currentValue: totalQuantity * stock.price,
                pnl: (totalQuantity * stock.price) - totalInvested,
                pnlPercent: (((totalQuantity * stock.price) - totalInvested) / totalInvested) * 100,
              }
            : p
        );
      } else {
        return [
          ...prev,
          {
            symbol: stock.symbol,
            name: stock.name,
            quantity,
            buyPrice: stock.price,
            currentPrice: stock.price,
            invested: totalCost,
            currentValue: quantity * stock.price,
            pnl: 0,
            pnlPercent: 0,
          },
        ];
      }
    });

    // Add transaction
    setTransactions(prev => [
      {
        id: Date.now().toString(),
        type: 'BUY',
        symbol: stock.symbol,
        name: stock.name,
        quantity,
        price: stock.price,
        total: totalCost,
        timestamp: new Date(),
      },
      ...prev,
    ]);

    setNotification({ 
      type: 'success', 
      message: `✅ Successfully purchased ${quantity} shares of ${stock.symbol} for ₹${totalCost.toLocaleString('en-IN', { maximumFractionDigits: 2 })}` 
    });
    
    setBuyQuantity(1);
    setShowConfirmation(false);
    setPendingOrder(null);
  };

  const cancelPurchase = () => {
    setShowConfirmation(false);
    setPendingOrder(null);
  };

  return (
    <div className="relative">
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 animate-slide-in-right">
          <div className={`px-6 py-4 rounded-lg shadow-xl border flex items-center gap-3 ${
            notification.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-900'
              : notification.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-900'
              : 'bg-blue-50 border-blue-200 text-blue-900'
          }`}>
            {notification.type === 'success' && <CheckCircle2 className="w-5 h-5 text-green-600" />}
            {notification.type === 'error' && <AlertCircle className="w-5 h-5 text-red-600" />}
            {notification.type === 'info' && <Info className="w-5 h-5 text-blue-600" />}
            <p>{notification.message}</p>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmation && pendingOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-gray-900 mb-2">Confirm Purchase</h2>
              <p className="text-gray-600">Review your order details before confirming</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Stock</span>
                <span className="text-gray-900">
                  {pendingOrder.stock.symbol} - {pendingOrder.stock.name}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Quantity</span>
                <span className="text-gray-900">{pendingOrder.quantity} shares</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Price per share</span>
                <span className="text-gray-900">₹{pendingOrder.stock.price.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                <span className="text-gray-900">Total Amount</span>
                <span className="text-gray-900">
                  ₹{pendingOrder.totalCost.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Remaining Balance</span>
                <span className="text-gray-900">
                  ₹{(paperTradingBalance - pendingOrder.totalCost).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={cancelPurchase}
                className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-md"
              >
                Confirm Purchase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-900 mb-1">Buy Stocks</h2>
              <p className="text-sm text-gray-500">Purchase stocks with your virtual balance</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1">Available Balance</p>
              <p className="text-2xl text-gray-900">₹{paperTradingBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Stock List */}
          <div className="border-r border-gray-200">
            {/* Search */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search stocks by name or symbol..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
                />
              </div>
            </div>

            {/* Stock List */}
            <div className="overflow-y-auto max-h-[500px]">
              {filteredStocks.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => setSelectedStock(stock)}
                  className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                    selectedStock.symbol === stock.symbol ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center shadow-sm">
                      <span className="text-white text-sm">{stock.symbol.substring(0, 2)}</span>
                    </div>
                    <div className="text-left">
                      <p className="text-gray-900">{stock.symbol}</p>
                      <p className="text-sm text-gray-500">{stock.name.length > 25 ? stock.name.substring(0, 25) + '...' : stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900">₹{stock.price.toFixed(2)}</p>
                    <div className="flex items-center gap-1 justify-end">
                      {stock.changePercent >= 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-600" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" />
                      )}
                      <p className={`text-sm ${stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Purchase Panel */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-6">
            {/* Selected Stock Details */}
            <div className="mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">{selectedStock.symbol.substring(0, 2)}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">{selectedStock.symbol}</h3>
                  <p className="text-sm text-gray-600 mb-2">{selectedStock.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">NSE</span>
                    {selectedStock.changePercent >= 0 ? (
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">Gaining</span>
                    ) : (
                      <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">Falling</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Live Price Info */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Current Price</p>
                  <p className="text-2xl text-gray-900">₹{selectedStock.price.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Today's Change</p>
                  <div className="flex items-center gap-1">
                    {selectedStock.changePercent >= 0 ? (
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    )}
                    <div>
                      <p className={`${selectedStock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {selectedStock.changePercent >= 0 ? '+' : ''}₹{selectedStock.change.toFixed(2)}
                      </p>
                      <p className={`text-sm ${selectedStock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ({selectedStock.changePercent.toFixed(2)}%)
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Day High</p>
                  <p className="text-sm text-gray-900">₹{selectedStock.high.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Day Low</p>
                  <p className="text-sm text-gray-900">₹{selectedStock.low.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Current Position (if exists) */}
            {currentPosition && (
              <div className="mb-6 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-blue-900">Your Current Position</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-blue-700 text-xs mb-1">Holding</p>
                    <p className="text-blue-900">{currentPosition.quantity} shares</p>
                  </div>
                  <div>
                    <p className="text-blue-700 text-xs mb-1">Avg Price</p>
                    <p className="text-blue-900">₹{currentPosition.buyPrice.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-blue-700 text-xs mb-1">Invested</p>
                    <p className="text-blue-900">₹{currentPosition.invested.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  </div>
                  <div>
                    <p className="text-blue-700 text-xs mb-1">Current Value</p>
                    <p className="text-blue-900">₹{currentPosition.currentValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-blue-200">
                    <p className="text-blue-700 text-xs mb-1">Profit/Loss</p>
                    <p className={`${currentPosition.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {currentPosition.pnl >= 0 ? '+' : ''}₹{currentPosition.pnl.toFixed(2)} ({currentPosition.pnlPercent.toFixed(2)}%)
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Purchase Form */}
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Quantity (Shares)</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBuyQuantity(Math.max(1, buyQuantity - 1))}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={buyQuantity}
                    onChange={(e) => setBuyQuantity(Math.max(1, Number(e.target.value)))}
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
                  />
                  <button
                    onClick={() => setBuyQuantity(buyQuantity + 1)}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Quick Quantity Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => setBuyQuantity(5)}
                  className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700"
                >
                  5
                </button>
                <button
                  onClick={() => setBuyQuantity(10)}
                  className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700"
                >
                  10
                </button>
                <button
                  onClick={() => setBuyQuantity(25)}
                  className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700"
                >
                  25
                </button>
                <button
                  onClick={() => setBuyQuantity(50)}
                  className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700"
                >
                  50
                </button>
              </div>

              {/* Cost Summary */}
              <div className="p-4 bg-white rounded-xl border border-gray-200 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Price per share</span>
                  <span className="text-gray-900">₹{selectedStock.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Quantity</span>
                  <span className="text-gray-900">{buyQuantity} shares</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="text-gray-900">Total Cost</span>
                  <span className="text-gray-900">
                    ₹{totalCost.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </span>
                </div>
                {!canAfford && (
                  <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                    <AlertCircle className="w-4 h-4" />
                    <span>Insufficient balance</span>
                  </div>
                )}
              </div>

              {/* Buy Button */}
              <button
                onClick={handleBuyClick}
                disabled={!canAfford}
                className={`w-full py-4 rounded-xl text-white font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
                  canAfford
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700'
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Buy {buyQuantity} {buyQuantity === 1 ? 'Share' : 'Shares'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}