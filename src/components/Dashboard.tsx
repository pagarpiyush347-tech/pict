import { StockList } from './StockList';
import { PortfolioSummary } from './PortfolioSummary';
import { StatsCards } from './StatsCards';
import { RecentTransactions } from './RecentTransactions';
import { RealTimeStockTrading } from './RealTimeStockTrading';

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-gray-900 mb-2">Investment Dashboard</h1>
        <p className="text-gray-500">
          Trade stocks with real-time pricing and tax calculations
        </p>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Real-Time Stock Trading - Full Width */}
      <RealTimeStockTrading />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Distribution */}
        <PortfolioSummary />
        
        {/* My Holdings */}
        <StockList />
      </div>

      {/* Recent Transactions - Full Width */}
      <RecentTransactions />
    </div>
  );
}