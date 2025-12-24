import { TrendingUp, Wallet, DollarSign, Briefcase } from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';

export function StatsCards() {
  const { paperTradingBalance, portfolioValue, totalPnL, totalPnLPercent, positions } = useAppData();

  const stats = [
    {
      label: 'Total Portfolio Value',
      value: `₹${portfolioValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      change: `${totalPnLPercent >= 0 ? '+' : ''}${totalPnLPercent.toFixed(2)}%`,
      icon: Briefcase,
      positive: totalPnLPercent >= 0,
    },
    {
      label: 'Available Balance',
      value: `₹${paperTradingBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      change: 'Cash',
      icon: Wallet,
      positive: true,
    },
    {
      label: 'Total Returns',
      value: `₹${Math.abs(totalPnL).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      change: `${totalPnL >= 0 ? '+' : '-'}${Math.abs(totalPnLPercent).toFixed(2)}%`,
      icon: TrendingUp,
      positive: totalPnL >= 0,
    },
    {
      label: 'Active Positions',
      value: positions.length.toString(),
      change: `${positions.length} stocks`,
      icon: DollarSign,
      positive: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <Icon className="w-6 h-6 text-gray-900" />
              </div>
              {stat.change && (
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    stat.positive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {stat.change}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
            <p className="text-3xl text-gray-900">{stat.value}</p>
          </div>
        );
      })}
    </div>
  );
}