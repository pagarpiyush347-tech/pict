import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity, Clock, X, Plus, HelpCircle, Sparkles, Target, BookOpen, ChevronRight, CheckCircle, Search } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from 'recharts';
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
}

interface PaperTradingProps {
  balance: number;
  setBalance: (balance: number | ((prev: number) => number)) => void;
}

const initialStocks: Stock[] = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2544.90, change: 0, changePercent: 0, volume: 1234567, high: 2560, low: 2520, open: 2530 },
  { symbol: 'INFY', name: 'Infosys', price: 1597.80, change: 0, changePercent: 0, volume: 987654, high: 1610, low: 1585, open: 1590 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1678.50, change: 0, changePercent: 0, volume: 2345678, high: 1690, low: 1665, open: 1670 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3891.50, change: 0, changePercent: 0, volume: 567890, high: 3920, low: 3875, open: 3880 },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1098.75, change: 0, changePercent: 0, volume: 3456789, high: 1110, low: 1090, open: 1095 },
  { symbol: 'SBIN', name: 'State Bank of India', price: 745.60, change: 0, changePercent: 0, volume: 4567890, high: 755, low: 740, open: 742 },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1234.30, change: 0, changePercent: 0, volume: 1876543, high: 1245, low: 1225, open: 1230 },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever', price: 2456.80, change: 0, changePercent: 0, volume: 654321, high: 2470, low: 2445, open: 2450 },
  { symbol: 'ITC', name: 'ITC Limited', price: 456.90, change: 0, changePercent: 0, volume: 5678901, high: 462, low: 454, open: 455 },
  { symbol: 'WIPRO', name: 'Wipro Limited', price: 567.40, change: 0, changePercent: 0, volume: 2345678, high: 575, low: 562, open: 565 },
];

// Generate realistic chart data based on time period
const generateChartData = (basePrice: number, period: string) => {
  let days = 180;
  let interval = 'day';
  
  switch(period) {
    case '1D': days = 1; interval = 'hour'; break;
    case '5D': days = 5; break;
    case '1M': days = 30; break;
    case '3M': days = 90; break;
    case '6M': days = 180; break;
    case 'YTD': days = 300; break;
    case '1Y': days = 365; break;
    case '5Y': days = 1825; break;
    case 'All': days = 3650; break;
  }
  
  const data = [];
  let price = basePrice * 0.95;
  const dataPoints = interval === 'hour' ? 24 : days;
  
  for (let i = 0; i < dataPoints; i++) {
    const volatility = 0.02;
    const change = (Math.random() - 0.48) * volatility;
    price = price * (1 + change);
    
    const open = price;
    const close = price * (1 + (Math.random() - 0.5) * 0.015);
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    const volume = Math.floor(Math.random() * 5000000) + 1000000;
    
    let dateLabel = '';
    if (interval === 'hour') {
      dateLabel = `${i}:00`;
    } else if (days <= 30) {
      dateLabel = new Date(Date.now() - (dataPoints - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else {
      dateLabel = new Date(Date.now() - (dataPoints - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    }
    
    data.push({
      date: dateLabel,
      price: parseFloat(close.toFixed(2)),
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: volume,
    });
  }
  
  return data;
};

// Tutorial Steps
const tutorialSteps = [
  {
    step: 1,
    title: '🎉 Welcome to Paper Trading!',
    description: 'Practice trading with ₹1,00,000 virtual money. No real money at risk - perfect for learning!',
    highlight: 'portfolio',
  },
  {
    step: 2,
    title: '📊 Select a Stock',
    description: 'Browse the watchlist on the right side. Click any stock to view its chart and start trading.',
    highlight: 'watchlist',
  },
  {
    step: 3,
    title: '📈 Analyze the Chart',
    description: 'Use time period buttons (1D, 5D, 1M, etc.) to view different timeframes. Study price movements before trading.',
    highlight: 'chart',
  },
  {
    step: 4,
    title: '💰 Place Your First Trade',
    description: 'Choose BUY or SELL, enter quantity, select order type (Market/Limit), and click "Place Order".',
    highlight: 'trading',
  },
  {
    step: 5,
    title: '📋 Track Your Portfolio',
    description: 'Monitor your positions, P&L, and transaction history in real-time. All trades are saved!',
    highlight: 'positions',
  },
];

export function PaperTrading() {
  // Get data from context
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
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [limitPrice, setLimitPrice] = useState(0);
  const [timePeriod, setTimePeriod] = useState('6M');
  const [showTutorial, setShowTutorial] = useState(true);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [showPositions, setShowPositions] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const chartData = generateChartData(selectedStock.price, timePeriod);

  // Check if first time user
  useEffect(() => {
    const hasVisited = localStorage.getItem('paperTradingVisited');
    if (hasVisited) {
      setShowTutorial(false);
    }
  }, []);

  // Real-time price updates every 15 seconds (slower, more realistic)
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prevStocks => 
        prevStocks.map(stock => {
          const changePercent = (Math.random() - 0.5) * 0.5; // Reduced volatility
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
    }, 15000); // Changed from 5000 to 15000 (15 seconds)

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

  // Update selected stock with current price
  useEffect(() => {
    const updatedStock = stocks.find(s => s.symbol === selectedStock.symbol);
    if (updatedStock) {
      setSelectedStock(updatedStock);
      setLimitPrice(updatedStock.price);
    }
  }, [stocks, selectedStock.symbol]);

  // Auto-hide notification after 3 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
  };

  const executeBuy = () => {
    const stock = stocks.find(s => s.symbol === selectedStock.symbol);
    if (!stock) return;

    const executePrice = orderType === 'market' ? stock.price : limitPrice;
    const total = executePrice * quantity;

    if (total > paperTradingBalance) {
      showNotification('error', '❌ Insufficient balance! Reduce quantity or add more funds.');
      return;
    }

    if (quantity < 1) {
      showNotification('error', '❌ Quantity must be at least 1 share.');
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
            buyPrice: executePrice,
            currentPrice: stock.price,
            invested: total,
            currentValue: quantity * stock.price,
            pnl: (quantity * stock.price) - total,
            pnlPercent: (((quantity * stock.price) - total) / total) * 100,
          },
        ];
      }
    });

    setTransactions(prev => [
      {
        id: Date.now().toString(),
        type: 'BUY',
        symbol: selectedStock.symbol,
        name: stock.name,
        quantity,
        price: executePrice,
        total,
        timestamp: new Date(),
      },
      ...prev,
    ]);

    showNotification('success', `✅ Successfully bought ${quantity} shares of ${selectedStock.symbol} at ₹${executePrice.toFixed(2)}`);
    setQuantity(1);
  };

  const executeSell = () => {
    const stock = stocks.find(s => s.symbol === selectedStock.symbol);
    const position = positions.find(p => p.symbol === selectedStock.symbol);

    if (!stock) return;
    if (!position) {
      showNotification('error', '❌ No position found! Buy shares first before selling.');
      return;
    }
    if (position.quantity < quantity) {
      showNotification('error', `❌ Insufficient shares! You only have ${position.quantity} shares.`);
      return;
    }

    const executePrice = orderType === 'market' ? stock.price : limitPrice;
    const total = executePrice * quantity;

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

    setTransactions(prev => [
      {
        id: Date.now().toString(),
        type: 'SELL',
        symbol: selectedStock.symbol,
        name: stock.name,
        quantity,
        price: executePrice,
        total,
        timestamp: new Date(),
      },
      ...prev,
    ]);

    showNotification('success', `✅ Successfully sold ${quantity} shares of ${selectedStock.symbol} at ₹${executePrice.toFixed(2)}`);
    setQuantity(1);
  };

  const closeTutorial = () => {
    setShowTutorial(false);
    localStorage.setItem('paperTradingVisited', 'true');
  };

  const nextTutorialStep = () => {
    if (tutorialStep < tutorialSteps.length - 1) {
      setTutorialStep(tutorialStep + 1);
    } else {
      closeTutorial();
    }
  };

  const prevTutorialStep = () => {
    if (tutorialStep > 0) {
      setTutorialStep(tutorialStep - 1);
    }
  };

  const portfolioValue = positions.reduce((sum, pos) => sum + pos.currentValue, 0) + paperTradingBalance;
  const totalPnL = portfolioValue - 100000;
  const totalPnLPercent = (totalPnL / 100000) * 100;
  const currentPosition = positions.find(p => p.symbol === selectedStock.symbol);

  const timeRanges = [
    { label: '1D', tooltip: '1 Day' },
    { label: '5D', tooltip: '5 Days' },
    { label: '1M', tooltip: '1 Month' },
    { label: '3M', tooltip: '3 Months' },
    { label: '6M', tooltip: '6 Months' },
    { label: 'YTD', tooltip: 'Year to Date' },
    { label: '1Y', tooltip: '1 Year' },
    { label: '5Y', tooltip: '5 Years' },
    { label: 'All', tooltip: 'All Time' },
  ];

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col relative">
      {/* Tutorial Overlay */}
      {showTutorial && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-8 relative shadow-2xl">
            {/* Close Button */}
            <button
              onClick={closeTutorial}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            {/* Tutorial Content */}
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-gray-900 mb-2">{tutorialSteps[tutorialStep].title}</h2>
              <p className="text-gray-600">{tutorialSteps[tutorialStep].description}</p>
            </div>

            {/* Progress Indicators */}
            <div className="flex gap-2 mb-6">
              {tutorialSteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    index <= tutorialStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              {tutorialStep > 0 && (
                <button
                  onClick={prevTutorialStep}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Previous
                </button>
              )}
              <button
                onClick={nextTutorialStep}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                {tutorialStep === tutorialSteps.length - 1 ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Start Trading
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>

            {/* Skip Tutorial */}
            <button
              onClick={closeTutorial}
              className="w-full mt-3 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Skip Tutorial
            </button>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 right-6 z-40 animate-slide-in-right">
          <div className={`px-6 py-4 rounded-lg shadow-lg border ${
            notification.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}>
            <p>{notification.message}</p>
          </div>
        </div>
      )}

      {/* Top Ticker Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Stock Info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center shadow">
                <span className="text-white font-semibold">{selectedStock.symbol.substring(0, 2)}</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-gray-900">{selectedStock.symbol}</h2>
                  <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">NSE</span>
                </div>
                <p className="text-xs text-gray-500">{selectedStock.name}</p>
              </div>
            </div>

            {/* Price Info */}
            <div className="flex items-center gap-6 border-l border-gray-200 pl-6">
              <div>
                <p className="text-xs text-gray-500 mb-1">Last Price</p>
                <p className="text-gray-900">₹{selectedStock.price.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Change</p>
                <div className="flex items-center gap-1">
                  {selectedStock.changePercent >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600" />
                  )}
                  <p className={selectedStock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {selectedStock.changePercent >= 0 ? '+' : ''}₹{selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Volume</p>
                <p className="text-gray-900">{(selectedStock.volume / 1000000).toFixed(2)}M</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">High / Low</p>
                <p className="text-gray-900 text-sm">₹{selectedStock.high.toFixed(2)} / ₹{selectedStock.low.toFixed(2)}</p>
              </div>
            </div>

            {/* Buy/Sell Prices */}
            <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
              <div className="px-3 py-2 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200 shadow-sm">
                <p className="text-xs text-green-700 mb-1">BID</p>
                <p className="text-green-900">₹{(selectedStock.price - 0.5).toFixed(2)}</p>
              </div>
              <div className="px-3 py-2 bg-gradient-to-br from-red-50 to-rose-50 rounded-lg border border-red-200 shadow-sm">
                <p className="text-xs text-red-700 mb-1">ASK</p>
                <p className="text-red-900">₹{(selectedStock.price + 0.5).toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Portfolio Summary & Help */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-gray-500">Portfolio Value</p>
              <p className={`${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{portfolioValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Available Balance</p>
              <p className="text-gray-900">₹{paperTradingBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
            </div>
            <button
              onClick={() => setShowTutorial(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Show Tutorial"
            >
              <HelpCircle className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chart Area (Left - Full Width) */}
        <div className="flex-1 bg-white border-r border-gray-200 flex flex-col">
          {/* Chart Controls */}
          <div className="border-b border-gray-200 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {timeRanges.map((range) => (
                <button
                  key={range.label}
                  onClick={() => setTimePeriod(range.label)}
                  title={range.tooltip}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    timePeriod === range.label
                      ? 'bg-gray-900 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowPositions(true)}
                className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm flex items-center gap-2"
              >
                <Target className="w-4 h-4" />
                Positions ({positions.length})
              </button>
              <button
                onClick={() => setShowTransactions(true)}
                className="px-4 py-1.5 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors text-sm flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                History ({transactions.length})
              </button>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="flex-1 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#9ca3af" 
                  style={{ fontSize: '11px' }}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#9ca3af" 
                  style={{ fontSize: '11px' }}
                  tickLine={false}
                  domain={['dataMin - 50', 'dataMax + 50']}
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                  labelStyle={{ color: '#9ca3af', marginBottom: '4px' }}
                  formatter={(value: any, name: string) => {
                    if (name === 'price') return [`₹${value}`, 'Price'];
                    if (name === 'volume') return [`${(value / 1000000).toFixed(2)}M`, 'Volume'];
                    return [value, name];
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fill="url(#colorPrice)"
                  dot={false}
                />
                <Bar 
                  dataKey="volume" 
                  fill="#cbd5e1" 
                  opacity={0.3}
                  yAxisId="volume"
                />
                <YAxis yAxisId="volume" hide />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Sidebar - Watchlist & Trading */}
        <div className="w-96 bg-white flex flex-col">
          {/* Search Bar - Fixed at top */}
          <div className="border-b border-gray-200 px-4 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search stocks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
              />
            </div>
          </div>

          {/* Stocks Watchlist */}
          <div className="border-b border-gray-200 px-4 py-3 max-h-64 overflow-y-auto">
            <p className="text-xs text-gray-500 mb-3">WATCHLIST</p>
            <div className="space-y-1">
              {stocks.filter(stock => 
                stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
                stock.name.toLowerCase().includes(searchQuery.toLowerCase())
              ).map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => setSelectedStock(stock)}
                  className={`w-full flex items-center justify-between py-2 px-3 rounded-lg transition-all ${
                    selectedStock.symbol === stock.symbol
                      ? 'bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 shadow-sm'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="text-left">
                    <p className="text-sm text-gray-900">{stock.symbol}</p>
                    <p className="text-xs text-gray-500">{stock.name.substring(0, 15)}...</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-900">₹{stock.price.toFixed(2)}</p>
                    <div className="flex items-center gap-1 justify-end">
                      {stock.changePercent >= 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-600" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" />
                      )}
                      <p className={`text-xs ${stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Trading Panel */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            <h3 className="text-sm text-gray-700 mb-4">Place Order</h3>
            
            {/* Buy/Sell Tabs */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => setActiveTab('buy')}
                className={`py-3 rounded-xl transition-all ${
                  activeTab === 'buy'
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-green-500'
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setActiveTab('sell')}
                className={`py-3 rounded-xl transition-all ${
                  activeTab === 'sell'
                    ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-red-500'
                }`}
              >
                Sell
              </button>
            </div>

            {/* Order Type */}
            <div className="mb-4">
              <label className="text-sm text-gray-700 mb-2 block">Order Type</label>
              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value as 'market' | 'limit')}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
              >
                <option value="market">Market Order (Execute Immediately)</option>
                <option value="limit">Limit Order (Set Your Price)</option>
              </select>
            </div>

            {/* Quantity */}
            <div className="mb-4">
              <label className="text-sm text-gray-700 mb-2 block">Quantity (Shares)</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
                placeholder="1"
              />
            </div>

            {/* Limit Price (if limit order) */}
            {orderType === 'limit' && (
              <div className="mb-4">
                <label className="text-sm text-gray-700 mb-2 block">Limit Price (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
                  placeholder="Enter price"
                />
              </div>
            )}

            {/* Price Summary */}
            <div className="mb-4 p-4 bg-white rounded-xl border border-gray-200 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Price per share:</span>
                <span className="text-gray-900 font-medium">₹{(orderType === 'market' ? selectedStock.price : limitPrice).toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between">
                <span className="text-gray-900">Total Amount:</span>
                <span className="text-gray-900">
                  ₹{((orderType === 'market' ? selectedStock.price : limitPrice) * quantity).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </span>
              </div>
              {currentPosition && activeTab === 'sell' && (
                <div className="border-t border-gray-200 pt-3 flex justify-between text-sm">
                  <span className="text-gray-600">Available to sell:</span>
                  <span className="text-gray-700 font-medium">{currentPosition.quantity} shares</span>
                </div>
              )}
            </div>

            {/* Execute Button */}
            <button
              onClick={activeTab === 'buy' ? executeBuy : executeSell}
              className={`w-full py-4 rounded-xl text-white font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
                activeTab === 'buy'
                  ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
                  : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700'
              }`}
            >
              <span>🚀</span>
              <span>Place {activeTab === 'buy' ? 'Buy' : 'Sell'} Order</span>
            </button>

            {/* Position Info */}
            {currentPosition && (
              <div className="mt-4 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                <p className="text-xs text-blue-800 mb-3 font-medium">📊 Your Current Position</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Quantity:</span>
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
                  <div className="flex justify-between pt-2 border-t border-blue-200">
                    <span className="text-blue-700">P&L:</span>
                    <span className={`font-semibold ${currentPosition.pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {currentPosition.pnl >= 0 ? '+' : ''}₹{currentPosition.pnl.toFixed(2)} ({currentPosition.pnlPercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Positions Modal */}
      {showPositions && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">Your Positions</h2>
              <button onClick={() => setShowPositions(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
              {positions.length === 0 ? (
                <div className="text-center py-12">
                  <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No positions yet. Start trading to see your portfolio here!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {positions.map((position) => (
                    <div key={position.symbol} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-gray-900">{position.symbol}</h3>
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
                          <p className="text-gray-900">{position.quantity}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Avg Price</p>
                          <p className="text-gray-900">₹{position.buyPrice.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Current Price</p>
                          <p className="text-gray-900">₹{position.currentPrice.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs mb-1">Current Value</p>
                          <p className="text-gray-900">₹{position.currentValue.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Transactions Modal */}
      {showTransactions && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-gray-900">Transaction History</h2>
              <button onClick={() => setShowTransactions(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
              {transactions.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No transactions yet. Start trading to build your history!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {transactions.map((txn) => (
                    <div key={txn.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`px-3 py-1 rounded-lg text-sm font-medium ${
                          txn.type === 'BUY' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {txn.type}
                        </div>
                        <div>
                          <p className="text-gray-900">{txn.symbol}</p>
                          <p className="text-sm text-gray-500">{txn.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-900">{txn.quantity} shares @ ₹{txn.price.toFixed(2)}</p>
                        <p className="text-sm text-gray-500">{txn.timestamp.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-900">₹{txn.total.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}