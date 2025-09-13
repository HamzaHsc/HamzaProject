import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Chip,
  Paper,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Rating,
  IconButton,
  Badge,
  Alert,
  Skeleton,
} from '@mui/material';
import {
  Event,
  LocationOn,
  CalendarToday,
  People,
  Business,
  Schedule,
  Bookmark,
  Share,
  Edit,
  Delete,
  Add,
  Star,
  Visibility,
  Message,
} from '@mui/icons-material';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [booths, setBooths] = useState([]);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockEvent = {
        id: id,
        title: 'Tech Expo 2024',
        description: 'The largest technology exhibition featuring cutting-edge innovations, networking opportunities, and industry insights. Join us for three days of immersive tech experiences.',
        theme: 'Innovation & Technology',
        startDate: '2024-03-15',
        endDate: '2024-03-17',
        location: 'Convention Center, Downtown',
        address: '123 Tech Street, Innovation City, IC 12345',
        organizer: {
          firstName: 'John',
          lastName: 'Smith',
          email: 'john@techexpo.com'
        },
        status: 'active',
        capacity: 1000,
        registeredAttendees: 450,
        exhibitors: 25,
        sessions: 12,
        categories: ['Technology', 'Innovation', 'Startups'],
        tags: ['AI', 'Machine Learning', 'IoT', 'Blockchain'],
        images: [
          'https://via.placeholder.com/800x400/ff69b4/ffffff?text=Tech+Expo+2024',
          'https://via.placeholder.com/400x300/ff69b4/ffffff?text=Exhibition+Hall',
          'https://via.placeholder.com/400x300/ff69b4/ffffff?text=Conference+Room'
        ],
        pricing: {
          earlyBird: 299,
          regular: 399,
          onSite: 499
        },
        features: [
          'Access to all exhibition halls',
          'Conference sessions',
          'Networking events',
          'Lunch included',
          'Digital materials',
          'Certificate of attendance'
        ]
      };

      const mockSessions = [
        {
          id: 1,
          title: 'Future of AI in Business',
          speaker: 'Dr. Sarah Johnson',
          startTime: '2024-03-15T10:00:00',
          endTime: '2024-03-15T11:00:00',
          location: 'Main Hall A',
          category: 'Technology',
          capacity: 200,
          registered: 150,
          description: 'Explore how artificial intelligence is transforming business operations and creating new opportunities.'
        },
        {
          id: 2,
          title: 'Digital Marketing Strategies',
          speaker: 'Mike Chen',
          startTime: '2024-03-15T14:00:00',
          endTime: '2024-03-15T15:30:00',
          location: 'Conference Room B',
          category: 'Marketing',
          capacity: 150,
          registered: 120,
          description: 'Learn the latest digital marketing strategies and tools to grow your business.'
        },
        {
          id: 3,
          title: 'Startup Funding Workshop',
          speaker: 'Lisa Rodriguez',
          startTime: '2024-03-16T11:30:00',
          endTime: '2024-03-16T13:00:00',
          location: 'Workshop Room C',
          category: 'Business',
          capacity: 100,
          registered: 85,
          description: 'Everything you need to know about securing funding for your startup.'
        }
      ];

      const mockBooths = [
        {
          id: 1,
          boothNumber: 'A12',
          size: '10x10',
          price: 2500,
          status: 'assigned',
          exhibitor: {
            name: 'TechCorp',
            description: 'Leading AI solutions provider',
            category: 'Technology'
          }
        },
        {
          id: 2,
          boothNumber: 'B08',
          size: '8x8',
          price: 1800,
          status: 'available',
          exhibitor: null
        },
        {
          id: 3,
          boothNumber: 'C15',
          size: '12x12',
          price: 3500,
          status: 'assigned',
          exhibitor: {
            name: 'InnovateLab',
            description: 'Cutting-edge research and development',
            category: 'Innovation'
          }
        }
      ];

      setEvent(mockEvent);
      setSessions(mockSessions);
      setBooths(mockBooths);
      setIsRegistered(mockEvent.registeredAttendees > 400); // Simulate registration status
    } catch (error) {
      console.error('Error fetching event details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleRegister = () => {
    // Handle registration logic
    setIsRegistered(true);
  };

  const handleUnregister = () => {
    // Handle unregistration logic
    setIsRegistered(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <LoadingSpinner message="Loading event details..." />;
  }

  if (!event) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error" sx={{ mt: 4 }}>
          Event not found
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Event Header */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Typography variant="h3" component="h1" gutterBottom sx={{ color: '#c2185b' }}>
                {event.title}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {event.theme}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Chip
                  icon={<CalendarToday />}
                  label={formatDate(event.startDate)}
                  variant="outlined"
                  color="primary"
                />
                <Chip
                  icon={<LocationOn />}
                  label={event.location}
                  variant="outlined"
                  color="primary"
                />
                <Chip
                  icon={<People />}
                  label={`${event.registeredAttendees}/${event.capacity} registered`}
                  variant="outlined"
                  color="primary"
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Event Status
                  </Typography>
                  <Chip
                    label={event.status}
                    color={event.status === 'active' ? 'success' : 'warning'}
                    sx={{ mb: 2 }}
                  />
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Organized by {event.organizer.firstName} {event.organizer.lastName}
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    {isRegistered ? (
                      <Button
                        variant="outlined"
                        color="error"
                        fullWidth
                        onClick={handleUnregister}
                      >
                        Unregister
                      </Button>
                    ) : (
                      <Button
                        variant="contained"
                        fullWidth
                        onClick={handleRegister}
                        sx={{
                          background: 'linear-gradient(45deg, #e91e63 30%, #c2185b 90%)',
                          '&:hover': {
                            background: 'linear-gradient(45deg, #c2185b 30%, #ad1457 90%)',
                          },
                        }}
                      >
                        Register Now
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Event Images */}
        <Box sx={{ mb: 4 }}>
          <img
            src={event.images[0]}
            alt={event.title}
            style={{
              width: '100%',
              height: '400px',
              objectFit: 'cover',
              borderRadius: '12px'
            }}
          />
        </Box>

        {/* Tabs */}
        <Paper sx={{ mb: 4 }}>
          <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tab label="Overview" />
            <Tab label="Schedule" />
            <Tab label="Booths" />
            <Tab label="Pricing" />
          </Tabs>

          {/* Tab Content */}
          <Box sx={{ p: 3 }}>
            {activeTab === 0 && (
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h5" gutterBottom>
                    About This Event
                  </Typography>
                  <Typography variant="body1" paragraph>
                    {event.description}
                  </Typography>
                  
                  <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                    Event Features
                  </Typography>
                  <List>
                    {event.features.map((feature, index) => (
                      <ListItem key={index} dense>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#c2185b', width: 24, height: 24 }}>
                            <Star sx={{ fontSize: 16 }} />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary={feature} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Event Details
                      </Typography>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Start Date
                        </Typography>
                        <Typography variant="body1">
                          {formatDate(event.startDate)}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          End Date
                        </Typography>
                        <Typography variant="body1">
                          {formatDate(event.endDate)}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Location
                        </Typography>
                        <Typography variant="body1">
                          {event.location}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {event.address}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Categories
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          {event.categories.map((category) => (
                            <Chip key={category} label={category} size="small" />
                          ))}
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            )}

            {activeTab === 1 && (
              <Box>
                <Typography variant="h5" gutterBottom>
                  Event Schedule
                </Typography>
                <List>
                  {sessions.map((session) => (
                    <ListItem key={session.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#c2185b' }}>
                          <Schedule />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={session.title}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {session.speaker} • {formatTime(session.startTime)} - {formatTime(session.endTime)}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {session.location} • {session.registered}/{session.capacity} registered
                            </Typography>
                          </Box>
                        }
                      />
                      <Box>
                        <Chip label={session.category} size="small" sx={{ mr: 1 }} />
                        <Button size="small" variant="outlined">
                          View Details
                        </Button>
                      </Box>
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}

            {activeTab === 2 && (
              <Box>
                <Typography variant="h5" gutterBottom>
                  Exhibition Booths
                </Typography>
                <Grid container spacing={2}>
                  {booths.map((booth) => (
                    <Grid item xs={12} sm={6} md={4} key={booth.id}>
                      <Card>
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            Booth {booth.boothNumber}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Size: {booth.size} • ${booth.price}
                          </Typography>
                          <Chip
                            label={booth.status}
                            color={booth.status === 'available' ? 'success' : 'default'}
                            size="small"
                            sx={{ mb: 2 }}
                          />
                          {booth.exhibitor && (
                            <Box>
                              <Typography variant="subtitle2" gutterBottom>
                                {booth.exhibitor.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {booth.exhibitor.description}
                              </Typography>
                            </Box>
                          )}
                        </CardContent>
                        <CardActions>
                          <Button size="small" variant="outlined">
                            View Details
                          </Button>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {activeTab === 3 && (
              <Box>
                <Typography variant="h5" gutterBottom>
                  Pricing
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          Early Bird
                        </Typography>
                        <Typography variant="h4" color="primary" gutterBottom>
                          ${event.pricing.earlyBird}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Limited time offer
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          Regular
                        </Typography>
                        <Typography variant="h4" color="primary" gutterBottom>
                          ${event.pricing.regular}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Standard pricing
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          On-Site
                        </Typography>
                        <Typography variant="h4" color="primary" gutterBottom>
                          ${event.pricing.onSite}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Day of event
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default EventDetail; 