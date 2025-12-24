import { 
  LayoutDashboard, 
  FileText, 
  Brain, 
  Briefcase, 
  Wallet, 
  FileBarChart, 
  Newspaper,
  X,
  DollarSign,
  ArrowLeftRight,
  Target,
  Calculator,
  Users,
  LogOut,
  User
} from 'lucide-react';
import { useAppData } from '../contexts/AppDataContext';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const baseMenuItems = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: ArrowLeftRight, label: 'Transactions' },
  { icon: FileText, label: 'Paper Trading' },
  { icon: Brain, label: 'Investment Quiz' },
  { icon: Briefcase, label: 'Portfolio' },
  { icon: Target, label: 'Savings Goals' },
  { icon: Calculator, label: 'Investment Calculators' },
  { icon: Wallet, label: 'Budget' },
  { icon: FileBarChart, label: 'Reports' },
  { icon: Newspaper, label: 'Market News' },
];

const advisorMenuItem = { icon: Users, label: 'Advisor Dashboard' };

export function Sidebar({ activeMenu, setActiveMenu, isOpen, onClose }: SidebarProps) {
  const { paperTradingBalance } = useAppData();
  const { user, isAdvisor, logout } = useAuth();

  const menuItems = isAdvisor ? [advisorMenuItem, ...baseMenuItems] : baseMenuItems;

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <>
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50
        w-64 bg-white border-r border-gray-200 flex flex-col
        transition-transform duration-300 ease-in-out
        shadow-xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              isAdvisor ? 'bg-gradient-to-br from-purple-600 to-pink-600' : 'bg-gray-900'
            }`}>
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-gray-900">Dhan Rakshak</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

      {/* Main Menu */}
      <div className="flex-1 py-4 overflow-y-auto">
        <div className="px-3 mb-2">
          <p className="text-xs text-gray-500 px-3">
            {isAdvisor ? 'Advisor Portal' : 'Main Menu'}
          </p>
        </div>
        
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.label;
            const isAdvisorDashboard = item.label === 'Advisor Dashboard';
            return (
              <button
                key={item.label}
                onClick={() => {
                  setActiveMenu(item.label);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? isAdvisorDashboard
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        {/* Virtual Balance Card */}
        <div className="mx-3 mt-4 p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-500 mb-1">Virtual Balance</p>
          <p className="text-2xl text-gray-900 mb-1">₹{paperTradingBalance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
          <p className="text-xs text-gray-500">For paper trading</p>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
            isAdvisor ? 'bg-gradient-to-br from-purple-600 to-pink-600' : 'bg-gradient-to-br from-blue-600 to-purple-600'
          }`}>
            <span className="text-sm">{user?.name.split(' ').map(n => n[0]).join('') || 'DU'}</span>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-900">{user?.name || 'Demo User'}</p>
            <p className="text-xs text-gray-500">{user?.email || 'demo@example.com'}</p>
            {isAdvisor && (
              <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded mt-1 inline-block">
                Advisor
              </span>
            )}
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
    </>
  );
}