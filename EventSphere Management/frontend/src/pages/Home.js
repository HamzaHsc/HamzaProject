import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Paper,
} from '@mui/material';
import {
  Event,
  Store,
  People,
  Analytics,
  Message,
  Schedule,
  LocationOn,
  Security,
} from '@mui/icons-material';

const Home = () => {
  const features = [
    {
      icon: <Event sx={{ fontSize: 40 }} />,
      title: 'Event Management',
      description: 'Create, manage, and organize large-scale expos and trade shows with ease.',
    },
    {
      icon: <Store sx={{ fontSize: 40 }} />,
      title: 'Booth Management',
      description: 'Digital floor plans with booth allocation and exhibitor management.',
    },
    {
      icon: <People sx={{ fontSize: 40 }} />,
      title: 'Attendee Engagement',
      description: 'Connect attendees with exhibitors and manage session registrations.',
    },
    {
      icon: <Analytics sx={{ fontSize: 40 }} />,
      title: 'Real-time Analytics',
      description: 'Track booth traffic, session engagement, and attendee activity.',
    },
    {
      icon: <Message sx={{ fontSize: 40 }} />,
      title: 'Communication',
      description: 'Built-in messaging system for organizers, exhibitors, and attendees.',
    },
    {
      icon: <Schedule sx={{ fontSize: 40 }} />,
      title: 'Schedule Management',
      description: 'Manage sessions, workshops, and speaker schedules efficiently.',
    },
  ];

  const userTypes = [
    {
      title: 'Organizers',
      description: 'Create and manage events, approve exhibitors, and track analytics.',
      color: 'primary',
    },
    {
      title: 'Exhibitors',
      description: 'Register for booths, manage company profiles, and connect with attendees.',
      color: 'secondary',
    },
    {
      title: 'Attendees',
      description: 'Browse events, register for sessions, and network with exhibitors.',
      color: 'success',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Paper
        sx={{
          position: 'relative',
          backgroundColor: 'grey.800',
          color: '#fff',
          mb: 4,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundImage: 'url(https://source.unsplash.com/random?event)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            left: 0,
            backgroundColor: 'rgba(0,0,0,.3)',
          }}
        />
        <Grid container>
          <Grid item md={6}>
            <Box
              sx={{
                position: 'relative',
                p: { xs: 3, md: 6 },
                pr: { md: 0 },
              }}
            >
              <Typography variant="h2" color="inherit" gutterBottom>
                EventSphere Management
              </Typography>
              <Typography variant="h5" color="inherit" paragraph>
                The complete digital platform for managing large-scale expos and trade shows.
                Connect organizers, exhibitors, and attendees seamlessly.
              </Typography>
              <Box sx={{ mt: 4 }}>
                <Button
                  variant="contained"
                  size="large"
                  component={RouterLink}
                  to="/register"
                  sx={{ mr: 2 }}
                >
                  Get Started
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component={RouterLink}
                  to="/events"
                  sx={{ color: 'white', borderColor: 'white' }}
                >
                  Browse Events
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ mb: 6 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom>
          Features
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" paragraph>
          Everything you need to manage successful events
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Box sx={{ color: 'primary.main', mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography gutterBottom variant="h5" component="h3">
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* User Types Section */}
      <Box sx={{ bgcolor: 'grey.100', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" align="center" gutterBottom>
            For Every User Type
          </Typography>
          <Typography variant="h6" align="center" color="text.secondary" paragraph>
            Tailored experiences for different roles
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {userTypes.map((userType, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography gutterBottom variant="h5" component="h3">
                      {userType.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {userType.description}
                    </Typography>
                    <CardActions sx={{ justifyContent: 'center' }}>
                      <Button
                        variant="contained"
                        color={userType.color}
                        component={RouterLink}
                        to="/register"
                      >
                        Register as {userType.title.slice(0, -1)}
                      </Button>
                    </CardActions>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
        <Typography variant="h3" component="h2" gutterBottom>
          Ready to Get Started?
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Join thousands of organizers, exhibitors, and attendees who trust EventSphere
          for their event management needs.
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/register"
            sx={{ mr: 2 }}
          >
            Create Account
          </Button>
          <Button
            variant="outlined"
            size="large"
            component={RouterLink}
            to="/login"
          >
            Sign In
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Home; 