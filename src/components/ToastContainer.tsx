import React from 'react';
import { useNotifications } from '../contexts/NotificationContext';
import Toast from './Toast';

const ToastContainer: React.FC = () => {
  const { toastNotifications, removeToastNotification } = useNotifications();

  if (toastNotifications.length === 0) return null;

  return (
    <>
      {/* Desktop positioning */}
      <div className="hidden sm:block fixed top-4 right-4 z-50 space-y-2 pointer-events-none" style={{ maxWidth: '24rem', width: '100%' }}>
        {toastNotifications.slice(0, 5).map((notification) => (
          <Toast
            key={notification.id}
            notification={notification}
            onRemove={removeToastNotification}
          />
        ))}
      </div>

      {/* Mobile positioning */}
      <div className="sm:hidden fixed top-4 left-4 right-4 z-50 space-y-2 pointer-events-none" style={{ maxWidth: 'calc(100vw - 2rem)' }}>
        {toastNotifications.slice(0, 3).map((notification) => (
          <Toast
            key={notification.id}
            notification={notification}
            onRemove={removeToastNotification}
          />
        ))}
      </div>
    </>
  );
};

export default ToastContainer;
