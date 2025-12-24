import { ArrowUpRight, ArrowDownRight, Receipt } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

export function RecentTransactions() {
  const { transactions } = useAppData();
  
  // Show only the 5 most recent transactions
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-gray-900 mb-1">Recent Transactions</h3>
          <p className="text-sm text-gray-500">Your latest investment activities</p>
        </div>
        <span className="text-sm text-gray-600">{transactions.length} total</span>
      </div>
      
      {recentTransactions.length === 0 ? (
        <div className="text-center py-12">
          <Receipt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No transactions yet</p>
          <p className="text-sm text-gray-400">Start buying stocks to see transactions here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  transaction.type === 'BUY' ? 'bg-emerald-50' : 'bg-red-50'
                }`}>
                  {transaction.type === 'BUY' ? (
                    <ArrowDownRight className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-900">{transaction.symbol} - {transaction.name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(transaction.timestamp).toLocaleDateString('en-IN', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-medium ${
                  transaction.type === 'BUY' ? 'text-red-600' : 'text-emerald-600'
                }`}>
                  {transaction.type === 'BUY' ? '-' : '+'}₹{transaction.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </p>
                <p className="text-xs text-gray-500">
                  {transaction.quantity} × ₹{transaction.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}