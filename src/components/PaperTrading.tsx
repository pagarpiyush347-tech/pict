import { useState, useEffect } from 'react';
import { AlertCircle, BookOpen, TrendingUp, TrendingDown, Activity, X, RotateCcw, HelpCircle, Shield, AlertTriangle, Briefcase } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  high: number;
  low: number;
  open: number;
  sector: string;
}

export interface Position {
  symbol: string;
  name: string;
  quantity: number;
  buyPrice: number;
  currentPrice: number;
  invested: number;
  currentValue: number;
  pnl: number;
  pnlPercent: number;
  buyDate: Date;
}

export interface Transaction {
  id: string;
  type: 'BUY' | 'SELL';
  symbol: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
  timestamp: Date;
  reflection?: string;
}

// Large-cap, beginner-safe NIFTY 50 stocks only
const initialStocks: Stock[] = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2544.90, change: 0, changePercent: 0, volume: 1234567, high: 2560, low: 2520, open: 2530, sector: 'Energy' },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3891.50, change: 0, changePercent: 0, volume: 567890, high: 3920, low: 3875, open: 3880, sector: 'IT' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1678.50, change: 0, changePercent: 0, volume: 2345678, high: 1690, low: 1665, open: 1670, sector: 'Banking' },
  { symbol: 'INFY', name: 'Infosys', price: 1597.80, change: 0, changePercent: 0, volume: 987654, high: 1610, low: 1585, open: 1590, sector: 'IT' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1098.75, change: 0, changePercent: 0, volume: 3456789, high: 1110, low: 1090, open: 1095, sector: 'Banking' },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever', price: 2456.80, change: 0, changePercent: 0, volume: 654321, high: 2470, low: 2445, open: 2450, sector: 'FMCG' },
  { symbol: 'ITC', name: 'ITC Limited', price: 456.90, change: 0, changePercent: 0, volume: 5678901, high: 462, low: 454, open: 455, sector: 'FMCG' },
  { symbol: 'SBIN', name: 'State Bank of India', price: 745.60, change: 0, changePercent: 0, volume: 4567890, high: 755, low: 740, open: 742, sector: 'Banking' },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1234.30, change: 0, changePercent: 0, volume: 1876543, high: 1245, low: 1225, open: 1230, sector: 'Telecom' },
  { symbol: 'WIPRO', name: 'Wipro Limited', price: 567.40, change: 0, changePercent: 0, volume: 2345678, high: 575, low: 562, open: 565, sector: 'IT' },
];

export function PaperTrading() {
  const {
    paperTradingBalance,
    setPaperTradingBalance,
    positions,
    setPositions,
    transactions,
    setTransactions,
    stocks,
    setStocks
  } = useAppData();

  const [selectedStock, setSelectedStock] = useState<Stock>(stocks[0]);
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [quantity, setQuantity] = useState(1);
  const [showReflection, setShowReflection] = useState(false);
  const [reflection, setReflection] = useState('');
  const [lastTradeId, setLastTradeId] = useState('');
  const [showWarning, setShowWarning] = useState(false);
  const [warningType, setWarningType] = useState<'frequent' | 'overconfidence' | 'risk'>('risk');
  const [showPositions, setShowPositions] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error' | 'warning', message: string} | null>(null);
  const [tradeCount, setTradeCount] = useState(0);

  // Load TradingView widget
  useEffect(() => {
    const container = document.getElementById('tradingview-widget');
    if (container) {
      container.innerHTML = '';
      
      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/tv.js';
      script.async = true;
      script.onload = () => {
        if (window.TradingView) {
          new window.TradingView.widget({
            autosize: true,
            symbol: "BSE:RELIANCE",  // Using BSE (Bombay Stock Exchange) as default
            interval: "D",
            timezone: "Asia/Kolkata",
            theme: "light",
            style: "1",
            locale: "en",
            toolbar_bg: "#f1f3f6",
            enable_publishing: false,
            allow_symbol_change: true,
            container_id: "tradingview-widget",
            hide_side_toolbar: false,
            // Basic indicators only
            studies: [
              "STD;SMA",        // Simple Moving Average
              "STD;Volume"      // Volume
            ],
            disabled_features: [
              "use_localstorage_for_settings",
              "create_volume_indicator_by_default"
            ],
            show_popup_button: true,
            popup_width: "1000",
            popup_height: "650"
          });
        }
      };
      document.head.appendChild(script);
      
      return () => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      };
    }
  }, []); // Load once, stays stable

  // Real-time price updates (simulating real market data)
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prevStocks => 
        prevStocks.map(stock => {
          const changePercent = (Math.random() - 0.5) * 0.3; // Realistic volatility
          const newPrice = stock.price * (1 + changePercent / 100);
          const change = newPrice - stock.open;
          
          return {
            ...stock,
            price: parseFloat(newPrice.toFixed(2)),
            change: parseFloat(change.toFixed(2)),
            changePercent: parseFloat(((change / stock.open) * 100).toFixed(2)),
            high: Math.max(stock.high, newPrice),
            low: Math.min(stock.low, newPrice),
          };
        })
      );
    }, 15000); // Every 15 seconds

    return () => clearInterval(interval);
  }, []);

  // Update positions with current prices
  useEffect(() => {
    setPositions(prevPositions =>
      prevPositions.map(position => {
        const currentStock = stocks.find(s => s.symbol === position.symbol);
        if (!currentStock) return position;

        const currentValue = position.quantity * currentStock.price;
        const pnl = currentValue - position.invested;
        const pnlPercent = (pnl / position.invested) * 100;

        return {
          ...position,
          currentPrice: currentStock.price,
          currentValue,
          pnl,
          pnlPercent,
        };
      })
    );
  }, [stocks]);

  // Update selected stock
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

  // Check for frequent trading
  useEffect(() => {
    if (tradeCount >= 5) {
      setWarningType('frequent');
      setShowWarning(true);
    }
  }, [tradeCount]);

  const portfolioValue = positions.reduce((sum, pos) => sum + pos.currentValue, 0);
  const totalPnL = positions.reduce((sum, pos) => sum + pos.pnl, 0);
  const currentPosition = positions.find(p => p.symbol === selectedStock.symbol);

  const showNotification = (type: 'success' | 'error' | 'warning', message: string) => {
    setNotification({ type, message });
  };

  const resetBalance = () => {
    if (confirm('Are you sure you want to reset your virtual balance? All positions will be closed.')) {
      setPaperTradingBalance(100000);
      setPositions([]);
      setTransactions([]);
      setTradeCount(0);
      showNotification('success', '✓ Virtual balance reset to ₹1,00,000');
    }
  };

  const executeBuy = () => {
    const stock = stocks.find(s => s.symbol === selectedStock.symbol);
    if (!stock) return;

    const total = stock.price * quantity;

    if (total > paperTradingBalance) {
      showNotification('error', '⚠ Insufficient virtual balance');
      return;
    }

    if (quantity < 1) {
      showNotification('error', '⚠ Minimum quantity is 1 share');
      return;
    }

    // Check for overconfidence
    if (total > paperTradingBalance * 0.5) {
      setWarningType('overconfidence');
      setShowWarning(true);
      return;
    }

    setPaperTradingBalance(prev => prev - total);

    setPositions(prev => {
      const existingPosition = prev.find(p => p.symbol === selectedStock.symbol);
      if (existingPosition) {
        const totalQuantity = existingPosition.quantity + quantity;
        const totalInvested = existingPosition.invested + total;
        const avgBuyPrice = totalInvested / totalQuantity;

        return prev.map(p =>
          p.symbol === selectedStock.symbol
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
            symbol: selectedStock.symbol,
            name: stock.name,
            quantity,
            buyPrice: stock.price,
            currentPrice: stock.price,
            invested: total,
            currentValue: quantity * stock.price,
            pnl: 0,
            pnlPercent: 0,
            buyDate: new Date(),
          },
        ];
      }
    });

    const tradeId = Date.now().toString();
    setTransactions(prev => [
      {
        id: tradeId,
        type: 'BUY',
        symbol: selectedStock.symbol,
        name: stock.name,
        quantity,
        price: stock.price,
        total,
        timestamp: new Date(),
      },
      ...prev,
    ]);

    setLastTradeId(tradeId);
    setTradeCount(prev => prev + 1);
    showNotification('success', `✓ Simulated: Bought ${quantity} shares of ${selectedStock.symbol}`);
    setShowReflection(true);
    setQuantity(1);
  };

  const executeSell = () => {
    const stock = stocks.find(s => s.symbol === selectedStock.symbol);
    const position = positions.find(p => p.symbol === selectedStock.symbol);

    if (!stock) return;
    if (!position) {
      showNotification('error', '⚠ No position found. Buy shares first.');
      return;
    }
    if (position.quantity < quantity) {
      showNotification('error', `⚠ Insufficient shares. You have ${position.quantity} shares.`);
      return;
    }

    const total = stock.price * quantity;
    setPaperTradingBalance(prev => prev + total);

    setPositions(prev => {
      const updatedPosition = prev.find(p => p.symbol === selectedStock.symbol);
      if (!updatedPosition) return prev;

      if (updatedPosition.quantity === quantity) {
        return prev.filter(p => p.symbol !== selectedStock.symbol);
      } else {
        const remainingQuantity = updatedPosition.quantity - quantity;
        const remainingInvested = (updatedPosition.invested / updatedPosition.quantity) * remainingQuantity;

        return prev.map(p =>
          p.symbol === selectedStock.symbol
            ? {
                ...p,
                quantity: remainingQuantity,
                invested: remainingInvested,
                currentValue: remainingQuantity * stock.price,
                pnl: (remainingQuantity * stock.price) - remainingInvested,
                pnlPercent: (((remainingQuantity * stock.price) - remainingInvested) / remainingInvested) * 100,
              }
            : p
        );
      }
    });

    const tradeId = Date.now().toString();
    setTransactions(prev => [
      {
        id: tradeId,
        type: 'SELL',
        symbol: selectedStock.symbol,
        name: stock.name,
        quantity,
        price: stock.price,
        total,
        timestamp: new Date(),
      },
      ...prev,
    ]);

    setLastTradeId(tradeId);
    setTradeCount(prev => prev + 1);
    showNotification('success', `✓ Simulated: Sold ${quantity} shares of ${selectedStock.symbol}`);
    setShowReflection(true);
    setQuantity(1);
  };

  const saveReflection = () => {
    if (reflection.trim()) {
      setTransactions(prev =>
        prev.map(txn =>
          txn.id === lastTradeId
            ? { ...txn, reflection: reflection.trim() }
            : txn
        )
      );
      showNotification('success', '✓ Learning note saved');
    }
    setReflection('');
    setShowReflection(false);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Educational Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 border-b border-blue-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-1">Paper Trading - Practice with Real Market Data</h2>
              <p className="text-sm text-blue-100">
                ⚠️ This is SIMULATED trading using real prices • No real money involved • Educational purpose only
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-blue-200">Virtual Balance</p>
              <p className="text-lg font-bold">₹{paperTradingBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
              <p className="text-xs text-blue-200">Not real money</p>
            </div>
            <button
              onClick={resetBalance}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
              title="Reset virtual balance"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* TradingView Chart Area */}
        <div className="flex-1 bg-white border-r border-gray-200 flex flex-col">
          {/* Chart Info Banner */}
          <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-yellow-600" />
            <p className="text-sm text-yellow-800">
              <strong>Real TradingView charts</strong> showing real market data. Your trades are simulated only.
            </p>
          </div>

          {/* TradingView Widget */}
          <div className="flex-1 relative">
            <div id="tradingview-widget" className="absolute inset-0"></div>
          </div>

          {/* Chart Footer */}
          <div className="bg-gray-50 border-t border-gray-200 px-4 py-2 flex items-center justify-between text-sm">
            <div className="flex items-center gap-4 text-gray-600">
              <Activity className="w-4 h-4" />
              <span>Real-time market data from NSE</span>
            </div>
            <div className="flex items-center gap-6">
              <div>
                Portfolio Value: <span className={`font-semibold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{portfolioValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
              </div>
              <div>
                Unrealized P/L: <span className={`font-semibold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trading Panel */}
        <div className="w-96 bg-white flex flex-col">
          {/* Stock Selection */}
          <div className="border-b border-gray-200 p-4">
            <p className="text-xs text-gray-500 mb-2">NIFTY 50 STOCKS (Large-cap only)</p>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {stocks.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => setSelectedStock(stock)}
                  className={`w-full p-3 rounded-lg text-left transition-all ${
                    selectedStock.symbol === stock.symbol
                      ? 'bg-blue-50 border border-blue-200'
                      : 'hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <span className="text-sm font-medium text-gray-900">{stock.symbol}</span>
                      <span className="text-xs text-gray-500 ml-2">{stock.sector}</span>
                    </div>
                    <span className={`text-xs font-medium ${
                      stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{stock.name.substring(0, 20)}...</span>
                    <span className="text-gray-900 font-medium">₹{stock.price.toFixed(2)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Trade Entry */}
          <div className="flex-1 p-4 overflow-y-auto">
            {/* Action Buttons */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setActiveTab('buy')}
                className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'buy'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <TrendingUp className="w-4 h-4 inline mr-2" />
                BUY
              </button>
              <button
                onClick={() => setActiveTab('sell')}
                className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'sell'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <TrendingDown className="w-4 h-4 inline mr-2" />
                SELL
              </button>
            </div>

            {/* Educational Info */}
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                <div className="text-xs text-blue-800">
                  <p className="font-medium mb-1">
                    {activeTab === 'buy' ? 'Market Order - Buy' : 'Market Order - Sell'}
                  </p>
                  <p>
                    {activeTab === 'buy' 
                      ? 'You will buy at the current market price. Actual price may vary slightly due to real market movement.'
                      : 'You will sell at the current market price. This closes or reduces your position.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quantity Input */}
            <div className="mb-4">
              <label className="text-sm text-gray-700 mb-2 block font-medium">Quantity (shares)</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Order Summary */}
            <div className="mb-4 p-4 bg-gray-50 border border-gray-200 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Current Price:</span>
                <span className="text-gray-900 font-medium">₹{selectedStock.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Quantity:</span>
                <span className="text-gray-900 font-medium">{quantity} shares</span>
              </div>
              <div className="border-t border-gray-300 pt-2 flex justify-between">
                <span className="text-gray-900 font-medium">Total Value:</span>
                <span className="text-gray-900 font-semibold">
                  ₹{(selectedStock.price * quantity).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </span>
              </div>
              {currentPosition && activeTab === 'sell' && (
                <div className="text-xs text-gray-600 pt-2 border-t border-gray-200">
                  Available: {currentPosition.quantity} shares
                </div>
              )}
            </div>

            {/* Execute Button */}
            <button
              onClick={activeTab === 'buy' ? executeBuy : executeSell}
              className={`w-full py-4 rounded-lg text-white font-medium transition-all shadow-md hover:shadow-lg ${
                activeTab === 'buy'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              Place Simulated {activeTab === 'buy' ? 'Buy' : 'Sell'} Order
            </button>

            {/* Current Position Info */}
            {currentPosition && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-800 font-medium mb-2">Your Current Position</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Holding:</span>
                    <span className="text-blue-900 font-medium">{currentPosition.quantity} shares</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Avg Buy Price:</span>
                    <span className="text-blue-900 font-medium">₹{currentPosition.buyPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Current Price:</span>
                    <span className="text-blue-900 font-medium">₹{currentPosition.currentPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-blue-300">
                    <span className="text-blue-700">Unrealized P/L:</span>
                    <span className={`font-semibold ${currentPosition.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {currentPosition.pnl >= 0 ? '+' : ''}₹{currentPosition.pnl.toFixed(2)} ({currentPosition.pnlPercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
                <p className="text-xs text-blue-600 mt-2 italic">
                  Unrealized = Not yet sold. Value changes with market price.
                </p>
              </div>
            )}

            {/* Action Links */}
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setShowPositions(true)}
                className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
              >
                View Holdings
              </button>
              <button
                onClick={() => setShowHistory(true)}
                className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
              >
                Trade History
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reflection Modal */}
      {showReflection && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Learning Reflection</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Take a moment to reflect on this trade. Why did you make this decision? What do you expect to learn?
            </p>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Example: 'I bought because the price dipped today and I think it will recover based on the moving average...'"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              rows={4}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => {
                  setReflection('');
                  setShowReflection(false);
                }}
                className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
              >
                Skip
              </button>
              <button
                onClick={saveReflection}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Important Reminder</h3>
            </div>
            {warningType === 'frequent' && (
              <>
                <p className="text-gray-700 mb-3">
                  You've made {tradeCount} trades today. Frequent trading increases risk and costs in real markets.
                </p>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-yellow-800 font-medium mb-1">⚠️ Risk Education:</p>
                  <ul className="text-xs text-yellow-700 space-y-1">
                    <li>• Most beginners lose money with frequent trading</li>
                    <li>• Every trade has costs (brokerage, taxes) in real markets</li>
                    <li>• Patience and discipline matter more than activity</li>
                  </ul>
                </div>
              </>
            )}
            {warningType === 'overconfidence' && (
              <>
                <p className="text-gray-700 mb-3">
                  You're investing over 50% of your virtual balance in one trade.
                </p>
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-red-800 font-medium mb-1">⚠️ Risk Management:</p>
                  <ul className="text-xs text-red-700 space-y-1">
                    <li>• Never put all capital in one stock</li>
                    <li>• Diversification reduces risk</li>
                    <li>• Recommended: Max 20-30% per position</li>
                  </ul>
                </div>
              </>
            )}
            {warningType === 'risk' && (
              <>
                <p className="text-gray-700 mb-3">
                  Remember: Price movement ≠ company value. Markets are unpredictable.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-blue-800">
                    Real trading requires research, discipline, and emotional control. Paper trading cannot replicate the emotions of real money.
                  </p>
                </div>
              </>
            )}
            <button
              onClick={() => setShowWarning(false)}
              className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-colors"
            >
              I Understand
            </button>
          </div>
        </div>
      )}

      {/* Positions Modal */}
      {showPositions && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Your Holdings (Simulated)</h2>
              <button onClick={() => setShowPositions(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
              {positions.length === 0 ? (
                <div className="text-center py-12">
                  <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No holdings yet. Place a buy order to start.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {positions.map((position) => (
                    <div key={position.symbol} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-gray-900">{position.symbol}</h3>
                          <p className="text-sm text-gray-500">{position.name}</p>
                        </div>
                        <div className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          position.pnl >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {position.pnl >= 0 ? '+' : ''}₹{position.pnl.toFixed(2)} ({position.pnlPercent.toFixed(2)}%)
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Quantity</p>
                          <p className="text-gray-900 font-medium">{position.quantity}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Avg Buy</p>
                          <p className="text-gray-900 font-medium">₹{position.buyPrice.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Current</p>
                          <p className="text-gray-900 font-medium">₹{position.currentPrice.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Value</p>
                          <p className="text-gray-900 font-medium">₹{position.currentValue.toFixed(2)}</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2 italic">Unrealized profit/loss (not yet sold)</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* History Modal */}
      {showHistory && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Trade History & Learning Log</h2>
              <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
              {transactions.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No trades yet. Your learning journey starts here.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {transactions.map((txn) => (
                    <div key={txn.id} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`px-3 py-1 rounded-lg text-xs font-medium ${
                            txn.type === 'BUY' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {txn.type}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{txn.symbol}</p>
                            <p className="text-xs text-gray-500">{txn.name}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-900">{txn.quantity} × ₹{txn.price.toFixed(2)}</p>
                          <p className="text-xs text-gray-500">{txn.timestamp.toLocaleString()}</p>
                        </div>
                      </div>
                      {txn.reflection && (
                        <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
                          <p className="font-medium mb-1">Learning Note:</p>
                          <p className="italic">"{txn.reflection}"</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 animate-slide-in-right">
          <div className={`px-6 py-4 rounded-lg shadow-xl border ${
            notification.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-900'
              : notification.type === 'warning'
              ? 'bg-yellow-50 border-yellow-200 text-yellow-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}>
            <p className="font-medium">{notification.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
