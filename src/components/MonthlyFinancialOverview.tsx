import { AlertCircle, TrendingDown, TrendingUp, Calendar, Wallet, Target, CheckCircle, Sparkles, Loader2, Lightbulb } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useState, useEffect } from 'react';
import { getFinancialInsights, predictNextMonthSpending } from '../utils/openaiService';

export function MonthlyFinancialOverview() {
  const { budgetCategories, savingsGoals, monthlyBudget } = useAppData();
  const [aiInsights, setAiInsights] = useState('');
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [predictedSpending, setPredictedSpending] = useState(null);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [showSavingsDetails, setShowSavingsDetails] = useState(false);

  // Calculate current month's spending with safety checks
  const totalSpending = budgetCategories?.reduce((sum: number, cat: any) => sum + (cat?.spent || 0), 0) || 0;
  const budgetRemaining = monthlyBudget - totalSpending;
  const spendingPercent = monthlyBudget > 0 ? (totalSpending / monthlyBudget) * 100 : 0;

  // Calculate savings metrics with safety checks
  const totalSavingsTarget = savingsGoals?.reduce((sum: number, goal: any) => sum + (goal?.targetAmount || 0), 0) || 0;
  const totalSavedAmount = savingsGoals?.reduce((sum: number, goal: any) => sum + (goal?.currentAmount || 0), 0) || 0;
  const totalIncome = totalSpending + totalSavedAmount;
  const savingsRate = totalIncome > 0 ? (totalSavedAmount / totalIncome) * 100 : 0;

  // Load AI insights when component mounts or data changes
  useEffect(() => {
    if (totalSpending > 0 || totalSavedAmount > 0) {
      loadAIInsights();
    }
  }, [totalSpending, savingsRate, budgetCategories.length, savingsGoals.length]);

  const loadAIInsights = async () => {
    if (loadingInsights) return; // Prevent multiple simultaneous calls
    
    setLoadingInsights(true);
    try {
      const financialData = {
        totalSpending,
        monthlyBudget,
        savingsRate,
        budgetRemaining,
        spendingPercent,
        categories: budgetCategories.map((cat: any) => ({
          name: cat.name || 'Unknown',
          spent: cat.spent || 0,
          allocated: cat.allocated || 0,
          percentUsed: cat.allocated > 0 ? ((cat.spent || 0) / cat.allocated) * 100 : 0
        })),
        savingsGoals: savingsGoals.map((goal: any) => ({
          name: goal.name || 'Unknown',
          progress: goal.targetAmount > 0 ? ((goal.currentAmount || 0) / goal.targetAmount) * 100 : 0,
          remaining: (goal.targetAmount || 0) - (goal.currentAmount || 0)
        }))
      };

      const insights = await getFinancialInsights(financialData);
      setAiInsights(insights);

      // Get spending prediction
      const prediction = await predictNextMonthSpending(financialData);
      setPredictedSpending(prediction);
    } catch (error: any) {
      console.error('Failed to load AI insights:', error);
      const errorMessage = error?.message || 'Unknown error';
      if (errorMessage.includes('API key')) {
        setAiInsights('⚙️ AI insights not available. Please configure your OpenAI API key in the .env file.\n\nSteps:\n1. Create a .env file in your project root\n2. Add: VITE_OPENAI_API_KEY=sk-your-key-here\n3. Restart the development server\n4. Get your key from: https://platform.openai.com/api-keys');
      } else if (errorMessage.includes('quota') || errorMessage.includes('429')) {
        setAiInsights('💳 OpenAI API quota exceeded. Please check your account credits at https://platform.openai.com/account/usage');
      } else {
        setAiInsights(`⚠️ Unable to generate AI insights: ${errorMessage}\n\nPlease check your internet connection and API configuration.`);
      }
    } finally {
      setLoadingInsights(false);
    }
  };

  // Determine savings status
  const getSavingsStatus = () => {
    if (savingsRate >= 20) {
      return {
        status: 'Excellent',
        color: 'from-emerald-500 to-green-600',
        textColor: 'text-emerald-700',
        bgColor: 'bg-emerald-50',
        icon: CheckCircle,
        message: 'You\'re saving more than 20% - Amazing job!',
        iconColor: 'text-emerald-600'
      };
    } else if (savingsRate >= 10) {
      return {
        status: 'Good',
        color: 'from-blue-500 to-cyan-600',
        textColor: 'text-blue-700',
        bgColor: 'bg-blue-50',
        icon: TrendingUp,
        message: 'Healthy savings rate. Try to reach 20%!',
        iconColor: 'text-blue-600'
      };
    } else if (savingsRate >= 5) {
      return {
        status: 'Warning',
        color: 'from-yellow-500 to-orange-500',
        textColor: 'text-orange-700',
        bgColor: 'bg-orange-50',
        icon: AlertCircle,
        message: 'Savings are low. Consider cutting expenses.',
        iconColor: 'text-orange-600'
      };
    } else {
      return {
        status: 'Low',
        color: 'from-red-500 to-rose-600',
        textColor: 'text-red-700',
        bgColor: 'bg-red-50',
        icon: TrendingDown,
        message: 'Critical: You need to save more!',
        iconColor: 'text-red-600'
      };
    }
  };

  const savingsStatus = getSavingsStatus();
  const StatusIcon = savingsStatus.icon;

  // Get current month name
  const currentMonth = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });

  // Calculate top spending category with safety check
  const topSpendingCategory = budgetCategories && budgetCategories.length > 0 
    ? budgetCategories.reduce((max: any, cat: any) => 
        (cat?.spent || 0) > (max?.spent || 0) ? cat : max
      , budgetCategories[0])
    : { name: 'N/A', spent: 0, icon: '📊' };

  return (
    <div className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20 rounded-2xl border-2 border-blue-100 shadow-xl overflow-hidden">
      {/* Header with month indicator */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-white text-xl font-bold">Financial Snapshot</h2>
              <p className="text-blue-100 text-sm">{currentMonth}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-xs uppercase tracking-wide">Your Status</p>
            <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${savingsStatus.bgColor} mt-1`}>
              <StatusIcon className={`w-4 h-4 ${savingsStatus.iconColor}`} />
              <span className={`font-bold text-sm ${savingsStatus.textColor}`}>
                {savingsStatus.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Primary Stats - Large and Clear */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Total Spending Card */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl">
                  <Wallet className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">Total Spending</p>
                  <p className="text-xs text-gray-400">This Month</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">
                  ₹{totalSpending.toLocaleString('en-IN')}
                </span>
                <span className="text-lg text-gray-400">
                  / ₹{monthlyBudget.toLocaleString('en-IN')}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      spendingPercent >= 90
                        ? 'bg-gradient-to-r from-red-500 to-rose-500'
                        : spendingPercent >= 75
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500'
                        : 'bg-gradient-to-r from-blue-500 to-purple-500'
                    }`}
                    style={{ width: `${Math.min(spendingPercent, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <span className={`text-sm font-semibold ${
                    spendingPercent >= 90 ? 'text-red-600' : 
                    spendingPercent >= 75 ? 'text-orange-600' : 
                    'text-blue-600'
                  }`}>
                    {spendingPercent.toFixed(1)}% of budget used
                  </span>
                  <span className={`text-sm font-medium ${
                    budgetRemaining > 0 ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {budgetRemaining > 0 ? `₹${budgetRemaining.toLocaleString('en-IN')} left` : 'Over budget!'}
                  </span>
                </div>
              </div>

              {/* Top spending category */}
              <div className="pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Biggest Expense</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{topSpendingCategory.icon}</span>
                    <span className="text-sm font-medium text-gray-700">
                      {topSpendingCategory.name}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    ₹{topSpendingCategory.spent.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Savings Status Card */}
          <div className={`bg-gradient-to-br ${savingsStatus.color} rounded-xl p-6 shadow-md text-white hover:shadow-lg transition-shadow`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/90 text-sm font-medium">Savings Rate</p>
                  <p className="text-xs text-white/70">Your Progress</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowSavingsDetails(true)}
                  className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white text-xs rounded-lg transition-colors"
                >
                  View Details
                </button>
                <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                  <StatusIcon className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">
                  {savingsRate.toFixed(1)}%
                </span>
                <span className="text-lg text-white/80">saved</span>
              </div>

              {/* Savings Amount */}
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-white/90">Amount Saved</span>
                <span className="text-xl font-bold text-white">
                  ₹{totalSavedAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Status Message */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mt-4">
                <p className="text-sm font-medium text-white leading-relaxed">
                  {savingsStatus.message}
                </p>
              </div>

              {/* Savings Goals Progress */}
              <div className="pt-3 border-t border-white/20">
                <p className="text-xs text-white/80 mb-2">Active Goals</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-white">
                    {savingsGoals?.length || 0} goals in progress
                  </span>
                  <span className="text-sm font-bold text-white">
                    {totalSavingsTarget > 0 
                      ? ((totalSavedAmount / totalSavingsTarget) * 100).toFixed(0) 
                      : 0}% complete
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Insights - Three column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Daily Average */}
          <div className="bg-white rounded-lg p-4 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-xs text-gray-500 font-medium">Daily Average</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              ₹{new Date().getDate() > 0 
                ? (totalSpending / new Date().getDate()).toLocaleString('en-IN', { maximumFractionDigits: 0 })
                : '0'}
            </p>
            <p className="text-xs text-gray-400 mt-1">Per day spending</p>
          </div>

          {/* Days Remaining */}
          <div className="bg-white rounded-lg p-4 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-purple-600" />
              </div>
              <p className="text-xs text-gray-500 font-medium">Days Left</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {Math.max(0, new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate())}
            </p>
            <p className="text-xs text-gray-400 mt-1">Until month end</p>
          </div>

          {/* Projected Spending */}
          <div className="bg-white rounded-lg p-4 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-orange-600" />
              </div>
              <p className="text-xs text-gray-500 font-medium">Projected Total</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              ₹{new Date().getDate() > 0
                ? ((totalSpending / new Date().getDate()) * new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()).toLocaleString('en-IN', { maximumFractionDigits: 0 })
                : '0'}
            </p>
            <p className="text-xs text-gray-400 mt-1">By month end</p>
          </div>
        </div>

        {/* Action Recommendation */}
        {spendingPercent >= 75 && (
          <div className={`rounded-lg p-4 ${
            spendingPercent >= 90 ? 'bg-red-50 border border-red-200' : 'bg-orange-50 border border-orange-200'
          }`}>
            <div className="flex items-start gap-3">
              <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                spendingPercent >= 90 ? 'text-red-600' : 'text-orange-600'
              }`} />
              <div>
                <h4 className={`font-semibold text-sm ${
                  spendingPercent >= 90 ? 'text-red-900' : 'text-orange-900'
                }`}>
                  {spendingPercent >= 90 ? '🚨 Budget Alert!' : '⚠️ Watch Your Spending'}
                </h4>
                <p className={`text-sm mt-1 ${
                  spendingPercent >= 90 ? 'text-red-700' : 'text-orange-700'
                }`}>
                  {spendingPercent >= 90 
                    ? `You've used ${spendingPercent.toFixed(0)}% of your budget. Consider postponing non-essential purchases.`
                    : `You're at ${spendingPercent.toFixed(0)}% of your budget. Stay mindful of your remaining expenses.`
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {/* AI Insights Section */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border-2 border-purple-200 overflow-hidden">
          <button
            onClick={() => setShowAiPanel(!showAiPanel)}
            className="w-full flex items-center justify-between p-4 hover:bg-purple-100/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  AI Financial Insights
                  {loadingInsights && <Loader2 className="w-4 h-4 animate-spin text-purple-600" />}
                </h3>
                <p className="text-xs text-gray-600">Powered by GPT-4 • Click to {showAiPanel ? 'hide' : 'view'}</p>
              </div>
            </div>
            <div className={`transform transition-transform ${showAiPanel ? 'rotate-180' : ''}`}>
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
          </button>

          {showAiPanel && (
            <div className="p-4 pt-0 space-y-4">
              {loadingInsights ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
                  <span className="ml-3 text-gray-600">Analyzing your finances...</span>
                </div>
              ) : (
                <>
                  {/* AI Insights Text */}
                  <div className="bg-white rounded-lg p-4 border border-purple-200">
                    <div className="flex items-start gap-2 mb-2">
                      <Lightbulb className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <h4 className="font-semibold text-gray-900">Personalized Recommendations</h4>
                    </div>
                    <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                      {aiInsights || 'Click "Refresh AI Insights" below to get personalized financial recommendations based on your spending patterns and savings goals.'}
                    </div>
                  </div>

                  {/* Next Month Prediction */}
                  {predictedSpending !== null && predictedSpending > 0 && (
                    <div className="bg-white rounded-lg p-4 border border-purple-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-purple-600" />
                          <h4 className="font-semibold text-gray-900">Next Month Prediction</h4>
                        </div>
                        <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                          AI Forecast
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-gray-900">
                          ₹{predictedSpending.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </span>
                        <span className="text-sm text-gray-500">estimated spending</span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        {predictedSpending > monthlyBudget ? (
                          <>
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-xs text-red-700 font-medium">
                              ₹{(predictedSpending - monthlyBudget).toLocaleString('en-IN', { maximumFractionDigits: 0 })} over budget
                            </span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-xs text-green-700 font-medium">
                              Within budget by ₹{(monthlyBudget - predictedSpending).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Refresh Button */}
                  <button
                    onClick={loadAIInsights}
                    disabled={loadingInsights}
                    className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loadingInsights ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Refresh AI Insights
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Savings Details Modal */}
      {showSavingsDetails && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-emerald-600 to-green-600">
              <div className="text-white">
                <h3 className="text-xl font-bold">Savings Progress Details</h3>
                <p className="text-sm text-emerald-100">Deep-dive into your goals and savings rate</p>
              </div>
              <button
                onClick={() => setShowSavingsDetails(false)}
                className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white text-sm rounded-lg"
              >
                Close
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* KPI Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Savings Rate</p>
                  <p className="text-3xl text-gray-900 mt-1">{savingsRate.toFixed(1)}%</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Amount Saved</p>
                  <p className="text-3xl text-gray-900 mt-1">₹{totalSavedAmount.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Goals Completion</p>
                  <p className="text-3xl text-gray-900 mt-1">{totalSavingsTarget > 0 ? ((totalSavedAmount / totalSavingsTarget) * 100).toFixed(0) : 0}%</p>
                </div>
              </div>

              {/* Goals Breakdown */}
              <div>
                <h4 className="text-gray-900 mb-3">Active Savings Goals</h4>
                <div className="space-y-3">
                  {savingsGoals && savingsGoals.length > 0 ? (
                    savingsGoals.map((goal: any) => {
                      const pct = goal.targetAmount > 0 ? Math.min(100, ((goal.currentAmount || 0) / goal.targetAmount) * 100) : 0;
                      return (
                        <div key={goal.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{goal.icon || '🏁'}</span>
                              <p className="text-gray-900 font-medium">{goal.name}</p>
                            </div>
                            <p className="text-sm text-gray-700">₹{(goal.currentAmount || 0).toLocaleString('en-IN')} / ₹{(goal.targetAmount || 0).toLocaleString('en-IN')}</p>
                          </div>
                          <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-600 mt-2">
                            <span>{pct.toFixed(1)}% complete</span>
                            <span>₹{Math.max(0, (goal.targetAmount || 0) - (goal.currentAmount || 0)).toLocaleString('en-IN')} to go</span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-sm text-gray-600">No savings goals found. Create one to start tracking progress.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
