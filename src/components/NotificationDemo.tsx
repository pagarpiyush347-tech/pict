import { useNotifications } from '../contexts/NotificationContext';
import { CheckCircle, AlertCircle, AlertTriangle, Info, Bell } from 'lucide-react';

/**
 * NotificationDemo Component
 * 
 * This component demonstrates all notification types and features.
 * Use this as a reference for implementing notifications in your components.
 */
export function NotificationDemo() {
  const { 
    addNotification, 
    notifications, 
    unreadCount,
    markAllAsRead,
    clearAllNotifications 
  } = useNotifications();

  // Success notification example
  const showSuccess = () => {
    addNotification({
      type: 'success',
      title: 'Success!',
      message: 'Your transaction has been completed successfully'
    });
  };

  // Error notification example
  const showError = () => {
    addNotification({
      type: 'error',
      title: 'Error',
      message: 'Failed to process your request. Please try again.'
    });
  };

  // Warning notification example
  const showWarning = () => {
    addNotification({
      type: 'warning',
      title: 'Budget Alert',
      message: 'You have spent 90% of your monthly budget'
    });
  };

  // Info notification example
  const showInfo = () => {
    addNotification({
      type: 'info',
      title: 'New Feature',
      message: 'Paper trading is now available! Try it out from the sidebar.'
    });
  };

  // Multiple notifications example
  const showMultiple = () => {
    addNotification({
      type: 'success',
      title: 'Portfolio Updated',
      message: 'Successfully added 10 shares of RELIANCE'
    });
    
    setTimeout(() => {
      addNotification({
        type: 'info',
        title: 'Market News',
        message: 'NIFTY 50 reaches new high today'
      });
    }, 500);
    
    setTimeout(() => {
      addNotification({
        type: 'warning',
        title: 'Price Alert',
        message: 'TCS stock price has dropped 5%'
      });
    }, 1000);
  };

  // Real-world transaction example
  const simulateTransaction = async () => {
    addNotification({
      type: 'info',
      title: 'Processing...',
      message: 'Your transaction is being processed'
    });

    // Simulate API call
    setTimeout(() => {
      const success = Math.random() > 0.3; // 70% success rate
      
      if (success) {
        addNotification({
          type: 'success',
          title: 'Transaction Complete',
          message: 'Successfully transferred ₹5,000 to your savings account'
        });
      } else {
        addNotification({
          type: 'error',
          title: 'Transaction Failed',
          message: 'Insufficient balance. Please add funds and try again.'
        });
      }
    }, 2000);
  };

  // Goal achievement example
  const simulateGoalAchievement = () => {
    addNotification({
      type: 'success',
      title: '🎉 Goal Achieved!',
      message: 'Congratulations! You\'ve reached your vacation savings goal of ₹50,000'
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center">
        <Bell className="w-16 h-16 mx-auto text-blue-600 mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Notification System Demo
        </h1>
        <p className="text-gray-600">
          Test all notification types and see how they work
        </p>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-600">{notifications.length}</div>
            <div className="text-sm text-gray-600">Total Notifications</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-600">{unreadCount}</div>
            <div className="text-sm text-gray-600">Unread</div>
          </div>
        </div>
      </div>

      {/* Basic Notifications */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Basic Notification Types
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={showSuccess}
            className="flex items-center gap-3 p-4 border-2 border-green-200 rounded-lg hover:bg-green-50 transition-colors"
          >
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div className="text-left">
              <div className="font-semibold text-gray-900">Success</div>
              <div className="text-sm text-gray-600">Show success message</div>
            </div>
          </button>

          <button
            onClick={showError}
            className="flex items-center gap-3 p-4 border-2 border-red-200 rounded-lg hover:bg-red-50 transition-colors"
          >
            <AlertCircle className="w-5 h-5 text-red-600" />
            <div className="text-left">
              <div className="font-semibold text-gray-900">Error</div>
              <div className="text-sm text-gray-600">Show error message</div>
            </div>
          </button>

          <button
            onClick={showWarning}
            className="flex items-center gap-3 p-4 border-2 border-yellow-200 rounded-lg hover:bg-yellow-50 transition-colors"
          >
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <div className="text-left">
              <div className="font-semibold text-gray-900">Warning</div>
              <div className="text-sm text-gray-600">Show warning message</div>
            </div>
          </button>

          <button
            onClick={showInfo}
            className="flex items-center gap-3 p-4 border-2 border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
          >
            <Info className="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <div className="font-semibold text-gray-900">Info</div>
              <div className="text-sm text-gray-600">Show info message</div>
            </div>
          </button>
        </div>
      </div>

      {/* Advanced Examples */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Real-World Examples
        </h2>
        <div className="space-y-3">
          <button
            onClick={showMultiple}
            className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="font-semibold text-gray-900">Multiple Notifications</div>
            <div className="text-sm text-gray-600 mt-1">
              Show 3 notifications in sequence
            </div>
          </button>

          <button
            onClick={simulateTransaction}
            className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="font-semibold text-gray-900">Simulate Transaction</div>
            <div className="text-sm text-gray-600 mt-1">
              Shows processing → success/error flow
            </div>
          </button>

          <button
            onClick={simulateGoalAchievement}
            className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="font-semibold text-gray-900">Goal Achievement</div>
            <div className="text-sm text-gray-600 mt-1">
              Celebrate reaching a savings goal
            </div>
          </button>
        </div>
      </div>

      {/* Management Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Notification Management
        </h2>
        <div className="flex gap-3">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Mark All as Read
          </button>
          <button
            onClick={clearAllNotifications}
            disabled={notifications.length === 0}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Code Example */}
      <div className="bg-gray-900 rounded-lg p-6 text-white">
        <h3 className="text-lg font-semibold mb-3">Usage Example</h3>
        <pre className="text-sm overflow-x-auto">
{`import { useNotifications } from '../contexts/NotificationContext';

function MyComponent() {
  const { addNotification } = useNotifications();

  const handleAction = async () => {
    try {
      // Your logic here
      await someAsyncOperation();
      
      addNotification({
        type: 'success',
        title: 'Success!',
        message: 'Operation completed successfully'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: error.message
      });
    }
  };

  return <button onClick={handleAction}>Do Something</button>;
}`}
        </pre>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2">💡 How to Use</h3>
        <ul className="text-sm text-blue-800 space-y-2">
          <li>• Click any button above to trigger a notification</li>
          <li>• Toast notifications appear in the top-right corner</li>
          <li>• They auto-dismiss after 5 seconds</li>
          <li>• Check the notification bell in the header to see all notifications</li>
          <li>• Click on a notification to mark it as read</li>
        </ul>
      </div>
    </div>
  );
}
