import axios from 'axios';
import { Log } from '../middleware/logger';

export interface Notification {
  ID: string;
  Type: 'Placement' | 'Result' | 'Event';
  Message: string;
  Timestamp: string;
}

export interface NotificationsResponse {
  notifications: Notification[];
}

const API_URL = '/api/notifications';

export const fetchNotifications = async (typeFilter?: string): Promise<Notification[]> => {
  const token = import.meta.env.VITE_ACCESS_TOKEN;

  Log('frontend', 'info', 'api', `Fetching notifications from server. Filter: ${typeFilter || 'none'}`);

  try {
    const params: Record<string, string> = {};
    if (typeFilter && typeFilter !== 'All') {
      params.notification_type = typeFilter;
    }

    const response = await axios.get<NotificationsResponse>(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params
    });

    Log('frontend', 'info', 'api', `Successfully fetched ${response.data.notifications?.length || 0} notifications`);
    
    // Safety check, depending on actual API response structure
    if (response.data && response.data.notifications) {
      return response.data.notifications;
    } else if (Array.isArray(response.data)) {
        return response.data;
    }
    return [];
  } catch (error: any) {
    Log('frontend', 'error', 'api', `Failed to fetch notifications: ${error.message}`);
    throw error;
  }
};
