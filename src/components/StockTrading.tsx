import { useState } from 'react';
import { Search, TrendingUp, TrendingDown, ShoppingCart, DollarSign, Calculator, Info, AlertCircle, CheckCircle, Activity, Building2, TrendingUpIcon, Globe } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TaxBreakdown {
  stt: number;
  exchangeTax: number;
  gst: number;
  sebiCharges: number;
  stampDuty: number;
  brokerage: number;
  total: number;
}

export function StockTrading() {
  const { stocks, paperTradingBalance, buyStock, sellStock } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [selectedStock, setSelectedStock] = useState<typeof stocks[0] | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [limitPrice, setLimitPrice] = useState<number>(0);
  const [showTaxBreakdown, setShowTaxBreakdown] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(false);

  const filteredStocks = stocks.filter(stock =>
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateTaxes = (price: number, qty: number, type: 'buy' | 'sell'): TaxBreakdown => {
    const totalValue = price * qty;
    const brokerageCalc = totalValue * 0.0003;
    const brokerage = Math.min(brokerageCalc, 20);
    const stt = type === 'sell' ? totalValue * 0.001 : 0;
    const exchangeTax = totalValue * 0.0000325;
    const sebiCharges = (totalValue / 10000000) * 10;
    const gst = (brokerage + exchangeTax + sebiCharges) * 0.18;
    const stampDuty = type === 'buy' ? totalValue * 0.00015 : totalValue * 0.00003;
    const total = brokerage + stt + exchangeTax + sebiCharges + gst + stampDuty;
    
    return { brokerage, stt, exchangeTax, sebiCharges, gst, stampDuty, total };
  };

  const getTotalCost = () => {
    if (!selectedStock) return 0;
    const price = orderType === 'limit' ? limitPrice : selectedStock.price;
    const stockCost = price * quantity;
    const taxes = calculateTaxes(price, quantity, activeTab);
    return activeTab === 'buy' ? stockCost + taxes.total : stockCost - taxes.total;
  };

  const getBreakdownDetails = () => {
    if (!selectedStock) return null;
    const price = orderType === 'limit' ? limitPrice : selectedStock.price;
    return calculateTaxes(price, quantity, activeTab);
  };

  const handleTrade = () => {
    if (!selectedStock) return;
    const price = orderType === 'limit' ? limitPrice : selectedStock.price;
    const totalCost = getTotalCost();
    
    if (activeTab === 'buy') {
      if (totalCost > paperTradingBalance) {
        alert('Insufficient balance!');
        return;
      }
      buyStock(selectedStock.symbol, quantity, price);
    } else {
      sellStock(selectedStock.symbol, quantity, price);
    }
    
    setConfirmationModal(false);
    setSelectedStock(null);
    setQuantity(1);
    setLimitPrice(0);
  };

  const canSell = (stock: typeof stocks[0]) => stock.quantity && stock.quantity > 0;

  const generateStockHistory = (currentPrice: number, changePercent: number) => {
    const data = [];
    const days = 30;
    let price = currentPrice * (1 - changePercent / 100);
    
    for (let i = 0; i < days; i++) {
      const variance = (Math.random() - 0.5) * (currentPrice * 0.02);
      price = price + variance + (changePercent / 100 * currentPrice / days);
      const volume = Math.floor(Math.random() * 500000 + 100000);
      
      data.push({
        date: `Day ${i + 1}`,
        price: parseFloat(price.toFixed(2)),
        volume: volume
      });
    }
    return data;
  };

  const getStockFundamentals = (stock: typeof stocks[0]) => {
    const basePrice = stock.price;
    return {
      marketCap: (basePrice * Math.random() * 100000000).toFixed(2),
      peRatio: (15 + Math.random() * 20).toFixed(2),
      pbRatio: (1 + Math.random() * 5).toFixed(2),
      dividendYield: (Math.random() * 3).toFixed(2),
      roce: (10 + Math.random() * 15).toFixed(2),
      roe: (12 + Math.random() * 18).toFixed(2),
      debtToEquity: (Math.random() * 1.5).toFixed(2),
      bookValue: (basePrice * (0.5 + Math.random() * 0.8)).toFixed(2),
      eps: (basePrice / (15 + Math.random() * 20)).toFixed(2),
      faceValue: '10.00',
      industry: ['Technology', 'Finance', 'Healthcare', 'Energy', 'Consumer'][Math.floor(Math.random() * 5)],
      sector: ['IT Services', 'Banking', 'Pharma', 'Oil & Gas', 'FMCG'][Math.floor(Math.random() * 5)]
    };
  };

  const getStockAnalysis = (stock: typeof stocks[0]) => {
    const isPositive = stock.change >= 0;
    return {
      pros: [
        'Strong revenue growth in recent quarters',
        'Market leader in its segment',
        'Consistent dividend payout history',
        'Strong management and governance',
        'Diversified product portfolio'
      ],
      cons: [
        'High debt-to-equity ratio',
        'Intense competition in the market',
        'Dependent on commodity prices',
        'Regulatory challenges in key markets',
        'Currency fluctuation risks'
      ],
      recommendation: isPositive ? 'Buy' : 'Hold',
      targetPrice: (stock.price * (1 + (Math.random() * 0.2 - 0.05))).toFixed(2)
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl text-gray-900 mb-2">Stock Trading</h2>
          <p className="text-gray-600">Buy and sell stocks with real-time tax calculations</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl shadow-lg">
          <p className="text-sm text-blue-100 mb-1">Available Balance</p>
          <p className="text-2xl">₹{paperTradingBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Stock Selection & Analysis */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stock Selection Panel */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            {/* Buy/Sell Tabs */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => {
                  setActiveTab('buy');
                  setSelectedStock(null);
                }}
                className={`px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'buy'
                    ? 'bg-green-600 text-white shadow-lg shadow-green-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="font-medium">Buy Stocks</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('sell');
                  setSelectedStock(null);
                }}
                className={`px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'sell'
                    ? 'bg-red-600 text-white shadow-lg shadow-red-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <TrendingDown className="w-5 h-5" />
                <span className="font-medium">Sell Stocks</span>
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search stocks by name or symbol..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              />
            </div>

            {/* Stock List */}
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredStocks.map((stock) => {
                const isSelected = selectedStock?.symbol === stock.symbol;
                const canSellStock = canSell(stock);
                const isDisabled = activeTab === 'sell' && !canSellStock;
                
                return (
                  <button
                    key={stock.symbol}
                    onClick={() => {
                      if (!isDisabled) {
                        setSelectedStock(stock);
                        setLimitPrice(stock.price);
                      }
                    }}
                    disabled={isDisabled}
                    className={`w-full p-5 rounded-xl border-2 transition-all text-left ${
                      isSelected
                        ? activeTab === 'buy'
                          ? 'border-green-500 bg-green-50 shadow-md'
                          : 'border-red-500 bg-red-50 shadow-md'
                        : isDisabled
                        ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-lg font-medium text-gray-900">{stock.symbol}</span>
                          {activeTab === 'sell' && stock.quantity && stock.quantity > 0 && (
                            <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                              Qty: {stock.quantity}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{stock.name}</p>
                      </div>
                      <div className="text-right ml-4">
                        <p className="text-xl text-gray-900 mb-1">₹{stock.price.toFixed(2)}</p>
                        <p className={`text-sm flex items-center justify-end gap-1 ${
                          stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stock.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stock Analysis - Only shown when stock is selected */}
          {selectedStock && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="mb-6">
                <h3 className="text-xl text-gray-900 mb-2">{selectedStock.symbol} - {selectedStock.name}</h3>
                <div className="flex items-center gap-4">
                  <p className="text-3xl text-gray-900">₹{selectedStock.price.toFixed(2)}</p>
                  <p className={`text-lg flex items-center gap-1 ${
                    selectedStock.change >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {selectedStock.change >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                    {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)}%
                  </p>
                </div>
              </div>

              {/* Simple Stock Chart */}
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={generateStockHistory(selectedStock.price, selectedStock.change)}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={selectedStock.change >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={selectedStock.change >= 0 ? "#10b981" : "#ef4444"} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#6b7280' }} stroke="#9ca3af" tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} stroke="#9ca3af" tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    formatter={(value: number) => [`₹${value.toFixed(2)}`, 'Price']}
                  />
                  <Area type="monotone" dataKey="price" stroke={selectedStock.change >= 0 ? "#10b981" : "#ef4444"} strokeWidth={2} fill="url(#colorPrice)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Right Column - Order Panel (Sticky) */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 h-fit sticky top-24 shadow-sm">
          <h3 className="text-xl text-gray-900 mb-6">Order Details</h3>

          {selectedStock ? (
            <div className="space-y-5">
              {/* Selected Stock Info */}
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <p className="text-xs text-gray-600 mb-2 font-medium">Selected Stock</p>
                <p className="text-xl text-gray-900 mb-1">{selectedStock.symbol}</p>
                <p className="text-sm text-gray-600 mb-3">{selectedStock.name}</p>
                <div className="pt-3 border-t border-gray-300">
                  <p className="text-2xl text-gray-900">₹{selectedStock.price.toFixed(2)}</p>
                </div>
              </div>

              {/* Order Type */}
              <div>
                <label className="text-sm text-gray-700 mb-3 block font-medium">Order Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setOrderType('market')}
                    className={`px-4 py-3 rounded-lg border-2 transition-all font-medium ${
                      orderType === 'market'
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    Market
                  </button>
                  <button
                    onClick={() => setOrderType('limit')}
                    className={`px-4 py-3 rounded-lg border-2 transition-all font-medium ${
                      orderType === 'limit'
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    Limit
                  </button>
                </div>
              </div>

              {/* Limit Price */}
              {orderType === 'limit' && (
                <div>
                  <label className="text-sm text-gray-700 mb-3 block font-medium">Limit Price (₹)</label>
                  <input
                    type="number"
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(parseFloat(e.target.value) || 0)}
                    step="0.01"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="text-sm text-gray-700 mb-3 block font-medium">Quantity</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  min="1"
                  max={activeTab === 'sell' ? selectedStock.quantity || 1 : undefined}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                {activeTab === 'sell' && selectedStock.quantity && (
                  <p className="text-xs text-gray-500 mt-2">
                    Available: {selectedStock.quantity} shares
                  </p>
                )}
              </div>

              {/* Tax Breakdown Toggle */}
              <button
                onClick={() => setShowTaxBreakdown(!showTaxBreakdown)}
                className="w-full flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
              >
                <span className="text-sm font-medium">View Tax Breakdown</span>
                <Calculator className="w-5 h-5" />
              </button>

              {/* Tax Breakdown */}
              {showTaxBreakdown && (
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                  <p className="text-sm font-medium text-gray-900 mb-2">Charges Breakdown</p>
                  {(() => {
                    const breakdown = getBreakdownDetails();
                    if (!breakdown) return null;
                    const price = orderType === 'limit' ? limitPrice : selectedStock.price;
                    
                    return (
                      <>
                        <div className="flex justify-between text-sm pb-2 border-b border-gray-300">
                          <span className="text-gray-700 font-medium">Stock Value</span>
                          <span className="text-gray-900 font-medium">₹{(price * quantity).toFixed(2)}</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Brokerage (0.03%)</span>
                            <span className="text-gray-700">₹{breakdown.brokerage.toFixed(2)}</span>
                          </div>
                          {activeTab === 'sell' && (
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-600">STT (0.1%)</span>
                              <span className="text-gray-700">₹{breakdown.stt.toFixed(2)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Exchange Charges</span>
                            <span className="text-gray-700">₹{breakdown.exchangeTax.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">GST (18%)</span>
                            <span className="text-gray-700">₹{breakdown.gst.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Stamp Duty</span>
                            <span className="text-gray-700">₹{breakdown.stampDuty.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">SEBI Charges</span>
                            <span className="text-gray-700">₹{breakdown.sebiCharges.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="border-t border-gray-300 pt-2 flex justify-between">
                          <span className="text-sm text-gray-900 font-medium">Total Charges</span>
                          <span className="text-sm text-gray-900 font-medium">₹{breakdown.total.toFixed(2)}</span>
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              {/* Total Cost */}
              <div className={`p-5 rounded-xl border-2 ${
                activeTab === 'buy' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <p className="text-sm text-gray-600 mb-2 font-medium">
                  {activeTab === 'buy' ? 'Total Amount' : 'You will receive'}
                </p>
                <p className="text-3xl text-gray-900">
                  ₹{getTotalCost().toFixed(2)}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setConfirmationModal(true)}
                disabled={
                  quantity < 1 ||
                  (orderType === 'limit' && limitPrice <= 0) ||
                  (activeTab === 'buy' && getTotalCost() > paperTradingBalance)
                }
                className={`w-full py-4 rounded-xl font-medium transition-all text-lg ${
                  activeTab === 'buy'
                    ? 'bg-green-600 hover:bg-green-700 text-white disabled:bg-gray-300 shadow-lg shadow-green-200'
                    : 'bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-300 shadow-lg shadow-red-200'
                } disabled:cursor-not-allowed disabled:shadow-none`}
              >
                {activeTab === 'buy' ? 'Buy Stock' : 'Sell Stock'}
              </button>

              {activeTab === 'buy' && getTotalCost() > paperTradingBalance && (
                <div className="flex items-start gap-2 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">
                    Insufficient balance. You need ₹{(getTotalCost() - paperTradingBalance).toFixed(2)} more.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Info className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">
                Select a stock to {activeTab === 'buy' ? 'buy' : 'sell'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmationModal && selectedStock && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl">
            <h3 className="text-2xl text-gray-900 mb-6">Confirm Order</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600">Stock</span>
                <span className="text-gray-900 font-medium">{selectedStock.symbol}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600">Type</span>
                <span className={`font-medium ${activeTab === 'buy' ? 'text-green-600' : 'text-red-600'}`}>
                  {activeTab.toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600">Quantity</span>
                <span className="text-gray-900 font-medium">{quantity}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600">Price per share</span>
                <span className="text-gray-900 font-medium">
                  ₹{(orderType === 'limit' ? limitPrice : selectedStock.price).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-200">
                <span className="text-gray-600">Order Type</span>
                <span className="text-gray-900 font-medium capitalize">{orderType}</span>
              </div>
              <div className="flex justify-between py-4 bg-gray-50 rounded-lg px-4 mt-4">
                <span className="text-gray-900 font-medium text-lg">
                  {activeTab === 'buy' ? 'Total Amount' : 'You will receive'}
                </span>
                <span className="text-gray-900 font-medium text-lg">₹{getTotalCost().toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setConfirmationModal(false)}
                className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleTrade}
                className={`flex-1 px-6 py-4 rounded-xl text-white font-medium transition-colors shadow-lg ${
                  activeTab === 'buy'
                    ? 'bg-green-600 hover:bg-green-700 shadow-green-200'
                    : 'bg-red-600 hover:bg-red-700 shadow-red-200'
                }`}
              >
                Confirm {activeTab === 'buy' ? 'Buy' : 'Sell'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
    </div>
  );
}