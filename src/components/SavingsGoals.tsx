import React, { useState, useEffect } from 'react';
import { useAppData } from '../contexts/AppDataContext';
import { Target, Plus, Calendar, IndianRupee, Laptop, Plane, Shield, Bike, Smartphone, GraduationCap, Home, Gift, TrendingUp, X, Trash2, Check, Award, AlertCircle } from 'lucide-react';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  unlocked: boolean;
  unlockedAt?: string;
  color: string;
}

interface Milestone {
  percentage: number;
  message: string;
  emoji: string;
}

const categoryOptions = [
  { value: 'laptop', label: 'Laptop', icon: Laptop, color: 'blue' },
  { value: 'trip', label: 'Trip/Vacation', icon: Plane, color: 'sky' },
  { value: 'emergency', label: 'Emergency Fund', icon: Shield, color: 'red' },
  { value: 'bike', label: 'Bike/Vehicle', icon: Bike, color: 'orange' },
  { value: 'phone', label: 'Phone/Gadget', icon: Smartphone, color: 'purple' },
  { value: 'education', label: 'Education/Course', icon: GraduationCap, color: 'indigo' },
  { value: 'home', label: 'Home/Rent', icon: Home, color: 'green' },
  { value: 'gift', label: 'Gift', icon: Gift, color: 'pink' },
  { value: 'investment', label: 'Investment', icon: TrendingUp, color: 'emerald' },
];

export function SavingsGoals() {
  const { savingsGoals, setSavingsGoals } = useAppData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<any | null>(null);
  const [addAmount, setAddAmount] = useState('');

  const [newGoal, setNewGoal] = useState({
    name: '',
    targetAmount: '',
    deadline: '',
    category: 'laptop'
  });

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const calculateMonthlyRequired = (current: number, target: number, deadline: string) => {
    const today = new Date();
    const endDate = new Date(deadline);
    const monthsLeft = Math.max((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30), 0);
    
    if (monthsLeft === 0) return 0;
    
    const remaining = target - current;
    return remaining / monthsLeft;
  };

  const getDaysLeft = (deadline: string) => {
    const today = new Date();
    const endDate = new Date(deadline);
    const daysLeft = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysLeft;
  };

  const checkAchievements = () => {
    // Simplified - no longer tracking achievements
  };

  const checkMilestone = () => {
    // Simplified - no longer showing milestone notifications
  };

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.targetAmount || !newGoal.deadline) return;

    const category = categoryOptions.find(c => c.value === newGoal.category);
    
    const goal = {
      id: Date.now().toString(),
      name: newGoal.name,
      targetAmount: parseFloat(newGoal.targetAmount),
      currentAmount: 0,
      deadline: newGoal.deadline,
      category: newGoal.category,
      icon: category?.label || 'Target',
      color: category?.color || 'gray',
    };

    const updatedGoals = [...savingsGoals, goal];
    console.log('SavingsGoals - Adding new goal:', goal);
    console.log('SavingsGoals - Updated goals array:', updatedGoals);
    setSavingsGoals(updatedGoals);
    setShowAddModal(false);
    setNewGoal({ name: '', targetAmount: '', deadline: '', category: 'laptop' });
  };

  const handleAddMoney = () => {
    if (!selectedGoal || !addAmount) return;

    const amount = parseFloat(addAmount);
    
    const updatedGoals = savingsGoals.map(g => {
      if (g.id === selectedGoal.id) {
        const newAmount = g.currentAmount + amount;
        
        return { 
          ...g, 
          currentAmount: Math.min(newAmount, g.targetAmount),
        };
      }
      return g;
    });

    setSavingsGoals(updatedGoals);
    setShowAddMoneyModal(false);
    setSelectedGoal(null);
    setAddAmount('');
  };

  const handleDeleteGoal = (id: string) => {
    setSavingsGoals(savingsGoals.filter(g => g.id !== id));
  };

  const totalSaved = savingsGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalTarget = savingsGoals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  const getIconComponent = (category: string) => {
    const cat = categoryOptions.find(c => c.value === category);
    return cat ? cat.icon : Target;
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string, text: string, border: string, progress: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200', progress: 'bg-blue-500' },
      sky: { bg: 'bg-sky-50', text: 'text-sky-600', border: 'border-sky-200', progress: 'bg-sky-500' },
      red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200', progress: 'bg-red-500' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200', progress: 'bg-orange-500' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200', progress: 'bg-purple-500' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200', progress: 'bg-indigo-500' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200', progress: 'bg-green-500' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200', progress: 'bg-pink-500' },
      emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200', progress: 'bg-emerald-500' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl">
              <Target className="w-8 h-8 text-white" />
            </div>
            Savings Goals
          </h1>
          <p className="text-gray-600 mt-2">Track and manage your financial objectives</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors shadow-md"
        >
          <Plus className="w-5 h-5" />
          Add Goal
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Saved</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">₹{totalSaved.toLocaleString('en-IN')}</p>
              <p className="text-emerald-600 text-sm mt-2">
                {totalTarget > 0 ? ((totalSaved / totalTarget) * 100).toFixed(1) : 0}% of target
              </p>
            </div>
            <div className="p-3 bg-emerald-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Target Amount</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">₹{totalTarget.toLocaleString('en-IN')}</p>
              <p className="text-blue-600 text-sm mt-2">
                ₹{(totalTarget - totalSaved).toLocaleString('en-IN')} remaining
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Goals</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{savingsGoals.length}</p>
              <p className="text-purple-600 text-sm mt-2">
                {savingsGoals.filter(g => {
                  const progress = (g.currentAmount / g.targetAmount) * 100;
                  return progress >= 100;
                }).length} completed
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 text-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Overall Progress</h3>
          <span className="text-3xl font-bold">{overallProgress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-emerald-400 to-teal-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <p className="text-gray-300 mt-3">
          ₹{totalSaved.toLocaleString('en-IN')} of ₹{totalTarget.toLocaleString('en-IN')}
        </p>
      </div>

      {/* Goals Grid */}
      {savingsGoals.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-gray-900 text-lg font-semibold mb-2">No goals yet</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Create your first savings goal to start tracking your financial objectives.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {savingsGoals.map((goal) => {
            const Icon = getIconComponent(goal.category);
            const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
            const monthlyRequired = calculateMonthlyRequired(goal.currentAmount, goal.targetAmount, goal.deadline);
            const daysLeft = getDaysLeft(goal.deadline);
            const colors = getColorClasses(goal.color);
            const isCompleted = progress >= 100;

            return (
              <div
                key={goal.id}
                className={`bg-white rounded-xl border border-gray-200 overflow-hidden transition-all hover:shadow-md`}
              >
                {/* Goal Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 ${isCompleted ? 'bg-emerald-100' : 'bg-gray-100'} rounded-lg flex items-center justify-center`}>
                        {isCompleted ? (
                          <Check className="w-7 h-7 text-emerald-600" />
                        ) : (
                          <Icon className="w-7 h-7 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{goal.name}</h3>
                        <p className="text-sm text-gray-600">{categoryOptions.find(c => c.value === goal.category)?.label}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Amount Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Current Amount</p>
                      <p className="text-xl font-bold text-gray-900">₹{goal.currentAmount.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600 mb-1">Target Amount</p>
                      <p className="text-xl font-bold text-gray-900">₹{goal.targetAmount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-600 font-medium">Progress</span>
                      <span className={`text-sm font-semibold ${isCompleted ? 'text-emerald-600' : 'text-gray-900'}`}>
                        {progress.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`${isCompleted ? 'bg-emerald-500' : 'bg-gray-800'} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Goal Footer */}
                <div className="p-4 bg-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm">
                    {!isCompleted && (
                      <div className="flex items-center gap-1 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{daysLeft > 0 ? `${daysLeft} days` : 'Overdue'}</span>
                      </div>
                    )}
                    {!isCompleted && (
                      <div className="flex items-center gap-1 text-gray-600">
                        <IndianRupee className="w-4 h-4" />
                        <span>₹{monthlyRequired.toLocaleString('en-IN', { maximumFractionDigits: 0 })}/month</span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setSelectedGoal(goal);
                      setShowAddMoneyModal(true);
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isCompleted 
                        ? 'bg-emerald-100 text-emerald-700 cursor-default' 
                        : 'bg-gray-800 text-white hover:bg-gray-900'
                    }`}
                    disabled={isCompleted}
                  >
                    {isCompleted ? 'Completed' : 'Add Money'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Goal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Create New Goal</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Goal Name</label>
                <input
                  type="text"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                  placeholder="e.g., New Laptop"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Category</label>
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Target Amount (₹)</label>
                <input
                  type="number"
                  value={newGoal.targetAmount}
                  onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                  placeholder="50000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Deadline</label>
                <input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddGoal}
                  className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Create Goal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Money Modal */}
      {showAddMoneyModal && selectedGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add Money to Goal</h3>
              <button onClick={() => setShowAddMoneyModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Goal: <span className="text-gray-900 font-medium">{selectedGoal.name}</span></p>
              <p className="text-sm text-gray-600 mb-1">Current: <span className="text-gray-900 font-medium">₹{selectedGoal.currentAmount.toLocaleString('en-IN')}</span></p>
              <p className="text-sm text-gray-600">Remaining: <span className="text-gray-900 font-medium">₹{(selectedGoal.targetAmount - selectedGoal.currentAmount).toLocaleString('en-IN')}</span></p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount to Add (₹)</label>
                <input
                  type="number"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  placeholder="5000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                  autoFocus
                />
              </div>

              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-4 gap-2">
                {[500, 1000, 2000, 5000].map(amt => (
                  <button
                    key={amt}
                    onClick={() => setAddAmount(amt.toString())}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-sm text-gray-700"
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowAddMoneyModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMoney}
                  className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Add Money
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}