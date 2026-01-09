import { useMemo } from 'react';
import { FinancialStatsCards } from './FinancialStatsCards';
import { useAuth } from '../contexts/AuthContext';
import { useAppData } from '../contexts/AppDataContext';
import { generateAIInsights } from '../utils/aiInsights';
import { 
  Plus, 
  PieChart, 
  Target, 
  Sparkles, 
  BarChart3, 
  FileText, 
  ShoppingBag, 
  Settings,
  Wallet,
  CreditCard,
  Target as GoalIcon,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';

interface QuickActionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  bgColor: string;
  iconBg: string;
  onClick: () => void;
}

function QuickActionCard({ icon, title, description, bgColor, iconBg, onClick }: QuickActionCardProps) {
  return (
    <button
      onClick={onClick}
      className={`${bgColor} rounded-2xl p-6 text-left transition-all hover:shadow-lg hover:-translate-y-1 active:translate-y-0 w-full`}
    >
      <div className="flex items-start gap-4">
        <div className={`${iconBg} w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 mb-0.5">{title}</h3>
          <p className="text-xs text-gray-600">{description}</p>
        </div>
      </div>
    </button>
  );
}

interface FinancialOverviewProps {
  onNavigate?: (menu: string) => void;
}

export function FinancialOverview({ onNavigate }: FinancialOverviewProps) {
  const { user } = useAuth();
  const { budgetExpenses, budgetCategories, savingsGoals, userTransactions } = useAppData();

  // Debug: Log savings goals to verify data is loaded
  console.log('FinancialOverview - savingsGoals:', savingsGoals);

  const handleNavigation = (menu: string) => {
    if (onNavigate) {
      onNavigate(menu);
    }
  };

  // Calculate monthly budget from budget categories
  const monthlyBudget = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0);
  
  // Calculate monthly income and savings
  const monthlyIncome = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0) || 50000;
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);
  const actualSavings = Math.max(0, monthlyIncome - totalSpent);

  // Use real user transactions; if none, fall back to budget expenses
  const displayTransactions = userTransactions && userTransactions.length > 0 
    ? userTransactions.slice(0, 5) 
    : budgetExpenses && budgetExpenses.length > 0 
    ? budgetExpenses.slice(0, 5)
    : [];

  // Generate AI Insights - recalculates whenever data changes
  const aiInsights = useMemo(() => {
    const userProfile = {
      monthly_income: monthlyIncome,
      monthly_budget: monthlyBudget,
      name: user?.name,
    };

    console.log('Regenerating AI Insights with updated data', {
      income: monthlyIncome,
      budget: monthlyBudget,
      savings: actualSavings,
      goalsCount: savingsGoals.length,
      categoriesCount: budgetCategories.length
    });
    
    return generateAIInsights(
      userProfile,
      displayTransactions as any,
      budgetCategories,
      savingsGoals
    );
  }, [monthlyBudget, monthlyIncome, actualSavings, budgetCategories, savingsGoals, budgetExpenses, userTransactions, user?.name]);

  const quickActions = [
    {
      icon: <Plus className="w-7 h-7 text-white" />,
      title: 'Add Transaction',
      description: 'Record income or expense',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
      iconBg: 'bg-blue-500',
      onClick: () => handleNavigation('Transactions')
    },
    {
      icon: <PieChart className="w-7 h-7 text-white" />,
      title: 'Manage Budget',
      description: 'Plan your spending',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
      iconBg: 'bg-emerald-500',
      onClick: () => handleNavigation('Budget')
    },
    {
      icon: <Target className="w-7 h-7 text-white" />,
      title: 'Set Goals',
      description: 'Create financial targets',
      bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
      iconBg: 'bg-purple-500',
      onClick: () => handleNavigation('Savings Goals')
    },
    {
      icon: <Sparkles className="w-7 h-7 text-white" />,
      title: 'AI Coach',
      description: 'Get financial insights',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
      iconBg: 'bg-blue-500',
      onClick: () => handleNavigation('Advisor Dashboard')
    },
    {
      icon: <BarChart3 className="w-7 h-7 text-white" />,
      title: 'View Analytics',
      description: 'Analyze your finances',
      bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
      iconBg: 'bg-orange-500',
      onClick: () => handleNavigation('Reports')
    },
    {
      icon: <FileText className="w-7 h-7 text-white" />,
      title: 'Generate Reports',
      description: 'Export financial data',
      bgColor: 'bg-gradient-to-br from-rose-50 to-rose-100',
      iconBg: 'bg-rose-500',
      onClick: () => handleNavigation('Reports')
    },
    {
      icon: <ShoppingBag className="w-7 h-7 text-white" />,
      title: 'Shopping Tracker',
      description: 'Track your purchases',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
      iconBg: 'bg-emerald-500',
      onClick: () => handleNavigation('Transactions')
    },
    {
      icon: <Settings className="w-7 h-7 text-white" />,
      title: 'Settings',
      description: 'Manage your account',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
      iconBg: 'bg-blue-500',
      onClick: () => handleNavigation('Profile')
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name || 'User'}!
        </h1>
        <p className="text-gray-600">Here's your financial overview</p>
      </div>

      {/* Financial Stats Cards */}
      <FinancialStatsCards />

      {/* Quick Actions Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <QuickActionCard
              key={index}
              icon={action.icon}
              title={action.title}
              description={action.description}
              bgColor={action.bgColor}
              iconBg={action.iconBg}
              onClick={action.onClick}
            />
          ))}
        </div>
      </div>

      {/* Recent Transactions, Budget Overview, Goals Progress Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
            <button
              onClick={() => handleNavigation('Transactions')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 border border-gray-300 rounded-lg transition-colors"
            >
              View All
            </button>
          </div>
          {budgetExpenses.length === 0 && (!userTransactions || userTransactions.length === 0) ? (
            <div className="py-12 text-center">
              <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600 font-medium mb-1">No transactions yet</p>
              <p className="text-sm text-gray-500">Add your first transaction to get started!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {displayTransactions.map((expense: any) => (
                <div key={expense.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{expense.description}</p>
                    <p className="text-xs text-gray-500">{expense.category}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">-₹{expense.amount}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Budget Overview */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Budget Overview</h3>
            <button
              onClick={() => handleNavigation('Budget')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 border border-gray-300 rounded-lg transition-colors"
            >
              Manage Budget
            </button>
          </div>
          {budgetCategories.length === 0 ? (
            <div className="py-12 text-center">
              <PieChart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600 font-medium mb-1">No budget categories set</p>
              <p className="text-sm text-gray-500">Set up your budget to track spending!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {budgetCategories.slice(0, 3).map((category) => {
                const percentage = (category.spent / category.allocated) * 100;
                return (
                  <div key={category.id}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-gray-900">{category.name}</p>
                      <p className="text-xs text-gray-500">₹{category.spent} / ₹{category.allocated}</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Goals Progress */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Goals Progress</h3>
            <button
              onClick={() => handleNavigation('Savings Goals')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 border border-gray-300 rounded-lg transition-colors"
            >
              View All Goals
            </button>
          </div>
          {savingsGoals.length === 0 ? (
            <div className="py-12 text-center">
              <GoalIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600 font-medium mb-1">No goals set yet</p>
              <p className="text-sm text-gray-500">Create your first financial goal!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {savingsGoals.slice(0, 3).map((goal) => {
                const percentage = (goal.currentAmount / goal.targetAmount) * 100;
                return (
                  <div key={goal.id}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-gray-900">{goal.name}</p>
                      <p className="text-xs text-gray-500">{Math.round(percentage)}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">AI Insights</h2>
          <button
            onClick={() => handleNavigation('Advisor Dashboard')}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 border border-gray-300 rounded-lg transition-colors"
          >
            AI Coach
          </button>
        </div>

        {aiInsights.length > 0 ? (
          <div className="space-y-3">
            {aiInsights.slice(0, 3).map((insight, index) => {
              const getInsightStyles = (type: string) => {
                switch (type) {
                  case 'warning':
                    return 'bg-orange-50 border-l-4 border-l-orange-400';
                  case 'success':
                    return 'bg-emerald-50 border-l-4 border-l-emerald-400';
                  case 'info':
                    return 'bg-blue-50 border-l-4 border-l-blue-400';
                  default:
                    return 'bg-purple-50 border-l-4 border-l-purple-400';
                }
              };

              const getIcon = (type: string) => {
                switch (type) {
                  case 'warning':
                    return <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />;
                  case 'success':
                    return <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />;
                  case 'info':
                    return <Info className="w-5 h-5 text-blue-500 flex-shrink-0" />;
                  default:
                    return <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />;
                }
              };

              return (
                <div
                  key={index}
                  className={`p-4 rounded-lg ${getInsightStyles(insight.type)}`}
                >
                  <div className="flex items-start gap-3">
                    {getIcon(insight.type)}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm">{insight.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{insight.message}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-6">
            <p className="text-sm text-gray-600">No insights available yet. Add transactions to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}
