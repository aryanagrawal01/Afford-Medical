import { useState, useEffect, useCallback } from 'react';
import { Notification, fetchNotifications } from '../api/notifications';
import { Log } from '../middleware/logger';

export const useNotifications = (typeFilter: string = 'All') => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      Log('frontend', 'info', 'hook', `Fetching notifications for hook, filter: ${typeFilter}`);
      const data = await fetchNotifications(typeFilter);
      
      if (data.length === 0) {
        Log('frontend', 'warn', 'state', 'No notifications found after filtering');
      }
      
      setNotifications(data);
    } catch (err: any) {
      Log('frontend', 'error', 'hook', `useNotifications hook error: ${err.message}`);
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, [typeFilter]);

  useEffect(() => {
    Log('frontend', 'info', 'hook', 'useNotifications hook initialized');
    loadNotifications();
  }, [loadNotifications]);

  const markAsRead = (id: string) => {
    try {
      const readSet = new Set(JSON.parse(localStorage.getItem('readNotifications') || '[]'));
      readSet.add(id);
      localStorage.setItem('readNotifications', JSON.stringify(Array.from(readSet)));
      
      // Force a re-render by creating a new reference to trigger the card to update
      setNotifications([...notifications]);
    } catch (e) {
      Log('frontend', 'error', 'state', 'Failed to update localStorage for read status');
    }
  };

  const isRead = (id: string): boolean => {
    try {
      const readSet = new Set(JSON.parse(localStorage.getItem('readNotifications') || '[]'));
      return readSet.has(id);
    } catch (e) {
      return false;
    }
  };

  return { notifications, loading, error, refetch: loadNotifications, markAsRead, isRead };
};
