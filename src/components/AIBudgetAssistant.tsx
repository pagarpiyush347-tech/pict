import { useState } from 'react';
import { Sparkles, TrendingDown, TrendingUp, AlertTriangle, Lightbulb, Target, DollarSign, PiggyBank, ShoppingCart } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

export function AIBudgetAssistant() {
  const { budgetCategories, monthlyBudget, totalExpenses } = useAppData();
  const [analyzing, setAnalyzing] = useState(false);
  const [showInsights, setShowInsights] = useState(false);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setShowInsights(true);
    }, 1500);
  };

  const percentSpent = (totalExpenses / monthlyBudget) * 100;
  const remaining = monthlyBudget - totalExpenses;

  // Find problem areas
  const overspentCategories = budgetCategories.filter(cat => cat.spent > cat.allocated);
  const nearlimitCategories = budgetCategories.filter(cat => 
    cat.spent / cat.allocated > 0.8 && cat.spent <= cat.allocated
  );

  // Smart tips
  const getTips = () => {
    const tips = [];

    if (percentSpent > 90) {
      tips.push({
        icon: AlertTriangle,
        title: 'Budget Alert: Critical Level',
        description: 'You\'ve used 90%+ of your budget. Avoid discretionary spending for the rest of the month.',
        priority: 'high',
        color: 'red'
      });
    }

    if (overspentCategories.length > 0) {
      tips.push({
        icon: TrendingDown,
        title: 'Overspending Detected',
        description: `You\'ve exceeded budget in ${overspentCategories.map(c => c.name).join(', ')}. Review these expenses and set stricter limits.`,
        priority: 'high',
        color: 'red'
      });
    }

    const foodCategory = budgetCategories.find(c => c.name.includes('Food'));
    if (foodCategory && foodCategory.spent / foodCategory.allocated > 0.7) {
      tips.push({
        icon: ShoppingCart,
        title: 'Food Spending Optimization',
        description: 'Consider meal prepping and cooking at home to save 20-30% on food expenses. Limit dining out to weekends.',
        priority: 'medium',
        color: 'yellow'
      });
    }

    const entertainmentCat = budgetCategories.find(c => c.name.includes('Entertainment'));
    if (entertainmentCat && entertainmentCat.spent / entertainmentCat.allocated > 0.8) {
      tips.push({
        icon: Lightbulb,
        title: 'Entertainment Budget Running Low',
        description: 'Explore free entertainment options like parks, community events, or online content to stay within budget.',
        priority: 'medium',
        color: 'yellow'
      });
    }

    if (percentSpent < 70) {
      tips.push({
        icon: PiggyBank,
        title: 'Great Job! Extra Savings Opportunity',
        description: `You have ₹${remaining.toLocaleString('en-IN')} remaining. Consider moving 50% to your savings goals or emergency fund.`,
        priority: 'low',
        color: 'green'
      });
    }

    tips.push({
      icon: Target,
      title: '50-30-20 Rule Recommendation',
      description: 'Allocate 50% for needs, 30% for wants, and 20% for savings. Adjust your budget to follow this proven framework.',
      priority: 'low',
      color: 'blue'
    });

    tips.push({
      icon: DollarSign,
      title: 'Track Small Expenses',
      description: 'Small daily expenses (coffee, snacks) add up. Track them in a notes app to identify hidden spending patterns.',
      priority: 'low',
      color: 'blue'
    });

    return tips;
  };

  const tips = getTips();

  // Spending analysis
  const getSpendingAnalysis = () => {
    const sortedCategories = [...budgetCategories].sort((a, b) => 
      (b.spent / b.allocated) - (a.spent / a.allocated)
    );

    return sortedCategories.map(cat => ({
      ...cat,
      percentUsed: ((cat.spent / cat.allocated) * 100).toFixed(1),
      status: cat.spent > cat.allocated ? 'over' : 
              cat.spent / cat.allocated > 0.8 ? 'warning' : 'good'
    }));
  };

  const analysis = getSpendingAnalysis();

  // Savings recommendations
  const getSavingsRecommendations = () => {
    const potentialSavings = [];

    budgetCategories.forEach(cat => {
      if (cat.spent / cat.allocated > 0.9) {
        const savingsAmount = cat.allocated * 0.15;
        potentialSavings.push({
          category: cat.name,
          amount: savingsAmount,
          tip: `Reduce ${cat.name} by 15%`
        });
      }
    });

    return potentialSavings;
  };

  const savingsOpportunities = getSavingsRecommendations();
  const totalPotentialSavings = savingsOpportunities.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="space-y-6">
      {/* AI Header Card */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl mb-2">AI Budget Assistant</h2>
              <p className="text-blue-100 text-sm">Smart spending analysis and optimization tips</p>
            </div>
          </div>
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="px-6 py-3 bg-white text-purple-600 rounded-xl hover:shadow-2xl transition-all disabled:opacity-50 font-medium flex items-center gap-2"
          >
            {analyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Budget
              </>
            )}
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <p className="text-blue-100 text-sm mb-1">Budget Used</p>
            <p className="text-2xl">{percentSpent.toFixed(1)}%</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <p className="text-blue-100 text-sm mb-1">Remaining</p>
            <p className="text-2xl">₹{remaining.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <p className="text-blue-100 text-sm mb-1">Potential Savings</p>
            <p className="text-2xl">₹{totalPotentialSavings.toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      {showInsights && (
        <>
          {/* Spending Analysis */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-600" />
              Category-wise Analysis
            </h3>
            <div className="space-y-3">
              {analysis.map((cat, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{cat.icon}</span>
                      <div>
                        <p className="text-gray-900 font-medium">{cat.name}</p>
                        <p className="text-sm text-gray-600">
                          ₹{cat.spent.toLocaleString('en-IN')} / ₹{cat.allocated.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      cat.status === 'over' ? 'bg-red-100 text-red-700' :
                      cat.status === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {cat.percentUsed}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        cat.status === 'over' ? 'bg-red-500' :
                        cat.status === 'warning' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(parseFloat(cat.percentUsed), 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Tips & Recommendations */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-yellow-500" />
              Smart Budget Tips
            </h3>
            <div className="space-y-4">
              {tips.map((tip, index) => (
                <div
                  key={index}
                  className={`p-5 rounded-xl border-2 ${
                    tip.color === 'red' ? 'border-red-200 bg-red-50' :
                    tip.color === 'yellow' ? 'border-yellow-200 bg-yellow-50' :
                    tip.color === 'green' ? 'border-green-200 bg-green-50' :
                    'border-blue-200 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      tip.color === 'red' ? 'bg-red-100' :
                      tip.color === 'yellow' ? 'bg-yellow-100' :
                      tip.color === 'green' ? 'bg-green-100' :
                      'bg-blue-100'
                    }`}>
                      <tip.icon className={`w-6 h-6 ${
                        tip.color === 'red' ? 'text-red-600' :
                        tip.color === 'yellow' ? 'text-yellow-600' :
                        tip.color === 'green' ? 'text-green-600' :
                        'text-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-gray-900 font-medium">{tip.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          tip.priority === 'high' ? 'bg-red-200 text-red-700' :
                          tip.priority === 'medium' ? 'bg-yellow-200 text-yellow-700' :
                          'bg-blue-200 text-blue-700'
                        }`}>
                          {tip.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{tip.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Savings Opportunities */}
          {savingsOpportunities.length > 0 && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <PiggyBank className="w-7 h-7 text-green-600" />
                <h3 className="text-xl text-gray-900">Savings Opportunities</h3>
              </div>
              <p className="text-gray-700 mb-4">
                By optimizing your spending, you could save up to <strong className="text-green-600 text-lg">₹{totalPotentialSavings.toLocaleString('en-IN')}</strong> this month!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {savingsOpportunities.map((opp, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border border-green-200">
                    <p className="text-sm text-gray-600 mb-1">{opp.tip}</p>
                    <p className="text-lg text-green-600 font-medium">Save ₹{opp.amount.toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}