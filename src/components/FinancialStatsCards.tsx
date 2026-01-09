import { DollarSign, TrendingUp, TrendingDown, Target, PenSquare } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

export function FinancialStatsCards() {
  const { portfolioValue, monthlyBudget, totalExpenses, savingsGoals, budgetCategories } = useAppData();

  // Calculate monthly income from budget categories (total allocated)
  const monthlyIncome = budgetCategories.reduce((sum, cat) => sum + cat.allocated, 0) || monthlyBudget || 50000;
  const incomeChange = 5.2;

  // Calculate actual savings from budget
  const actualSavings = Math.max(0, monthlyIncome - totalExpenses);
  
  // Calculate savings rate based on actual budget data
  const savingsRate = monthlyIncome > 0 ? (actualSavings / monthlyIncome) * 100 : 0;
  const savingsRateChange = 2.1;

  // Calculate budget change
  const budgetChange = ((totalExpenses - monthlyBudget) / monthlyBudget) * 100;

  // Calculate net worth change
  const netWorthChange = 12.5;

  const stats = [
    {
      label: 'Net Worth',
      value: `₹${portfolioValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      change: `+${netWorthChange}%`,
      icon: DollarSign,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      positive: true,
      showEdit: false,
    },
    {
      label: 'Monthly Income',
      value: `₹${monthlyIncome.toLocaleString('en-IN')}`,
      change: `+${incomeChange}%`,
      icon: TrendingUp,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      positive: true,
      showEdit: true,
    },
    {
      label: 'Monthly Budget',
      value: `₹${monthlyBudget.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      change: `${budgetChange >= 0 ? '' : '-'}${Math.abs(budgetChange).toFixed(1)}%`,
      icon: TrendingDown,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      positive: budgetChange <= 0,
      showEdit: true,
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      change: `₹${actualSavings.toLocaleString('en-IN', { maximumFractionDigits: 0 })} saved`,
      icon: Target,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      positive: savingsRate > 0,
      showEdit: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              <div className="flex items-center gap-2">
                {stat.showEdit && (
                  <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                    <PenSquare className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
            </div>
            
            <div className="flex items-end justify-between mb-3">
              <h3 className="text-3xl font-bold text-gray-900">
                {stat.label === 'Savings Rate' ? `${stat.value}` : stat.value}
              </h3>
              <div className={`${stat.iconBg} w-12 h-12 rounded-xl flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>

            <div className="flex items-center gap-1">
              {stat.positive ? (
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span
                className={`text-sm font-medium ${
                  stat.positive ? 'text-emerald-600' : 'text-red-600'
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
