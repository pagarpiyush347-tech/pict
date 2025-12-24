import { useState } from 'react';
import { Plus, ArrowUpRight, ArrowDownRight, Search, Filter, Download, Calendar, Tag, Clock, TrendingUp, TrendingDown, DollarSign, ChevronDown, X, Edit2, Trash2, Check, Users, Split, AlertCircle, Scan } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ReceiptScanner } from './ReceiptScanner';

interface SplitPerson {
  name: string;
  amount: number;
}

interface SplitCategory {
  category: string;
  amount: number;
}

interface Transaction {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  time: string;
  paymentMethod: string;
  splitPeople?: SplitPerson[];
  splitCategories?: SplitCategory[];
  isSplit?: boolean;
}

export function Transactions() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [showReceiptScanner, setShowReceiptScanner] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [splittingTransaction, setSplittingTransaction] = useState<Transaction | null>(null);
  const [splitType, setSplitType] = useState<'people' | 'category'>('people');
  const [splitPeople, setSplitPeople] = useState<SplitPerson[]>([{ name: '', amount: 0 }]);
  const [splitCategories, setSplitCategories] = useState<SplitCategory[]>([{ category: '', amount: 0 }]);
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>('income');

  // Handle edit transaction
  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setTransactionType(transaction.type);
    setShowEditModal(true);
  };

  // Handle delete transaction
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      console.log('Deleting transaction:', id);
      // In real app, would update state/database
    }
  };

  // Mock transaction data
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, type: 'income', amount: 75000, category: 'Salary', description: 'Monthly Salary - December', date: '2024-12-01', time: '09:00 AM', paymentMethod: 'Bank Transfer' },
    { id: 2, type: 'expense', amount: 25000, category: 'Rent', description: 'Monthly House Rent', date: '2024-12-01', time: '10:30 AM', paymentMethod: 'UPI' },
    { id: 3, type: 'income', amount: 15000, category: 'Freelance', description: 'Website Design Project', date: '2024-12-02', time: '03:00 PM', paymentMethod: 'PayPal' },
    { id: 4, type: 'expense', amount: 3500, category: 'Groceries', description: 'Monthly Grocery Shopping', date: '2024-12-03', time: '06:00 PM', paymentMethod: 'Credit Card' },
    { id: 5, type: 'expense', amount: 2800, category: 'Utilities', description: 'Electricity & Water Bill', date: '2024-12-04', time: '11:00 AM', paymentMethod: 'Net Banking' },
    { id: 6, type: 'income', amount: 5000, category: 'Investment', description: 'Stock Dividend - HDFC Bank', date: '2024-12-05', time: '10:00 AM', paymentMethod: 'Demat Account' },
    { id: 7, type: 'expense', amount: 1200, category: 'Transportation', description: 'Fuel - Petrol', date: '2024-12-06', time: '08:00 AM', paymentMethod: 'Debit Card' },
    { id: 8, type: 'expense', amount: 4500, category: 'Shopping', description: 'Winter Clothing', date: '2024-12-07', time: '05:00 PM', paymentMethod: 'Credit Card' },
    { id: 9, type: 'income', amount: 8000, category: 'Bonus', description: 'Performance Bonus', date: '2024-12-08', time: '02:00 PM', paymentMethod: 'Bank Transfer' },
    { id: 10, type: 'expense', amount: 2500, category: 'Food & Dining', description: 'Restaurant & Cafe', date: '2024-12-09', time: '08:00 PM', paymentMethod: 'UPI' },
    { id: 11, type: 'expense', amount: 850, category: 'Entertainment', description: 'Movie & Dinner', date: '2024-12-10', time: '07:30 PM', paymentMethod: 'Credit Card' },
    { id: 12, type: 'income', amount: 3500, category: 'Side Business', description: 'Consulting Fee', date: '2024-12-11', time: '11:00 AM', paymentMethod: 'Bank Transfer' },
    { id: 13, type: 'expense', amount: 1800, category: 'Healthcare', description: 'Medical Checkup', date: '2024-12-12', time: '10:00 AM', paymentMethod: 'Debit Card' },
    { id: 14, type: 'expense', amount: 599, category: 'Subscriptions', description: 'Netflix Premium', date: '2024-12-13', time: '09:00 AM', paymentMethod: 'Credit Card' },
    { id: 15, type: 'expense', amount: 3200, category: 'Education', description: 'Online Course - Udemy', date: '2024-12-14', time: '04:00 PM', paymentMethod: 'PayPal' },
  ]);

  // Calculate totals
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netBalance = totalIncome - totalExpense;
  const transactionCount = transactions.length;

  // Weekly data for chart
  const weeklyData = [
    { day: 'Mon', income: 15000, expense: 8500 },
    { day: 'Tue', income: 5000, expense: 12000 },
    { day: 'Wed', income: 8000, expense: 6500 },
    { day: 'Thu', income: 0, expense: 4200 },
    { day: 'Fri', income: 3500, expense: 9800 },
    { day: 'Sat', income: 75000, expense: 3500 },
    { day: 'Sun', income: 0, expense: 2500 },
  ];

  // Filter transactions
  const filteredTransactions = transactions
    .filter(t => filterType === 'all' || t.type === filterType)
    .filter(t => selectedCategory === 'all' || t.category === selectedCategory)
    .filter(t => 
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime());

  // Get unique categories
  const categories = ['all', ...Array.from(new Set(transactions.map(t => t.category)))];

  // Category icons
  const categoryIcons: Record<string, string> = {
    'Salary': '💼',
    'Freelance': '💻',
    'Investment': '📈',
    'Bonus': '🎁',
    'Side Business': '🚀',
    'Rent': '🏠',
    'Groceries': '🛒',
    'Transportation': '🚗',
    'Entertainment': '🎬',
    'Utilities': '💡',
    'Healthcare': '⚕️',
    'Subscriptions': '📱',
    'Shopping': '🛍️',
    'Food & Dining': '🍽️',
    'Education': '📚',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Transactions</h1>
          <p className="text-gray-500">Track and manage all your financial transactions</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowReceiptScanner(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
          >
            <Scan className="w-5 h-5" />
            Scan Receipt
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Transaction
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Total Income */}
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
              <ArrowDownRight className="w-5 h-5 text-emerald-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xs text-emerald-700 mb-1">Total Income</p>
          <p className="text-xl text-emerald-900">₹{totalIncome.toLocaleString()}</p>
        </div>

        {/* Total Expenses */}
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
              <ArrowUpRight className="w-5 h-5 text-red-600" />
            </div>
            <TrendingDown className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-xs text-red-700 mb-1">Total Expenses</p>
          <p className="text-xl text-red-900">₹{totalExpense.toLocaleString()}</p>
        </div>

        {/* Net Balance */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xs text-blue-700 mb-1">Net Balance</p>
          <p className="text-xl text-blue-900">₹{netBalance.toLocaleString()}</p>
        </div>

        {/* Transaction Count with Scanner */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6 relative group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <button
              onClick={() => setShowReceiptScanner(true)}
              className="p-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all hover:scale-110 shadow-md"
              title="Scan Receipt"
            >
              <Scan className="w-4 h-4 text-white" />
            </button>
          </div>
          <p className="text-xs text-purple-700 mb-1">Transactions</p>
          <p className="text-xl text-purple-900">{transactionCount}</p>
          <div className="mt-2 text-xs text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
            Click scan icon to add receipt
          </div>
        </div>
      </div>

      {/* Weekly Trend Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900">Weekly Overview</h3>
            <p className="text-xs text-gray-500 mt-1">Income vs Expenses - This Week</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="text-xs text-gray-600">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-xs text-gray-600">Expense</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} />
            <Bar dataKey="expense" fill="#ef4444" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
            </div>
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 text-xs rounded-md transition-all ${
                filterType === 'all'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterType('income')}
              className={`px-4 py-2 text-xs rounded-md transition-all ${
                filterType === 'income'
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              Income
            </button>
            <button
              onClick={() => setFilterType('expense')}
              className={`px-4 py-2 text-xs rounded-md transition-all ${
                filterType === 'expense'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              Expenses
            </button>
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
          >
            <option value="all">All Categories</option>
            {categories.filter(c => c !== 'all').map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          {/* Export Button */}
          <button 
            onClick={() => {
              // Create CSV content
              const headers = ['Date', 'Time', 'Type', 'Category', 'Description', 'Amount', 'Payment Method'];
              const csvRows = [headers.join(',')];
              
              filteredTransactions.forEach(t => {
                const row = [
                  t.date,
                  t.time,
                  t.type.toUpperCase(),
                  t.category,
                  `"${t.description}"`,
                  t.amount,
                  t.paymentMethod
                ];
                csvRows.push(row.join(','));
              });
              
              const csvContent = csvRows.join('\n');
              
              // Create download link
              const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
              const link = document.createElement('a');
              const url = URL.createObjectURL(blob);
              
              link.setAttribute('href', url);
              link.setAttribute('download', `transactions_${new Date().toISOString().split('T')[0]}.csv`);
              link.style.visibility = 'hidden';
              
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900">Transaction History</h3>
            <p className="text-xs text-gray-500 mt-1">{filteredTransactions.length} transactions found</p>
          </div>
        </div>

        <div className="space-y-3">
          {filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-100"
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                  transaction.type === 'income'
                    ? 'bg-gradient-to-br from-emerald-100 to-emerald-50 border border-emerald-200'
                    : 'bg-gradient-to-br from-red-100 to-red-50 border border-red-200'
                }`}>
                  {categoryIcons[transaction.category] || '💰'}
                </div>

                {/* Details */}
                <div>
                  <p className="text-sm text-gray-900">{transaction.description}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {transaction.category}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(transaction.date).toLocaleDateString('en-IN', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {transaction.time}
                    </span>
                  </div>
                  <div className="mt-1">
                    <span className="text-xs text-gray-400">{transaction.paymentMethod}</span>
                  </div>
                </div>
              </div>

              {/* Amount & Actions */}
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className={`text-lg ${
                    transaction.type === 'income' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                  </p>
                  <span className={`text-xs px-2.5 py-1 rounded-full ${
                    transaction.type === 'income'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {transaction.type}
                  </span>
                </div>
                
                {/* Edit & Delete Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSplittingTransaction(transaction);
                      setSplitPeople([{ name: '', amount: 0 }]);
                      setSplitCategories([{ category: '', amount: 0 }]);
                      setShowSplitModal(true);
                    }}
                    className="p-2 hover:bg-purple-50 rounded-lg transition-colors group"
                    title="Split transaction"
                  >
                    <Users className="w-4 h-4 text-gray-400 group-hover:text-purple-600" />
                  </button>
                  <button
                    onClick={() => handleEdit(transaction)}
                    className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                    title="Edit transaction"
                  >
                    <Edit2 className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(transaction.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                    title="Delete transaction"
                  >
                    <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No transactions found</p>
            <p className="text-xs text-gray-400 mt-2">Try adjusting your filters</p>
          </div>
        )}
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
            <h3 className="text-xl text-gray-900 mb-6">Add New Transaction</h3>
            
            <div className="space-y-4">
              {/* Type Selection */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Transaction Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setTransactionType('income')}
                    className={`p-3 border-2 rounded-lg transition-all ${
                      transactionType === 'income'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-emerald-300'
                    }`}
                  >
                    <ArrowDownRight className="w-5 h-5 mx-auto mb-1" />
                    Income
                  </button>
                  <button 
                    onClick={() => setTransactionType('expense')}
                    className={`p-3 border-2 rounded-lg transition-all ${
                      transactionType === 'expense'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-red-300'
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5 mx-auto mb-1" />
                    Expense
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Amount (₹)</label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Category</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800">
                  {transactionType === 'income' ? (
                    <>
                      <option>Salary</option>
                      <option>Freelance</option>
                      <option>Investment</option>
                      <option>Bonus</option>
                      <option>Side Business</option>
                    </>
                  ) : (
                    <>
                      <option>Rent</option>
                      <option>Groceries</option>
                      <option>Transportation</option>
                      <option>Entertainment</option>
                      <option>Utilities</option>
                      <option>Healthcare</option>
                      <option>Shopping</option>
                      <option>Food & Dining</option>
                      <option>Education</option>
                      <option>Subscriptions</option>
                    </>
                  )}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  placeholder="Enter description..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Payment Method</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800">
                  <option>Bank Transfer</option>
                  <option>UPI</option>
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Cash</option>
                  <option>Net Banking</option>
                  <option>PayPal</option>
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className={`flex-1 px-4 py-3 text-white rounded-lg hover:shadow-lg transition-all ${
                    transactionType === 'income'
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-700'
                      : 'bg-gradient-to-r from-gray-800 to-gray-900'
                  }`}
                >
                  Add Transaction
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Transaction Modal */}
      {showEditModal && editingTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
            <h3 className="text-xl text-gray-900 mb-6">Edit Transaction</h3>
            
            <div className="space-y-4">
              {/* Type Selection */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Transaction Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setTransactionType('income')}
                    className={`p-3 border-2 rounded-lg transition-all ${
                      transactionType === 'income'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-emerald-300'
                    }`}
                  >
                    <ArrowDownRight className="w-5 h-5 mx-auto mb-1" />
                    Income
                  </button>
                  <button 
                    onClick={() => setTransactionType('expense')}
                    className={`p-3 border-2 rounded-lg transition-all ${
                      transactionType === 'expense'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:border-red-300'
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5 mx-auto mb-1" />
                    Expense
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Amount (₹)</label>
                <input
                  type="number"
                  defaultValue={editingTransaction.amount}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Category</label>
                <select defaultValue={editingTransaction.category} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800">
                  {transactionType === 'income' ? (
                    <>
                      <option>Salary</option>
                      <option>Freelance</option>
                      <option>Investment</option>
                      <option>Bonus</option>
                      <option>Side Business</option>
                    </>
                  ) : (
                    <>
                      <option>Rent</option>
                      <option>Groceries</option>
                      <option>Transportation</option>
                      <option>Entertainment</option>
                      <option>Utilities</option>
                      <option>Healthcare</option>
                      <option>Shopping</option>
                      <option>Food & Dining</option>
                      <option>Education</option>
                      <option>Subscriptions</option>
                    </>
                  )}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  defaultValue={editingTransaction.description}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Payment Method</label>
                <select defaultValue={editingTransaction.paymentMethod} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800">
                  <option>Bank Transfer</option>
                  <option>UPI</option>
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Cash</option>
                  <option>Net Banking</option>
                  <option>PayPal</option>
                  <option>Demat Account</option>
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    defaultValue={editingTransaction.date}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Time</label>
                  <input
                    type="time"
                    defaultValue={editingTransaction.time}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Split Transaction Modal */}
      {showSplitModal && splittingTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl animate-in slide-in-from-bottom-4 duration-300 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl text-gray-900">Split Transaction</h3>
                <p className="text-xs text-gray-500 mt-1">₹{splittingTransaction.amount.toLocaleString()} - {splittingTransaction.description}</p>
              </div>
              <button
                onClick={() => setShowSplitModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Split Type Tabs */}
            <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setSplitType('people')}
                className={`flex-1 px-4 py-2.5 rounded-md transition-all flex items-center justify-center gap-2 ${
                  splitType === 'people'
                    ? 'bg-white shadow-sm text-purple-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="w-4 h-4" />
                Split by People
              </button>
              <button
                onClick={() => setSplitType('category')}
                className={`flex-1 px-4 py-2.5 rounded-md transition-all flex items-center justify-center gap-2 ${
                  splitType === 'category'
                    ? 'bg-white shadow-sm text-purple-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Tag className="w-4 h-4" />
                Split by Category
              </button>
            </div>

            {/* Split by People */}
            {splitType === 'people' && (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Divide this expense among multiple people</p>
                
                {splitPeople.map((person, index) => (
                  <div key={index} className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Person name"
                      value={person.name}
                      onChange={(e) => {
                        const updated = [...splitPeople];
                        updated[index].name = e.target.value;
                        setSplitPeople(updated);
                      }}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                    <input
                      type="number"
                      placeholder="Amount"
                      value={person.amount || ''}
                      onChange={(e) => {
                        const updated = [...splitPeople];
                        updated[index].amount = Number(e.target.value);
                        setSplitPeople(updated);
                      }}
                      className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                    {splitPeople.length > 1 && (
                      <button
                        onClick={() => {
                          setSplitPeople(splitPeople.filter((_, i) => i !== index));
                        }}
                        className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  onClick={() => setSplitPeople([...splitPeople, { name: '', amount: 0 }])}
                  className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Person
                </button>

                {/* Split Summary */}
                <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-purple-700">Total Amount:</span>
                    <span className="text-purple-900">₹{splittingTransaction.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-purple-700">Split Total:</span>
                    <span className="text-purple-900">
                      ₹{splitPeople.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-purple-700">Remaining:</span>
                    <span className={`${
                      splittingTransaction.amount - splitPeople.reduce((sum, p) => sum + p.amount, 0) === 0
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}>
                      ₹{(splittingTransaction.amount - splitPeople.reduce((sum, p) => sum + p.amount, 0)).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => {
                      const perPerson = Math.floor(splittingTransaction.amount / splitPeople.length);
                      const updated = splitPeople.map(() => ({ name: '', amount: perPerson }));
                      setSplitPeople(updated);
                    }}
                    className="flex-1 px-4 py-2.5 text-sm border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors"
                  >
                    Split Equally
                  </button>
                </div>
              </div>
            )}

            {/* Split by Category */}
            {splitType === 'category' && (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Divide this transaction across multiple categories</p>
                
                {splitCategories.map((cat, index) => (
                  <div key={index} className="flex gap-3">
                    <select
                      value={cat.category}
                      onChange={(e) => {
                        const updated = [...splitCategories];
                        updated[index].category = e.target.value;
                        setSplitCategories(updated);
                      }}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    >
                      <option value="">Select category</option>
                      <option>Groceries</option>
                      <option>Shopping</option>
                      <option>Food & Dining</option>
                      <option>Transportation</option>
                      <option>Entertainment</option>
                      <option>Utilities</option>
                      <option>Healthcare</option>
                      <option>Education</option>
                      <option>Rent</option>
                      <option>Subscriptions</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Amount"
                      value={cat.amount || ''}
                      onChange={(e) => {
                        const updated = [...splitCategories];
                        updated[index].amount = Number(e.target.value);
                        setSplitCategories(updated);
                      }}
                      className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                    {splitCategories.length > 1 && (
                      <button
                        onClick={() => {
                          setSplitCategories(splitCategories.filter((_, i) => i !== index));
                        }}
                        className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  onClick={() => setSplitCategories([...splitCategories, { category: '', amount: 0 }])}
                  className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Category
                </button>

                {/* Split Summary */}
                <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-purple-700">Total Amount:</span>
                    <span className="text-purple-900">₹{splittingTransaction.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-purple-700">Split Total:</span>
                    <span className="text-purple-900">
                      ₹{splitCategories.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-purple-700">Remaining:</span>
                    <span className={`${
                      splittingTransaction.amount - splitCategories.reduce((sum, c) => sum + c.amount, 0) === 0
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}>
                      ₹{(splittingTransaction.amount - splitCategories.reduce((sum, c) => sum + c.amount, 0)).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-6 mt-6 border-t border-gray-200">
              <button
                onClick={() => setShowSplitModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowSplitModal(false)}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Save Split
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Scanner Modal */}
      {showReceiptScanner && (
        <ReceiptScanner
          onScanComplete={(data) => {
            // Auto-fill the add transaction form with scanned data
            console.log('Scanned receipt data:', data);
            // Add the scanned transaction to the list
            const newTransaction: Transaction = {
              id: transactions.length + 1,
              type: 'expense',
              amount: parseFloat(data.amount),
              category: data.category,
              description: `${data.shopName} - Receipt Scan`,
              date: data.date,
              time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
              paymentMethod: 'Scanned Receipt',
            };
            setTransactions([newTransaction, ...transactions]);
            setShowReceiptScanner(false);
          }}
          onClose={() => setShowReceiptScanner(false)}
        />
      )}
    </div>
  );
}