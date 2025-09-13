import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  LinearProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Badge,
} from '@mui/material';
import {
  Event,
  People,
  Store,
  TrendingUp,
  Add,
  Edit,
  Delete,
  Visibility,
  Business,
  Person,
  AdminPanelSettings,
  Notifications,
  Message,
  CalendarToday,
  LocationOn,
} from '@mui/icons-material';
import { fetchEvents } from '../../store/slices/eventSlice';
import boothService from '../../services/boothService';
import sessionService from '../../services/sessionService';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { events, loading } = useSelector((state) => state.events);
  
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalAttendees: 0,
    totalExhibitors: 0,
    totalRevenue: 0,
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, [dispatch]);

  useEffect(() => {
    if (events.length > 0) {
      updateStats();
    }
  }, [events]);

  const loadDashboardData = async () => {
    try {
      // Load events using Redux
      await dispatch(fetchEvents());
      
      // Load additional data
      const boothsResponse = await boothService.getBooths();
      const booths = boothsResponse.data || [];
      
      const sessionsResponse = await sessionService.getSessions();
      const sessions = sessionsResponse.data || [];

      // Mock pending approvals (in a real app, this would come from user registrations)
      setPendingApprovals([
        {
          id: 1,
          name: 'John Smith',
          company: 'TechCorp',
          role: 'exhibitor',
          email: 'john@techcorp.com',
          date: '2024-02-15',
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          company: 'InnovateLab',
          role: 'exhibitor',
          email: 'sarah@innovatelab.com',
          date: '2024-02-14',
        },
      ]);

      // Mock recent activities
      setRecentActivities([
        {
          id: 1,
          action: 'New event created',
          details: events[0]?.title || 'Tech Expo 2024',
          time: '2 hours ago',
          user: 'Admin',
        },
        {
          id: 2,
          action: 'Exhibitor approved',
          details: 'TechCorp - John Smith',
          time: '4 hours ago',
          user: 'Admin',
        },
        {
          id: 3,
          action: 'Booth assigned',
          details: 'Booth A12 to TechCorp',
          time: '6 hours ago',
          user: 'Admin',
        },
      ]);

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const updateStats = () => {
    const totalAttendees = events.reduce((sum, event) => sum + (event.analytics?.totalRegistrations || 0), 0);
    const totalExhibitors = events.reduce((sum, event) => sum + (event.analytics?.totalExhibitors || 0), 0);
    const totalRevenue = events.reduce((sum, event) => {
      // Calculate revenue from event pricing
      const eventRevenue = event.pricing?.exhibitor?.standard || 0;
      return sum + eventRevenue;
    }, 0);

    setStats({
      totalEvents: events.length,
      totalAttendees,
      totalExhibitors,
      totalRevenue,
    });

    // Set recent events (last 3)
    setRecentEvents(events.slice(0, 3).map(event => ({
      id: event.id,
      title: event.title,
      date: new Date(event.startDate).toLocaleDateString(),
      attendees: event.analytics?.totalRegistrations || 0,
      exhibitors: event.analytics?.totalExhibitors || 0,
      status: event.status,
    })));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'upcoming':
        return 'warning';
      case 'completed':
        return 'default';
      default:
        return 'default';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin':
        return <AdminPanelSettings />;
      case 'exhibitor':
        return <Business />;
      case 'attendee':
        return <Person />;
      default:
        return <Person />;
    }
  };

  if (loading) {
    return (
      <Container maxWidth="xl">
        <Box sx={{ py: 4 }}>
          <LinearProgress />
          <Typography variant="h6" sx={{ mt: 2, textAlign: 'center' }}>
            Loading dashboard...
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ color: '#c2185b' }}>
            Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back, {user?.firstName}! Here's what's happening with your events.
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)',
              '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography color="text.secondary" gutterBottom>
                      Total Events
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalEvents}
                    </Typography>
                  </Box>
                  <Event sx={{ fontSize: 40, color: '#c2185b' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)',
              '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography color="text.secondary" gutterBottom>
                      Total Attendees
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalAttendees.toLocaleString()}
                    </Typography>
                  </Box>
                  <People sx={{ fontSize: 40, color: '#c2185b' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)',
              '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography color="text.secondary" gutterBottom>
                      Total Exhibitors
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalExhibitors}
                    </Typography>
                  </Box>
                  <Store sx={{ fontSize: 40, color: '#c2185b' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)',
              '&:hover': { transform: 'translateY(-4px)', transition: 'transform 0.3s' }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography color="text.secondary" gutterBottom>
                      Total Revenue
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      ${stats.totalRevenue.toLocaleString()}
                    </Typography>
                  </Box>
                  <TrendingUp sx={{ fontSize: 40, color: '#c2185b' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Main Content */}
        <Grid container spacing={3}>
          {/* Recent Events */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" component="h2" sx={{ color: '#c2185b' }}>
                  Recent Events
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  sx={{
                    background: 'linear-gradient(45deg, #e91e63 30%, #c2185b 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #c2185b 30%, #ad1457 90%)',
                    },
                  }}
                >
                  Create Event
                </Button>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Event</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Attendees</TableCell>
                      <TableCell>Exhibitors</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentEvents.map((event) => (
                      <TableRow key={event.id}>
                        <TableCell>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {event.title}
                          </Typography>
                        </TableCell>
                        <TableCell>{event.date}</TableCell>
                        <TableCell>{event.attendees}</TableCell>
                        <TableCell>{event.exhibitors}</TableCell>
                        <TableCell>
                          <Chip
                            label={event.status}
                            color={getStatusColor(event.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton size="small" color="primary">
                            <Visibility />
                          </IconButton>
                          <IconButton size="small" color="primary">
                            <Edit />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          {/* Pending Approvals */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" component="h2" sx={{ color: '#c2185b' }}>
                  Pending Approvals
                </Typography>
                <Badge badgeContent={pendingApprovals.length} color="error">
                  <Notifications />
                </Badge>
              </Box>

              <List>
                {pendingApprovals.map((approval) => (
                  <ListItem key={approval.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        {getRoleIcon(approval.role)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={approval.name}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {approval.company} • {approval.email}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Applied: {approval.date}
                          </Typography>
                        </Box>
                      }
                    />
                    <Box>
                      <Button size="small" variant="contained" color="success" sx={{ mr: 1 }}>
                        Approve
                      </Button>
                      <Button size="small" variant="outlined" color="error">
                        Reject
                      </Button>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Recent Activities */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Typography variant="h5" component="h2" sx={{ color: '#c2185b', mb: 3 }}>
                Recent Activities
              </Typography>

              <List>
                {recentActivities.map((activity) => (
                  <ListItem key={activity.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        <AdminPanelSettings />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={activity.action}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {activity.details}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {activity.time} by {activity.user}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminDashboard; 