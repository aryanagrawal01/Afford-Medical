import React, { useState, useEffect } from 'react';
import { Typography, Box, CircularProgress, Alert } from '@mui/material';
import FilterBar from '../components/FilterBar';
import NotificationCard from '../components/NotificationCard';
import { useNotifications } from '../hooks/useNotifications';
import { Log } from '../middleware/logger';

const AllNotifications: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const { notifications, loading, error, markAsRead, isRead } = useNotifications(filter);

  useEffect(() => {
    Log('frontend', 'info', 'page', 'AllNotifications page mounted');
  }, []);

  const handleFilterChange = (newFilter: string) => {
    Log('frontend', 'info', 'page', `Filter changed to: ${newFilter} on AllNotifications page`);
    setFilter(newFilter);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        All Notifications
      </Typography>
      
      <FilterBar currentFilter={filter} onFilterChange={handleFilterChange} />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No notifications found.</Alert>
      )}

      {!loading && !error && notifications.map((notification) => (
        <NotificationCard 
          key={notification.ID} 
          notification={notification} 
          isRead={isRead(notification.ID)}
          onView={markAsRead}
        />
      ))}
    </Box>
  );
};

export default AllNotifications;
