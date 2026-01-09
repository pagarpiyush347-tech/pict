import React, { useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

interface ToastNotification {
  id: number | string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

interface ToastProps {
  notification: ToastNotification;
  onRemove: (id: string | number) => void;
}

const Toast: React.FC<ToastProps> = ({ notification, onRemove }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleRemove();
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleRemove = () => {
    setIsExiting(true);
    setTimeout(() => {
      onRemove(notification.id);
    }, 300);
  };

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />;
      case 'info':
      default:
        return <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />;
    }
  };

  const getBorderColor = () => {
    switch (notification.type) {
      case 'success':
        return 'border-l-green-500';
      case 'error':
        return 'border-l-red-500';
      case 'warning':
        return 'border-l-yellow-500';
      case 'info':
      default:
        return 'border-l-blue-500';
    }
  };

  const truncateMessage = (message: string, maxLength: number = 80) => {
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + '...';
  };

  return (
    <div
      className={`
        w-full max-w-sm bg-white dark:bg-gray-800 shadow-lg pointer-events-auto 
        border border-gray-200 dark:border-gray-700 border-l-4 ${getBorderColor()} rounded-lg
        transform transition-all duration-300 ease-in-out
        ${isVisible && !isExiting ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-full opacity-0 scale-95'}
      `}
      style={{ maxWidth: '24rem', width: '100%' }}
    >
      <div className="p-3 sm:p-4 w-full">
        <div className="flex items-start gap-2 w-full">
          <div className="mt-0.5 flex-shrink-0">
            {getIcon()}
          </div>
          
          <div className="flex-1 min-w-0 pr-1" style={{ maxWidth: 'calc(100% - 60px)' }}>
            <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight line-clamp-1 overflow-hidden text-ellipsis whitespace-nowrap">
              {notification.title}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3 overflow-hidden break-words" style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {notification.message}
            </p>
          </div>
          
          <button
            className="flex-shrink-0 p-1 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            onClick={handleRemove}
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toast;
