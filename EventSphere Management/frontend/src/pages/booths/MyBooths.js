import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const MyBooths = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          My Booths
        </Typography>
        <Typography variant="body1">
          My booths page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default MyBooths; 