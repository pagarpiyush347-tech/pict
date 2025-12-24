import { useState } from 'react';
import { Stock, Position, Transaction } from '../PaperTrading';
import { TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface TradingPanelProps {
  stock: Stock;
  balance: number;
  positions: Position[];
  transactions: Transaction[];
  onBuy: (symbol: string, quantity: number, price: number, orderType: 'market' | 'limit') => { success: boolean; message: string };
  onSell: (symbol: string, quantity: number, price: number, orderType: 'market' | 'limit') => { success: boolean; message: string };
}

export function TradingPanel({ stock, balance, positions, transactions, onBuy, onSell }: TradingPanelProps) {
  const [activeTab, setActiveTab] = useState<'trade' | 'positions' | 'history'>('trade');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [quantity, setQuantity] = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const currentPosition = positions.find(p => p.symbol === stock.symbol);

  const handleTrade = () => {
    const qty = parseInt(quantity);
    const price = orderType === 'limit' ? parseFloat(limitPrice) : stock.price;

    if (!qty || qty <= 0) {
      setMessage({ type: 'error', text: 'Please enter a valid quantity' });
      return;
    }

    if (orderType === 'limit' && (!price || price <= 0)) {
      setMessage({ type: 'error', text: 'Please enter a valid limit price' });
      return;
    }

    let result;
    if (tradeType === 'buy') {
      result = onBuy(stock.symbol, qty, price, orderType);
    } else {
      result = onSell(stock.symbol, qty, price, orderType);
    }

    setMessage({ 
      type: result.success ? 'success' : 'error', 
      text: result.message 
    });

    if (result.success) {
      setQuantity('');
      setLimitPrice('');
    }

    setTimeout(() => setMessage(null), 5000);
  };

  const estimatedTotal = parseInt(quantity || '0') * (orderType === 'limit' ? parseFloat(limitPrice || '0') : stock.price);

  return (
    <div className="bg-white rounded-xl border border-gray-200 h-full">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('trade')}
          className={`flex-1 px-4 py-3 text-sm ${
            activeTab === 'trade'
              ? 'border-b-2 border-gray-900 text-gray-900'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          TRADE
        </button>
        <button
          onClick={() => setActiveTab('positions')}
          className={`flex-1 px-4 py-3 text-sm ${
            activeTab === 'positions'
              ? 'border-b-2 border-gray-900 text-gray-900'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          POSITIONS ({positions.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 px-4 py-3 text-sm ${
            activeTab === 'history'
              ? 'border-b-2 border-gray-900 text-gray-900'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          HISTORY
        </button>
      </div>

      <div className="p-4" style={{ maxHeight: 'calc(100vh - 450px)', overflowY: 'auto' }}>
        {/* TRADE Tab */}
        {activeTab === 'trade' && (
          <div className="space-y-4">
            {/* Buy/Sell Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setTradeType('buy')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  tradeType === 'buy'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                BUY
              </button>
              <button
                onClick={() => setTradeType('sell')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  tradeType === 'sell'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                SELL
              </button>
            </div>

            {/* Order Type */}
            <div>
              <label className="text-sm text-gray-700 mb-2 block">Order Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setOrderType('market')}
                  className={`px-3 py-2 text-sm rounded-lg border ${
                    orderType === 'market'
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-300 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  Market
                </button>
                <button
                  onClick={() => setOrderType('limit')}
                  className={`px-3 py-2 text-sm rounded-lg border ${
                    orderType === 'limit'
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-300 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  Limit
                </button>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-sm text-gray-700 mb-2 block">Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter quantity"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>

            {/* Limit Price */}
            {orderType === 'limit' && (
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Limit Price</label>
                <input
                  type="number"
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  placeholder="Enter limit price"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
            )}

            {/* Price Info */}
            <div className="p-3 bg-gray-50 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Price:</span>
                <span className="text-gray-900">
                  ₹{orderType === 'market' ? stock.price.toFixed(2) : (limitPrice || '0')}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Estimated Total:</span>
                <span className="text-gray-900">₹{estimatedTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Available:</span>
                <span className="text-gray-900">
                  {tradeType === 'buy' 
                    ? `₹${balance.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
                    : `${currentPosition?.quantity || 0} shares`
                  }
                </span>
              </div>
            </div>

            {/* Message */}
            {message && (
              <div className={`p-3 rounded-lg text-sm ${
                message.type === 'success' 
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {message.text}
              </div>
            )}

            {/* Execute Button */}
            <button
              onClick={handleTrade}
              className={`w-full py-3 rounded-lg text-white transition-colors ${
                tradeType === 'buy'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {tradeType === 'buy' ? 'BUY' : 'SELL'} {stock.symbol}
            </button>
          </div>
        )}

        {/* POSITIONS Tab */}
        {activeTab === 'positions' && (
          <div className="space-y-3">
            {positions.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No active positions</p>
                <p className="text-sm text-gray-400 mt-1">Buy stocks to see them here</p>
              </div>
            ) : (
              positions.map((position) => (
                <div key={position.symbol} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-gray-900">{position.symbol}</p>
                      <p className="text-xs text-gray-500">{position.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-900">{position.quantity} shares</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-xs text-gray-500">Avg. Buy Price</p>
                      <p className="text-gray-900">₹{position.buyPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Current Price</p>
                      <p className="text-gray-900">₹{position.currentPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Invested</p>
                      <p className="text-gray-900">₹{position.invested.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Current Value</p>
                      <p className="text-gray-900">₹{position.currentValue.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">P&L:</span>
                      <div className="flex items-center gap-1">
                        {position.pnl >= 0 ? (
                          <TrendingUp className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-red-600" />
                        )}
                        <span className={`text-sm ${position.pnl >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                          {position.pnl >= 0 ? '+' : ''}₹{position.pnl.toFixed(2)} ({position.pnlPercent.toFixed(2)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* HISTORY Tab */}
        {activeTab === 'history' && (
          <div className="space-y-3">
            {transactions.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No transactions yet</p>
                <p className="text-sm text-gray-400 mt-1">Your trade history will appear here</p>
              </div>
            ) : (
              transactions.map((transaction) => (
                <div key={transaction.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs rounded ${
                        transaction.type === 'BUY'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {transaction.type}
                      </span>
                      <div>
                        <p className="text-sm text-gray-900">{transaction.symbol}</p>
                        <p className="text-xs text-gray-500">{transaction.name}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-xs text-gray-500">Quantity</p>
                      <p className="text-gray-900">{transaction.quantity} shares</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Price</p>
                      <p className="text-gray-900">₹{transaction.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-200 flex justify-between items-center">
                    <p className="text-xs text-gray-500">
                      {transaction.timestamp.toLocaleString('en-IN', { 
                        dateStyle: 'short', 
                        timeStyle: 'short' 
                      })}
                    </p>
                    <p className={`text-sm ${transaction.type === 'BUY' ? 'text-red-600' : 'text-emerald-600'}`}>
                      {transaction.type === 'BUY' ? '-' : '+'}₹{transaction.total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
