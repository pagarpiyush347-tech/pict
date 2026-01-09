import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase, Notification as DbNotification } from '../lib/supabase';
import { useAuth } from './AuthContext';

interface Notification {
  id: number | string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp?: Date;
  read?: boolean;
  user_id?: string;
}

interface NotificationContextType {
  notifications: (DbNotification | Notification)[];
  toastNotifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read' | 'user_id'>) => Promise<void>;
  markAsRead: (id: string | number) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  removeNotification: (id: string | number) => Promise<void>;
  removeToastNotification: (id: string | number) => void;
  clearAllNotifications: () => Promise<void>;
  loadNotifications: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<(DbNotification | Notification)[]>([]);
  const [toastNotifications, setToastNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (user?.id) {
      loadNotifications();
    } else {
      setNotifications([]);
    }
  }, [user]);

  const loadNotifications = async () => {
    if (!user?.id || !supabase) return;

    try {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Error loading notifications:', error);
        return;
      }

      setNotifications(data || []);
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  const addNotification = async (notification: Omit<Notification, 'id' | 'timestamp' | 'read' | 'user_id'>) => {
    const newNotification: Notification = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      read: false,
      user_id: user?.id,
      ...notification,
      title: String(notification.title || 'Notification').substring(0, 100),
      message: String(notification.message || '').substring(0, 250)
    };

    // Add to toast notifications for temporary display
    setToastNotifications(prev => [newNotification, ...prev]);
    
    // Auto-remove toast after 5 seconds
    setTimeout(() => {
      setToastNotifications(prev => prev.filter(n => n.id !== newNotification.id));
    }, 5000);

    // Save to database if user is logged in and supabase is configured
    if (user?.id && supabase) {
      try {
        const { data, error } = await supabase
          .from('notifications')
          .insert([{
            user_id: user.id,
            type: newNotification.type || 'info',
            title: newNotification.title,
            message: newNotification.message,
            read: false
          }])
          .select()
          .single();

        if (!error && data) {
          setNotifications(prev => [data, ...prev.slice(0, 49)]);
        } else {
          setNotifications(prev => [newNotification, ...prev.slice(0, 49)]);
        }
      } catch (error) {
        console.error('Error saving notification:', error);
        // Still add to local state even if database save fails
        setNotifications(prev => [newNotification, ...prev.slice(0, 49)]);
      }
    } else {
      // If no user or no supabase, just add to local state
      setNotifications(prev => [newNotification, ...prev.slice(0, 49)]);
    }
  };

  const markAsRead = async (id: string | number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );

    if (user?.id && supabase && typeof id === 'string') {
      try {
        await supabase
          .from('notifications')
          .update({ read: true, updated_at: new Date().toISOString() })
          .eq('id', id)
          .eq('user_id', user.id);
      } catch (error) {
        console.error('Error marking notification as read:', error);
      }
    }
  };

  const markAllAsRead = async () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );

    if (user?.id && supabase) {
      try {
        await supabase
          .from('notifications')
          .update({ read: true, updated_at: new Date().toISOString() })
          .eq('user_id', user.id)
          .eq('read', false);
      } catch (error) {
        console.error('Error marking all notifications as read:', error);
      }
    }
  };

  const removeNotification = async (id: string | number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));

    if (user?.id && supabase && typeof id === 'string') {
      try {
        await supabase
          .from('notifications')
          .delete()
          .eq('id', id)
          .eq('user_id', user.id);
      } catch (error) {
        console.error('Error removing notification:', error);
      }
    }
  };

  const clearAllNotifications = async () => {
    setNotifications([]);

    if (user?.id && supabase) {
      try {
        await supabase
          .from('notifications')
          .delete()
          .eq('user_id', user.id);
      } catch (error) {
        console.error('Error clearing all notifications:', error);
      }
    }
  };

  const removeToastNotification = (id: string | number) => {
    setToastNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{
      notifications,
      toastNotifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      removeNotification,
      removeToastNotification,
      clearAllNotifications,
      loadNotifications
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
