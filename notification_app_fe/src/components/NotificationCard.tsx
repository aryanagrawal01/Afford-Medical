import React, { useEffect } from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Notification } from '../api/notifications';
import { Log } from '../middleware/logger';

interface NotificationCardProps {
  notification: Notification;
  isRead: boolean;
  onView: (id: string) => void;
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'Placement':
      return 'primary'; // Blue
    case 'Result':
      return 'success'; // Green
    case 'Event':
      return 'warning'; // Orange
    default:
      return 'default';
  }
};

const formatTime = (timestamp: string) => {
  try {
    const date = new Date(timestamp);
    const now = new Date();
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 24 && diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    }
    
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' };
    return date.toLocaleDateString('en-US', options);
  } catch (e) {
    return timestamp;
  }
};

const NotificationCard: React.FC<NotificationCardProps> = ({ notification, isRead, onView }) => {
  useEffect(() => {
    Log('frontend', 'debug', 'component', `NotificationCard rendered for ID: ${notification.ID}`);
  }, [notification.ID]);

  const handleMouseEnter = () => {
    if (!isRead) {
      onView(notification.ID);
    }
  };

  return (
    <Card 
      sx={{ 
        mb: 2, 
        borderRadius: 2,
        boxShadow: isRead ? 1 : 3,
        bgcolor: isRead ? 'background.paper' : '#f8f9fa',
        transition: '0.3s',
        borderLeft: isRead ? '4px solid transparent' : '4px solid #1976d2',
        '&:hover': {
          boxShadow: 4,
          transform: 'translateY(-2px)'
        }
      }}
      onMouseEnter={handleMouseEnter}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Chip 
            label={notification.Type} 
            color={getTypeColor(notification.Type) as any} 
            size="small" 
            sx={{ fontWeight: 'bold' }}
          />
          <Typography variant="caption" color="text.secondary">
            {formatTime(notification.Timestamp)}
          </Typography>
        </Box>
        <Typography 
          variant="body1" 
          sx={{ 
            fontWeight: isRead ? 'normal' : 'bold',
            color: isRead ? 'text.secondary' : 'text.primary'
          }}
        >
          {notification.Message}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
