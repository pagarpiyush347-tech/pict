import { useState, useEffect } from 'react';
import { Plus, ArrowUpRight, ArrowDownRight, Search, Filter, Download, Calendar, Tag, Clock, TrendingUp, TrendingDown, DollarSign, ChevronDown, Camera, Upload, X, Edit2, Trash2, Check, Users, Split, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { useAppData } from '../contexts/AppDataContext';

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
  const { budgetCategories, userTransactions, addUserTransaction, updateUserTransaction, deleteUserTransaction } = useAppData(); // Get data from context
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [splittingTransaction, setSplittingTransaction] = useState<Transaction | null>(null);
  const [splitType, setSplitType] = useState<'people' | 'category'>('people');
  const [splitPeople, setSplitPeople] = useState<SplitPerson[]>([{ name: '', amount: 0 }]);
  const [splitCategories, setSplitCategories] = useState<SplitCategory[]>([{ category: '', amount: 0 }]);
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>('income');
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  // Form state for Add/Edit Transaction
  const [formAmount, setFormAmount] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formPaymentMethod, setFormPaymentMethod] = useState('UPI');
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formTime, setFormTime] = useState(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));

  // Handle file upload for receipt scanning with AI
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Display the image immediately
    const reader = new FileReader();
    reader.onload = async (event) => {
      const imageData = event.target?.result as string;
      setScannedImage(imageData);

      // Start scanning with AI
      setIsScanning(true);
      setScanError(null);
      setExtractedData(null);

      try {
        // OCR with Tesseract.js
        const Tesseract = (await import('tesseract.js')).default;
        const worker = await Tesseract.createWorker();
        const result = await worker.recognize(imageData);
        const text = result.data.text;
        await worker.terminate();

        // Parse amount (look for currency and numbers)
        const amountMatch = text.match(/(₹|INR|\$|USD|€|GBP)?\s*(\d+[.,]\d{2})/);
        const amount = amountMatch ? parseFloat(amountMatch[2].replace(',', '.')) : 0;

        // Parse vendor (first non-empty line)
        const lines = text.split('\n').filter((line: string) => line.trim());
        const vendor = lines[0] || 'Unknown Vendor';

        // Parse date (common formats)
        const dateMatch = text.match(/(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/);
        const date = dateMatch ? dateMatch[1] : new Date().toISOString().split('T')[0];

        setExtractedData({
          amount: amount > 0 ? amount.toFixed(2) : '0.00',
          amountDisplay: amount > 0 ? `₹${amount.toFixed(2)}` : '₹0.00',
          vendor,
          date,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
          category: 'Other',
          paymentMethod: 'Unknown',
          items: [],
          currency: 'INR',
          rawText: text
        });

        if (amount === 0) {
          setScanError('⚠️ Amount not detected. Please check the receipt quality and try again or enter manually.');
        }
      } catch (error: any) {
        console.error('❌ Receipt scanning error:', error);
        setScanError(`Failed to scan receipt: ${error.message || 'Unknown error'}. Check console for details.`);
        // Fallback to mock data for demo
        setExtractedData({
          amount: '0.00',
          amountDisplay: '₹0.00',
          vendor: 'Unknown Vendor',
          date: new Date().toISOString().split('T')[0],
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
          category: 'Other',
          paymentMethod: 'Unknown',
          items: [],
          currency: 'INR',
          rawText: ''
        });
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle add transaction
  const handleAddTransaction = () => {
    const amount = parseFloat(formAmount);
    if (!formAmount || isNaN(amount) || amount <= 0 || !formCategory || !formDescription) {
      alert('Please fill in all required fields with valid values');
      return;
    }

    const newTransaction = {
      type: transactionType,
      amount,
      category: formCategory,
      description: formDescription,
      date: formDate,
      time: new Date(`1970-01-01T${formTime}`).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      paymentMethod: formPaymentMethod,
    };

    addUserTransaction(newTransaction);
    
    // Reset form
    setFormAmount('');
    setFormCategory('');
    setFormDescription('');
    setFormPaymentMethod('UPI');
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
    setShowAddModal(false);
  };

  // Handle edit transaction
  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setTransactionType(transaction.type);
    setFormAmount(transaction.amount.toString());
    setFormCategory(transaction.category);
    setFormDescription(transaction.description);
    setFormPaymentMethod(transaction.paymentMethod);
    setFormDate(transaction.date);
    // Convert 12-hour time to 24-hour format
    const timeMatch = transaction.time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (timeMatch) {
      let hours = parseInt(timeMatch[1]);
      const minutes = timeMatch[2];
      const period = timeMatch[3].toUpperCase();
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      setFormTime(`${hours.toString().padStart(2, '0')}:${minutes}`);
    }
    setShowEditModal(true);
  };

  // Handle save edited transaction
  const handleSaveEdit = () => {
    if (!editingTransaction) return;
    
    const amount = parseFloat(formAmount);
    if (!formAmount || isNaN(amount) || amount <= 0 || !formCategory || !formDescription) {
      alert('Please fill in all required fields with valid values');
      return;
    }

    const updatedTransaction: Transaction = {
      ...editingTransaction,
      type: transactionType,
      amount,
      category: formCategory,
      description: formDescription,
      date: formDate,
      time: new Date(`1970-01-01T${formTime}`).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      paymentMethod: formPaymentMethod,
    };

    updateUserTransaction(editingTransaction.id, updatedTransaction);
    
    // Reset form
    setEditingTransaction(null);
    setFormAmount('');
    setFormCategory('');
    setFormDescription('');
    setFormPaymentMethod('UPI');
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
    setShowEditModal(false);
  };

  // Handle delete transaction
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      deleteUserTransaction(id);
    }
  };

  // Handle save split transaction
  const handleSaveSplit = () => {
    if (!splittingTransaction) return;

    if (splitType === 'people') {
      // Validate split by people
      const totalSplit = splitPeople.reduce((sum, p) => sum + p.amount, 0);
      const hasEmptyNames = splitPeople.some(p => !p.name.trim());
      
      if (hasEmptyNames) {
        alert('Please enter names for all people');
        return;
      }
      
      if (totalSplit !== splittingTransaction.amount) {
        alert(`Split total (₹${totalSplit}) must equal transaction amount (₹${splittingTransaction.amount})`);
        return;
      }

      // Update transaction with split data
      const updatedTransaction: Transaction = {
        ...splittingTransaction,
        isSplit: true,
        splitPeople: splitPeople.filter(p => p.name.trim() && p.amount > 0),
      };

      updateUserTransaction(splittingTransaction.id, updatedTransaction);
    } else {
      // Validate split by category
      const totalSplit = splitCategories.reduce((sum, c) => sum + c.amount, 0);
      const hasEmptyCategories = splitCategories.some(c => !c.category);
      
      if (hasEmptyCategories) {
        alert('Please select categories for all splits');
        return;
      }
      
      if (totalSplit !== splittingTransaction.amount) {
        alert(`Split total (₹${totalSplit}) must equal transaction amount (₹${splittingTransaction.amount})`);
        return;
      }

      // Update transaction with split data
      const updatedTransaction: Transaction = {
        ...splittingTransaction,
        isSplit: true,
        splitCategories: splitCategories.filter(c => c.category && c.amount > 0),
      };

      updateUserTransaction(splittingTransaction.id, updatedTransaction);
    }

    // Reset and close
    setSplittingTransaction(null);
    setSplitPeople([{ name: '', amount: 0 }]);
    setSplitCategories([{ category: '', amount: 0 }]);
    setShowSplitModal(false);
  };

  // Use only real user transactions (no sample data)
  const transactions = [...userTransactions];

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
          {/* Receipt Scanner Button */}
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                handleFileUpload(e);
                setShowScanModal(true);
              }}
            />
            <div className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2">
              <Camera className="w-5 h-5" />
              Scan Receipt
            </div>
          </label>
          
          {/* Add Transaction Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Transaction
          </button>
        </div>
      </div>

      {/* Stats cards removed per user request */}

      {/* Expense Breakdown Pie Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-gray-900 text-lg font-semibold mb-1">Budget Allocation Overview</h3>
          <p className="text-sm text-gray-500">Budget categories from your planner</p>
        </div>
        
        {(() => {
          // Calculate budget breakdown from budget categories (from Budget Planner)
          const budgetData = budgetCategories
            .filter(cat => cat.allocated > 0)
            .map(cat => ({
              name: cat.name,
              value: cat.allocated,
              spent: cat.spent || 0,
              icon: cat.icon || '📊'
            }));
          
          const totalBudget = budgetData.reduce((sum, cat) => sum + cat.value, 0);
          
          const pieData = budgetData.map(cat => ({
            name: cat.name,
            value: cat.value,
            spent: cat.spent,
            percentage: totalBudget > 0 ? ((cat.value / totalBudget) * 100).toFixed(1) : '0',
            icon: cat.icon
          }));
          
          const COLORS = ['#93c5fd', '#86efac', '#fde047', '#c4b5fd', '#fca5a5', '#fdba74', '#67e8f9', '#d1d5db'];
          
          return pieData.length > 0 ? (
            <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
              {/* Pie Chart - Larger and centered */}
              <div className="flex-shrink-0 mx-auto lg:mx-0 lg:ml-16 lg:mr-auto">
                <ResponsiveContainer width={450} height={450}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage, icon }) => `${icon} ${name}: ${percentage}%`}
                      outerRadius={160}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              {/* Legend with amounts - On the right */}
              <div className="flex-1 min-w-[300px] space-y-3">
                {pieData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-5 h-5 rounded-full shadow-sm"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{entry.icon}</span>
                          <span className="text-sm font-medium text-gray-900">{entry.name}</span>
                        </div>
                        <span className="text-xs text-gray-500">Spent: ₹{entry.spent.toLocaleString('en-IN')} / ₹{entry.value.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <span className="text-base font-bold text-gray-900">₹{entry.value.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p className="mb-2">No budget categories set</p>
              <p className="text-sm">Go to Budget → Budget Planner to create your budget plan</p>
            </div>
          );
        })()}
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
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-900">{transaction.description}</p>
                    {transaction.isSplit && (
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full border border-purple-200 flex items-center gap-1">
                        <Split className="w-3 h-3" />
                        Split
                      </span>
                    )}
                  </div>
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
                  {/* Show split details */}
                  {transaction.isSplit && transaction.splitPeople && (
                    <div className="mt-2 text-xs text-purple-600">
                      Split: {transaction.splitPeople.map(p => `${p.name} (₹${p.amount})`).join(', ')}
                    </div>
                  )}
                  {transaction.isSplit && transaction.splitCategories && (
                    <div className="mt-2 text-xs text-purple-600">
                      Split: {transaction.splitCategories.map(c => `${c.category} (₹${c.amount})`).join(', ')}
                    </div>
                  )}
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
                      // Load existing split data or initialize with 2 empty people
                      if (transaction.splitPeople && transaction.splitPeople.length > 0) {
                        setSplitPeople(transaction.splitPeople);
                      } else {
                        setSplitPeople([{ name: '', amount: 0 }, { name: '', amount: 0 }]);
                      }
                      if (transaction.splitCategories && transaction.splitCategories.length > 0) {
                        setSplitCategories(transaction.splitCategories);
                      } else {
                        setSplitCategories([{ category: '', amount: 0 }]);
                      }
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
                  value={formAmount}
                  onChange={(e) => setFormAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Category</label>
                <select 
                  value={formCategory} 
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                >
                  <option value="">Select category...</option>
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
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Payment Method</label>
                <select 
                  value={formPaymentMethod}
                  onChange={(e) => setFormPaymentMethod(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                >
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
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Time</label>
                  <input
                    type="time"
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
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
                  onClick={handleAddTransaction}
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
                  value={formAmount}
                  onChange={(e) => setFormAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Category</label>
                <select 
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                >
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
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Payment Method</label>
                <select 
                  value={formPaymentMethod}
                  onChange={(e) => setFormPaymentMethod(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                >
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
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Time</label>
                  <input
                    type="time"
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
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
                  onClick={handleSaveEdit}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Scanner Modal */}
      {showScanModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl animate-in slide-in-from-bottom-4 duration-300 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl text-gray-900">Receipt Scanner</h3>
              <button
                onClick={() => {
                  setShowScanModal(false);
                  setScannedImage(null);
                  setExtractedData(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Scanned Image */}
              <div>
                <p className="text-sm text-gray-700 mb-3">Scanned Receipt</p>
                {scannedImage ? (
                  <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                    <img src={scannedImage} alt="Receipt" className="w-full h-auto" />
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 flex items-center justify-center">
                    <Camera className="w-12 h-12 text-gray-400" />
                  </div>
                )}
              </div>

              {/* Extracted Data */}
              <div>
                <p className="text-sm text-gray-700 mb-3">Extracted Information (AI-Powered)</p>
                {isScanning ? (
                  <div className="flex items-center justify-center h-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-8">
                    <div className="text-center">
                      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-sm text-indigo-700 font-medium">🤖 AI is scanning your receipt...</p>
                      <p className="text-xs text-gray-600 mt-2">Using OpenAI Vision API</p>
                    </div>
                  </div>
                ) : !extractedData ? (
                  <div className="flex items-center justify-center h-full bg-gray-50 rounded-lg p-8">
                    <div className="text-center text-gray-500">
                      <Camera className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm">Upload or capture a receipt to begin</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {scanError ? (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5" />
                          <div>
                            <p className="text-xs text-amber-700 font-medium">Note</p>
                            <p className="text-xs text-amber-600 mt-1">{scanError}</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <p className="text-xs text-emerald-700">✨ AI Successfully Extracted Data!</p>
                        </div>
                      </div>
                    )}

                    {/* Amount */}
                    <div>
                      <label className="block text-sm text-gray-700 mb-2 font-medium">Amount (Auto-Detected)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 font-medium">₹</span>
                        <input
                          id="receipt-amount"
                          type="number"
                          step="0.01"
                          defaultValue={extractedData.amount}
                          className="w-full pl-8 pr-4 py-3 border-2 border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 font-medium text-lg"
                          placeholder="0.00"
                        />
                      </div>
                      {parseFloat(extractedData.amount) > 0 && (
                        <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          Extracted: {extractedData.amountDisplay || `₹${extractedData.amount}`}
                        </p>
                      )}
                    </div>

                    {/* Vendor/Description */}
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Description</label>
                      <input
                        id="receipt-vendor"
                        type="text"
                        defaultValue={extractedData.vendor}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Category</label>
                      <select
                        id="receipt-category"
                        defaultValue={extractedData.category}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      >
                        <option>Groceries</option>
                        <option>Shopping</option>
                        <option>Food & Dining</option>
                        <option>Transportation</option>
                        <option>Entertainment</option>
                        <option>Utilities</option>
                        <option>Healthcare</option>
                        <option>Education</option>
                        <option>Other</option>
                      </select>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Payment Method</label>
                      <select
                        id="receipt-payment"
                        defaultValue={extractedData.paymentMethod}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      >
                        <option>Credit Card</option>
                        <option>Debit Card</option>
                        <option>Cash</option>
                        <option>UPI</option>
                        <option>Bank Transfer</option>
                        <option>Unknown</option>
                      </select>
                    </div>

                    {/* Date */}
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Date</label>
                      <input
                        id="receipt-date"
                        type="date"
                        defaultValue={extractedData.date}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    {/* Time */}
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Time</label>
                      <input
                        id="receipt-time"
                        type="text"
                        defaultValue={extractedData.time}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-4">
                      <button
                        onClick={() => {
                          setShowScanModal(false);
                          setScannedImage(null);
                          setExtractedData(null);
                          setScanError(null);
                        }}
                        className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          try {
                            // Get form values using IDs
                            const amountInput = document.getElementById('receipt-amount') as HTMLInputElement;
                            const vendorInput = document.getElementById('receipt-vendor') as HTMLInputElement;
                            const categorySelect = document.getElementById('receipt-category') as HTMLSelectElement;
                            const paymentSelect = document.getElementById('receipt-payment') as HTMLSelectElement;
                            const dateInput = document.getElementById('receipt-date') as HTMLInputElement;
                            const timeInput = document.getElementById('receipt-time') as HTMLInputElement;

                            // Get values - use extractedData as fallback
                            let amount = 0;
                            if (amountInput && amountInput.value) {
                              amount = parseFloat(amountInput.value);
                            } else if (extractedData && extractedData.amount) {
                              amount = parseFloat(String(extractedData.amount));
                            }

                            const vendor = vendorInput?.value || extractedData?.vendor || 'Unknown Vendor';
                            const category = categorySelect?.value || extractedData?.category || 'Other';
                            const paymentMethod = paymentSelect?.value || extractedData?.paymentMethod || 'Unknown';
                            const date = dateInput?.value || extractedData?.date || new Date().toISOString().split('T')[0];
                            const time = timeInput?.value || extractedData?.time || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

                            // Validate amount
                            if (!amount || amount <= 0 || isNaN(amount)) {
                              const manualAmount = prompt('Please enter the transaction amount (numbers only):');
                              if (manualAmount) {
                                amount = parseFloat(manualAmount);
                                if (isNaN(amount) || amount <= 0) {
                                  alert('Invalid amount. Transaction not saved.');
                                  return;
                                }
                              } else {
                                return;
                              }
                            }

                            // Create new transaction from scanned receipt
                            const newTransaction = {
                              type: 'expense' as const,
                              amount: amount,
                              category: category,
                              description: `📷 ${vendor}`,
                              date: date,
                              time: time,
                              paymentMethod: paymentMethod
                            };

                            // Add to transactions via context
                            addUserTransaction(newTransaction);

                            // Show success and close modal
                            alert(`✅ Transaction Saved!\n\n💰 ₹${amount.toFixed(2)} - ${vendor}\n📁 ${category}\n📅 ${date}\n\n✨ Check Transaction History!`);
                            
                            setShowScanModal(false);
                            setScannedImage(null);
                            setExtractedData(null);
                            setScanError(null);
                          } catch (error) {
                            console.error('Error saving transaction:', error);
                            alert('Error saving transaction. Please try again.');
                          }
                        }}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all font-medium flex items-center justify-center gap-2"
                      >
                        <Check className="w-5 h-5" />
                        Save Transaction
                      </button>
                    </div>
                  </div>
                )}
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
                      const remainder = splittingTransaction.amount - (perPerson * splitPeople.length);
                      const updated = splitPeople.map((person, index) => ({
                        ...person,
                        amount: index === 0 ? perPerson + remainder : perPerson
                      }));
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
                onClick={handleSaveSplit}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Save Split
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}