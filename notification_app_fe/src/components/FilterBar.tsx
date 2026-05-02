import React from 'react';
import { ToggleButtonGroup, ToggleButton, Box } from '@mui/material';

interface FilterBarProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ currentFilter, onFilterChange }) => {
  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    newFilter: string | null,
  ) => {
    if (newFilter !== null) {
      onFilterChange(newFilter);
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
      <ToggleButtonGroup
        color="primary"
        value={currentFilter}
        exclusive
        onChange={handleChange}
        aria-label="Notification Type Filter"
        size="small"
        sx={{
          bgcolor: 'background.paper',
          '& .MuiToggleButton-root': {
            px: 3,
            textTransform: 'none',
            fontWeight: 'medium'
          }
        }}
      >
        <ToggleButton value="All">All</ToggleButton>
        <ToggleButton value="Placement">Placement</ToggleButton>
        <ToggleButton value="Result">Result</ToggleButton>
        <ToggleButton value="Event">Event</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default FilterBar;
