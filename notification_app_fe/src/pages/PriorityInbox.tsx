import React, { useState, useEffect, useMemo } from 'react';
import { Typography, Box, CircularProgress, Alert, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent } from '@mui/material';
import FilterBar from '../components/FilterBar';
import NotificationCard from '../components/NotificationCard';
import { useNotifications } from '../hooks/useNotifications';
import { prioritySort } from '../utils/prioritySort';
import { Log } from '../middleware/logger';

const PriorityInbox: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [limit, setLimit] = useState(10);
  const { notifications, loading, error, markAsRead, isRead } = useNotifications(filter);

  useEffect(() => {
    Log('frontend', 'info', 'page', `Priority inbox opened, limit set to: ${limit}`);
  }, [limit]);

  const handleFilterChange = (newFilter: string) => {
    Log('frontend', 'info', 'page', `Filter changed to: ${newFilter} on PriorityInbox page`);
    setFilter(newFilter);
  };

  const handleLimitChange = (event: SelectChangeEvent<number>) => {
    const newLimit = Number(event.target.value);
    Log('frontend', 'info', 'page', `Priority limit changed to: ${newLimit}`);
    setLimit(newLimit);
  };

  const prioritizedNotifications = useMemo(() => {
    if (!notifications.length) return [];
    return prioritySort(notifications, limit);
  }, [notifications, limit]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Priority Inbox
        </Typography>
        
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel id="limit-select-label">Show Top</InputLabel>
          <Select
            labelId="limit-select-label"
            id="limit-select"
            value={limit}
            label="Show Top"
            onChange={handleLimitChange}
          >
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
            <MenuItem value={20}>20</MenuItem>
          </Select>
        </FormControl>
      </Box>
      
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

      {!loading && !error && prioritizedNotifications.length === 0 && (
        <Alert severity="info">No priority notifications found.</Alert>
      )}

      {!loading && !error && prioritizedNotifications.map((notification) => (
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

export default PriorityInbox;
