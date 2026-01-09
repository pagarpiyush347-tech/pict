import { useState } from 'react';
import { Calculator, X, Bell } from 'lucide-react';
import { PortfolioSummary } from './PortfolioSummary';
import { StatsCards } from './StatsCards';
import { RecentTransactions } from './RecentTransactions';
import { RealTimeStockTrading } from './RealTimeStockTrading';
import { InvestmentCalculators } from './InvestmentCalculators';
import { MarketNewsSection } from './MarketNewsSection';
import { useNotifications } from '../contexts/NotificationContext';

export function Dashboard() {
  const [showCalculators, setShowCalculators] = useState(false);
  const { addNotification } = useNotifications();

  // Test notification function
  const testNotification = () => {
    console.log('Test button clicked!');
    addNotification({
      type: 'success',
      title: 'Test Notification',
      message: 'Notification system is working perfectly! 🎉'
    });
    
    // Test all types
    setTimeout(() => {
      addNotification({
        type: 'error',
        title: 'Error Test',
        message: 'This is an error notification'
      });
    }, 1000);
    
    setTimeout(() => {
      addNotification({
        type: 'warning',
        title: 'Warning Test',
        message: 'This is a warning notification'
      });
    }, 2000);
    
    setTimeout(() => {
      addNotification({
        type: 'info',
        title: 'Info Test',
        message: 'This is an info notification'
      });
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Investment Dashboard</h1>
          <p className="text-gray-500">
            Trade stocks with real-time pricing and tax calculations
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={testNotification}
            className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 hover:shadow-lg hover:scale-105 transition-all"
            title="Test notification system"
          >
            <Bell className="w-5 h-5" />
            Test Alert
          </button>
          <button
            onClick={() => setShowCalculators(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all"
          >
            <Calculator className="w-5 h-5" />
            Investment Calculators
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Real-Time Stock Trading Section */}
      <RealTimeStockTrading />

      {/* Market News Section - Below Chart */}
      <div className="bg-white rounded-xl border-l-4 border-l-blue-600 border border-gray-100 shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-transparent">
          <h2 className="text-xl font-semibold text-gray-900">Market News & Updates</h2>
          <p className="text-gray-500 text-sm mt-1">Stay informed with the latest financial insights</p>
        </div>
        <div className="p-8">
          <MarketNewsSection />
        </div>
      </div>

      {/* Investment Calculators Modal */}
      {showCalculators && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Investment Calculators</h2>
                  <p className="text-sm text-gray-300">Smart tools to plan your financial future</p>
                </div>
              </div>
              <button
                onClick={() => setShowCalculators(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6">
              <InvestmentCalculators />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}