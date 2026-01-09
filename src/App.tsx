import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { PaperTrading } from './components/PaperTrading';
import { InvestmentQuiz } from './components/InvestmentQuiz';
import { Portfolio } from './components/Portfolio';
import { Budget } from './components/Budget';
import { Reports } from './components/Reports';
import { MarketNews } from './components/MarketNews';
import { SavingsGoals } from './components/SavingsGoals';
import { InvestmentCalculators } from './components/InvestmentCalculators';
import { AdvisorDashboard } from './components/AdvisorDashboard';
import { FinancialOverview } from './components/FinancialOverview';
import { FinancialBasics } from './components/FinancialBasics';
import { Profile } from './components/Profile';
import { Login } from './components/Login';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatbaseIntegration } from './components/ChatbaseIntegration';
import { AppDataProvider } from './contexts/AppDataContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';

function AppContent() {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, isAdvisor } = useAuth();

  const renderContent = () => {
    switch (activeMenu) {
      case 'Advisor Dashboard':
        return isAdvisor ? <AdvisorDashboard /> : <Dashboard />;
      case 'Financial Overview':
        return <FinancialOverview onNavigate={setActiveMenu} />;
      case 'Transactions':
        return <Transactions />;
      case 'Paper Trading':
        return <PaperTrading />;
      case 'Investment Quiz':
        return <InvestmentQuiz />;
      case 'Portfolio':
        return <Portfolio />;
      case 'Savings Goals':
        return <SavingsGoals />;
      case 'Budget':
        return <Budget />;
      case 'Reports':
        return <Reports />;
      case 'Market News':
        return <MarketNews />;
      case 'Money Basics':
        return <FinancialBasics />;
      case 'Profile':
        return <Profile />;
      case 'Dashboard':
      default:
        return <Dashboard />;
    }
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <AppDataProvider>
      <ChatbaseIntegration />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar 
          activeMenu={activeMenu} 
          setActiveMenu={setActiveMenu}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        {/* Overlay when sidebar is open on mobile/tablet */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'lg:ml-64' : 'ml-0'
        }`}>
          <Header 
            onMenuClick={() => setSidebarOpen(true)} 
            onProfileClick={() => setActiveMenu('Profile')}
          />
          <main className="flex-1 p-6 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </AppDataProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </AuthProvider>
  );
}