import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Skeleton,
  Alert,
  Pagination,
  Stack,
} from '@mui/material';
import {
  Search,
  Event,
  LocationOn,
  CalendarToday,
  People,
  Business,
  Schedule,
  Star,
  TrendingUp,
  FilterList,
} from '@mui/icons-material';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [eventsPerPage] = useState(9);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock data
      const mockEvents = [
        {
          id: 1,
          title: 'Tech Expo 2024',
          description: 'The largest technology exhibition featuring cutting-edge innovations, networking opportunities, and industry insights.',
          image: 'https://via.placeholder.com/400x250/6366f1/ffffff?text=Tech+Expo+2024',
          startDate: '2024-03-15',
          endDate: '2024-03-17',
          location: 'Convention Center, Downtown',
          category: 'Technology',
          status: 'upcoming',
          capacity: 1000,
          registered: 450,
          exhibitors: 25,
          sessions: 12,
          price: 299,
          rating: 4.8,
          tags: ['AI', 'Machine Learning', 'IoT', 'Blockchain'],
        },
        {
          id: 2,
          title: 'Business Summit 2024',
          description: 'Connect with industry leaders and discover the latest business strategies and innovations.',
          image: 'https://via.placeholder.com/400x250/ec4899/ffffff?text=Business+Summit',
          startDate: '2024-04-20',
          endDate: '2024-04-22',
          location: 'Tech Hub, Innovation District',
          category: 'Business',
          status: 'upcoming',
          capacity: 800,
          registered: 320,
          exhibitors: 18,
          sessions: 8,
          price: 399,
          rating: 4.6,
          tags: ['Leadership', 'Strategy', 'Innovation', 'Networking'],
        },
        {
          id: 3,
          title: 'Innovation Conference',
          description: 'Explore groundbreaking innovations and connect with the brightest minds in the industry.',
          image: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Innovation+Conference',
          startDate: '2024-05-10',
          endDate: '2024-05-12',
          location: 'Innovation Center',
          category: 'Innovation',
          status: 'upcoming',
          capacity: 600,
          registered: 280,
          exhibitors: 15,
          sessions: 6,
          price: 249,
          rating: 4.7,
          tags: ['Innovation', 'Startups', 'Technology', 'Research'],
        },
        {
          id: 4,
          title: 'Digital Marketing Expo',
          description: 'Learn the latest digital marketing strategies and tools to grow your business.',
          image: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Digital+Marketing',
          startDate: '2024-06-15',
          endDate: '2024-06-16',
          location: 'Marketing Hub',
          category: 'Marketing',
          status: 'upcoming',
          capacity: 500,
          registered: 180,
          exhibitors: 12,
          sessions: 4,
          price: 199,
          rating: 4.5,
          tags: ['Marketing', 'Digital', 'SEO', 'Social Media'],
        },
        {
          id: 5,
          title: 'Startup Showcase',
          description: 'Discover the next generation of startups and investment opportunities.',
          image: 'https://via.placeholder.com/400x250/3b82f6/ffffff?text=Startup+Showcase',
          startDate: '2024-07-20',
          endDate: '2024-07-21',
          location: 'Startup District',
          category: 'Startup',
          status: 'upcoming',
          capacity: 400,
          registered: 150,
          exhibitors: 20,
          sessions: 5,
          price: 149,
          rating: 4.4,
          tags: ['Startups', 'Investment', 'Pitch', 'Innovation'],
        },
        {
          id: 6,
          title: 'AI & Machine Learning Summit',
          description: 'Deep dive into artificial intelligence and machine learning technologies.',
          image: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=AI+Summit',
          startDate: '2024-08-10',
          endDate: '2024-08-12',
          location: 'AI Research Center',
          category: 'Technology',
          status: 'upcoming',
          capacity: 700,
          registered: 420,
          exhibitors: 22,
          sessions: 10,
          price: 349,
          rating: 4.9,
          tags: ['AI', 'ML', 'Deep Learning', 'Neural Networks'],
        },
      ];

      setEvents(mockEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = categoryFilter === 'all' || event.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const indexOfLastEvent = page * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'primary';
      case 'active':
        return 'success';
      case 'completed':
        return 'default';
      default:
        return 'default';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Technology':
        return 'primary';
      case 'Business':
        return 'secondary';
      case 'Innovation':
        return 'success';
      case 'Marketing':
        return 'warning';
      case 'Startup':
        return 'info';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ color: '#6366f1', mb: 4 }}>
            Events
          </Typography>
          
          {/* Search and Filter Skeleton */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
            <Grid item xs={12} md={3}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
            <Grid item xs={12} md={3}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
            <Grid item xs={12} md={2}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
          </Grid>

          {/* Event Cards Skeleton */}
          <Grid container spacing={3}>
            {[...Array(6)].map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card>
                  <Skeleton variant="rectangular" height={200} />
                  <CardContent>
                    <Skeleton variant="text" height={32} sx={{ mb: 1 }} />
                    <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                    <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                    <Skeleton variant="text" height={20} />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ color: '#6366f1', fontWeight: 700 }}>
            Discover Events
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Find and join the most exciting expos, conferences, and trade shows
          </Typography>
        </Box>

        {/* Search and Filters */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                label="Category"
              >
                <MenuItem value="all">All Categories</MenuItem>
                <MenuItem value="Technology">Technology</MenuItem>
                <MenuItem value="Business">Business</MenuItem>
                <MenuItem value="Innovation">Innovation</MenuItem>
                <MenuItem value="Marketing">Marketing</MenuItem>
                <MenuItem value="Startup">Startup</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label="Status"
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="upcoming">Upcoming</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterList />}
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
                setStatusFilter('all');
              }}
            >
              Clear
            </Button>
          </Grid>
        </Grid>

        {/* Results Count */}
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Showing {currentEvents.length} of {filteredEvents.length} events
          </Typography>
          {filteredEvents.length > 0 && (
            <Chip
              icon={<TrendingUp />}
              label={`${Math.round((filteredEvents.reduce((sum, event) => sum + event.registered, 0) / filteredEvents.reduce((sum, event) => sum + event.capacity, 0)) * 100)}% average registration`}
              size="small"
              color="success"
            />
          )}
        </Box>

        {/* Events Grid */}
        {currentEvents.length > 0 ? (
          <>
            <Grid container spacing={3}>
              {currentEvents.map((event) => (
                <Grid item xs={12} sm={6} md={4} key={event.id}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        transition: 'transform 0.3s ease',
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={event.image}
                      alt={event.title}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip
                          label={event.status}
                          color={getStatusColor(event.status)}
                          size="small"
                        />
                        <Chip
                          label={event.category}
                          color={getCategoryColor(event.category)}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                      
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                        {event.title}
                      </Typography>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.5 }}>
                        {event.description}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(event.startDate)}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {event.location}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <People sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {event.registered}/{event.capacity}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Business sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {event.exhibitors} exhibitors
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {event.sessions} sessions
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Star sx={{ fontSize: 16, color: '#f59e0b' }} />
                        <Typography variant="caption" color="text.secondary">
                          {event.rating}/5
                        </Typography>
                        <Typography variant="h6" color="primary" sx={{ ml: 'auto', fontWeight: 600 }}>
                          ${event.price}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {event.tags.slice(0, 3).map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '0.7rem' }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button
                        component={RouterLink}
                        to={`/events/${event.id}`}
                        variant="contained"
                        fullWidth
                        sx={{
                          background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)',
                          },
                        }}
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Pagination */}
            {filteredEvents.length > eventsPerPage && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={Math.ceil(filteredEvents.length / eventsPerPage)}
                  page={page}
                  onChange={(event, value) => setPage(value)}
                  color="primary"
                  size="large"
                />
              </Box>
            )}
          </>
        ) : (
          <Alert severity="info" sx={{ mt: 2 }}>
            No events found matching your criteria. Try adjusting your search or filters.
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default Events; 