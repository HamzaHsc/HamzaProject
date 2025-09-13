import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, CircularProgress } from '@mui/material';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect based on user role
    if (user) {
      switch (user.role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'exhibitor':
          navigate('/exhibitor');
          break;
        case 'attendee':
          navigate('/attendee');
          break;
        default:
          navigate('/events');
      }
    }
  }, [user, navigate]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
      }}
    >
      <CircularProgress />
      <Typography variant="h6" sx={{ mt: 2 }}>
        Loading dashboard...
      </Typography>
    </Box>
  );
};

export default Dashboard; 