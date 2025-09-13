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
  Event,
  People,
  TrendingUp,
  Add,
  Edit,
  Visibility,
  Business,
  Message,
  CalendarToday,
  LocationOn,
  Bookmark,
  Schedule,
  Notifications,
  Star,
  Search,
} from '@mui/icons-material';

const AttendeeDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({
    totalEvents: 8,
    totalSessions: 15,
    totalExhibitors: 45,
    totalBookmarks: 12,
  });

  const [mySessions, setMySessions] = useState([
    {
      id: 1,
      title: 'Future of AI in Business',
      event: 'Tech Expo 2024',
      speaker: 'Dr. Sarah Johnson',
      date: '2024-03-15',
      time: '10:00 AM',
      duration: '60 min',
      location: 'Main Hall A',
      status: 'confirmed',
    },
    {
      id: 2,
      title: 'Digital Marketing Strategies',
      event: 'Business Summit',
      speaker: 'Mike Chen',
      date: '2024-04-20',
      time: '2:00 PM',
      duration: '45 min',
      location: 'Conference Room B',
      status: 'confirmed',
    },
    {
      id: 3,
      title: 'Startup Funding Workshop',
      event: 'Innovation Conference',
      speaker: 'Lisa Rodriguez',
      date: '2024-05-10',
      time: '11:30 AM',
      duration: '90 min',
      location: 'Workshop Room C',
      status: 'pending',
    },
  ]);

  const [upcomingEvents, setUpcomingEvents] = useState([
    {
      id: 1,
      title: 'Tech Expo 2024',
      date: '2024-03-15',
      location: 'Convention Center',
      exhibitors: 25,
      sessions: 8,
      status: 'registered',
    },
    {
      id: 2,
      title: 'Business Summit',
      date: '2024-04-20',
      location: 'Tech Hub',
      exhibitors: 18,
      sessions: 6,
      status: 'registered',
    },
    {
      id: 3,
      title: 'Innovation Conference',
      date: '2024-05-10',
      location: 'Innovation Center',
      exhibitors: 15,
      sessions: 4,
      status: 'interested',
    },
  ]);

  const [bookmarkedExhibitors, setBookmarkedExhibitors] = useState([
    {
      id: 1,
      name: 'TechCorp',
      booth: 'A12',
      category: 'Technology',
      description: 'Leading AI solutions provider',
      rating: 4.5,
      status: 'active',
    },
    {
      id: 2,
      name: 'InnovateLab',
      booth: 'B08',
      category: 'Innovation',
      description: 'Cutting-edge research and development',
      rating: 4.8,
      status: 'active',
    },
    {
      id: 3,
      name: 'StartupXYZ',
      booth: 'C15',
      category: 'Startup',
      description: 'Revolutionary mobile applications',
      rating: 4.2,
      status: 'upcoming',
    },
  ]);

  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      action: 'Session booked',
      details: 'Future of AI in Business - Tech Expo 2024',
      time: '2 hours ago',
    },
    {
      id: 2,
      action: 'Exhibitor bookmarked',
      details: 'TechCorp added to favorites',
      time: '4 hours ago',
    },
    {
      id: 3,
      action: 'Event registered',
      details: 'Business Summit registration confirmed',
      time: '1 day ago',
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'registered':
        return 'success';
      case 'interested':
        return 'info';
      case 'active':
        return 'success';
      case 'upcoming':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getSessionIcon = (category) => {
    switch (category) {
      case 'Technology':
        return <TrendingUp />;
      case 'Innovation':
        return <Star />;
      case 'Startup':
        return <Business />;
      default:
        return <Event />;
    }
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ color: '#c2185b' }}>
            Attendee Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back, {user?.firstName}! Discover events and manage your schedule.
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
                      My Sessions
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalSessions}
                    </Typography>
                  </Box>
                  <Schedule sx={{ fontSize: 40, color: '#c2185b' }} />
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
                      Exhibitors Met
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalExhibitors}
                    </Typography>
                  </Box>
                  <Business sx={{ fontSize: 40, color: '#c2185b' }} />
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
                      Bookmarks
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ color: '#c2185b' }}>
                      {stats.totalBookmarks}
                    </Typography>
                  </Box>
                  <Bookmark sx={{ fontSize: 40, color: '#c2185b' }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Main Content */}
        <Grid container spacing={3}>
          {/* My Sessions */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" component="h2" sx={{ color: '#c2185b' }}>
                  My Sessions
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Search />}
                  sx={{
                    background: 'linear-gradient(45deg, #e91e63 30%, #c2185b 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #c2185b 30%, #ad1457 90%)',
                    },
                  }}
                >
                  Browse Sessions
                </Button>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Session</TableCell>
                      <TableCell>Event</TableCell>
                      <TableCell>Speaker</TableCell>
                      <TableCell>Date & Time</TableCell>
                      <TableCell>Location</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mySessions.map((session) => (
                      <TableRow key={session.id}>
                        <TableCell>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {session.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {session.duration}
                          </Typography>
                        </TableCell>
                        <TableCell>{session.event}</TableCell>
                        <TableCell>{session.speaker}</TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {session.date}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {session.time}
                          </Typography>
                        </TableCell>
                        <TableCell>{session.location}</TableCell>
                        <TableCell>
                          <Chip
                            label={session.status}
                            color={getStatusColor(session.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton size="small" color="primary">
                            <Visibility />
                          </IconButton>
                          <IconButton size="small" color="primary">
                            <CalendarToday />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <Edit />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          {/* Upcoming Events */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" component="h2" sx={{ color: '#c2185b' }}>
                  Upcoming Events
                </Typography>
                <Badge badgeContent={upcomingEvents.length} color="error">
                  <Notifications />
                </Badge>
              </Box>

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
                            {event.exhibitors} exhibitors • {event.sessions} sessions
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

          {/* Bookmarked Exhibitors */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Typography variant="h5" component="h2" sx={{ color: '#c2185b', mb: 3 }}>
                Bookmarked Exhibitors
              </Typography>

              <List>
                {bookmarkedExhibitors.map((exhibitor) => (
                  <ListItem key={exhibitor.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        {getSessionIcon(exhibitor.category)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={exhibitor.name}
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {exhibitor.description}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Booth: {exhibitor.booth} • Rating: {exhibitor.rating}/5
                          </Typography>
                        </Box>
                      }
                    />
                    <Box>
                      <Chip
                        label={exhibitor.status}
                        color={getStatusColor(exhibitor.status)}
                        size="small"
                        sx={{ mr: 1 }}
                      />
                      <IconButton size="small" color="primary">
                        <Message />
                      </IconButton>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Recent Activities */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
              <Typography variant="h5" component="h2" sx={{ color: '#c2185b', mb: 3 }}>
                Recent Activities
              </Typography>

              <List>
                {recentActivities.map((activity) => (
                  <ListItem key={activity.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        <Event />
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
                            {activity.time}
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

export default AttendeeDashboard; 