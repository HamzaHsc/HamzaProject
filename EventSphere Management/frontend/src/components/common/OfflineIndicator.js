import React from 'react';
import { Chip, Box } from '@mui/material';
import { WifiOff } from '@mui/icons-material';

const OfflineIndicator = () => {
  return (
    <Box sx={{ position: 'fixed', top: 20, left: 20, zIndex: 9999 }}>
      <Chip 
        icon={<WifiOff />}
        label="Offline Mode"
        size="small"
        color="info"
        variant="outlined"
        sx={{ 
          backgroundColor: 'rgba(25, 118, 210, 0.1)',
          border: '1px solid rgba(25, 118, 210, 0.3)',
          fontSize: '0.75rem',
          height: '24px'
        }}
      />
    </Box>
  );
};

export default OfflineIndicator; 