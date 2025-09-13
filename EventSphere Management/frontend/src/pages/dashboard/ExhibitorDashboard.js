import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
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
  Divider,
} from '@mui/material';
import {
  Store,
  People,
  TrendingUp,
  Add,
  Edit,
  Visibility,
  Business,
  Event,
  Message,
  CalendarToday,
  LocationOn,
  AttachMoney,
  Analytics,
  Inventory,
  Schedule,
} from '@mui/icons-material';

const ExhibitorDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({
    totalBooths: 3,
    totalVisitors: 245,
    totalLeads: 18,
    totalRevenue: 12500,
  });

  const [myBooths, setMyBooths] = useState([
    {
      id: 1,
      event: 'Tech Expo 2024',
      boothNumber: 'A12',
      size: '10x10',
      status: 'active',
      visitors: 85,
      leads: 12,
      revenue: 4500,
    },
    {
      id: 2,
      event: 'Business Summit',
      boothNumber: 'B08',
      size: '8x8',
      status: 'upcoming',
      visitors: 0,
      leads: 0,
      revenue: 0,
    },
    {
      id: 3,
      event: 'Innovation Conference',
      boothNumber: 'C15',
      size: '12x12',
      status: 'upcoming',
      visitors: 0,
      leads: 0,
      revenue: 0,
    },
  ]);

  const [recentLeads, setRecentLeads] = useState([
    {
      id: 1,
      name: 'John Smith',
      company: 'TechCorp',
      email: 'john@techcorp.com',
      phone: '+1-555-0123',
      interest: 'Product Demo',
      date: '2024-02-15',
      status: 'new',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      company: 'InnovateLab',
      email: 'sarah@innovatelab.com',
      phone: '+1-555-0456',
      interest: 'Pricing Information',
      date: '2024-02-14',
      status: 'contacted',
    },
    {
      id: 3,
      name: 'Mike Davis',
      company: 'StartupXYZ',
      email: 'mike@startupxyz.com',
      phone: '+1-555-0789',
      interest: 'Partnership',
      date: '2024-02-13',
      status: 'qualified',
    },
  ]);

  const [upcomingEvents, setUpcomingEvents] = useState([
    {
      id: 1,
      title: 'Business Summit',
      date: '2024-04-20',
      location: 'Convention Center',
      booth: 'B08',
      status: 'confirmed',
    },
    {
      id: 2,
      title: 'Innovation Conference',
      date: '2024-05-10',
      location: 'Tech Hub',
      booth: 'C15',
      status: 'pending',
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'upcoming':
        return 'warning';
      case 'completed':
        return 'default';
      case 'new':
        return 'info';
      case 'contacted':
        return 'warning';
      case 'qualified':
        return 'success';
      case 'confirmed':
        return 'success';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getLeadStatusIcon = (status) => {
    switch (status) {
      case 'new':
        return <Add />;
      case 'contacted':
        return <Message />;
      case 'qualified':
        return <TrendingUp />;
      default:
        return <Add />;
    }
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ color: '#c2185b' }}>
            Exhibitor Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back, {user?.firstName}! Manage your booths and track your success.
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
                      Total Booths
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalBooths}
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
                      Total Visitors
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalVisitors}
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
                      Total Leads
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalLeads}
                    </Typography>
                  </Box>
                  <TrendingUp sx={{ fontSize: 40, color: '#c2185b' }} />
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
                  <AttachMoney sx={{ fontSize: 40, color: '#c2185b' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Main Content */}
        <Grid container spacing={3}>
          {/* My Booths */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" component="h2" sx={{ color: '#c2185b' }}>
                  My Booths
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
                  Book New Booth
                </Button>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Event</TableCell>
                      <TableCell>Booth</TableCell>
                      <TableCell>Size</TableCell>
                      <TableCell>Visitors</TableCell>
                      <TableCell>Leads</TableCell>
                      <TableCell>Revenue</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {myBooths.map((booth) => (
                      <TableRow key={booth.id}>
                        <TableCell>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {booth.event}
                          </Typography>
                        </TableCell>
                        <TableCell>{booth.boothNumber}</TableCell>
                        <TableCell>{booth.size}</TableCell>
                        <TableCell>{booth.visitors}</TableCell>
                        <TableCell>{booth.leads}</TableCell>
                        <TableCell>${booth.revenue.toLocaleString()}</TableCell>
                        <TableCell>
                          <Chip
                            label={booth.status}
                            color={getStatusColor(booth.status)}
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
                          <IconButton size="small" color="primary">
                            <Analytics />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          {/* Recent Leads */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" component="h2" sx={{ color: '#c2185b' }}>
                  Recent Leads
                </Typography>
                <Badge badgeContent={recentLeads.length} color="error">
                  <Message />
                </Badge>
              </Box>

              <List>
                {recentLeads.map((lead) => (
                  <ListItem key={lead.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        {getLeadStatusIcon(lead.status)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={lead.name}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {lead.company} • {lead.interest}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {lead.email} • {lead.date}
                          </Typography>
                        </Box>
                      }
                    />
                    <Chip
                      label={lead.status}
                      color={getStatusColor(lead.status)}
                      size="small"
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Upcoming Events */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Typography variant="h5" component="h2" sx={{ color: '#c2185b', mb: 3 }}>
                Upcoming Events
              </Typography>

              <List>
                {upcomingEvents.map((event) => (
                  <ListItem key={event.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        <Event />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={event.title}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            <CalendarToday sx={{ fontSize: 14, mr: 0.5 }} />
                            {event.date} • <LocationOn sx={{ fontSize: 14, mr: 0.5 }} />
                            {event.location}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Booth: {event.booth}
                          </Typography>
                        </Box>
                      }
                    />
                    <Chip
                      label={event.status}
                      color={getStatusColor(event.status)}
                      size="small"
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Typography variant="h5" component="h2" sx={{ color: '#c2185b', mb: 3 }}>
                Quick Actions
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Add />}
                    sx={{
                      mb: 2,
                      background: 'linear-gradient(45deg, #e91e63 30%, #c2185b 90%)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #c2185b 30%, #ad1457 90%)',
                      },
                    }}
                  >
                    Book New Booth
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Edit />}
                    sx={{ mb: 2, borderColor: '#c2185b', color: '#c2185b' }}
                  >
                    Update Profile
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Analytics />}
                    sx={{ mb: 2, borderColor: '#c2185b', color: '#c2185b' }}
                  >
                    View Analytics
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Message />}
                    sx={{ mb: 2, borderColor: '#c2185b', color: '#c2185b' }}
                  >
                    Contact Support
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default ExhibitorDashboard; 