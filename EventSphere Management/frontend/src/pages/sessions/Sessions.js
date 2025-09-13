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
  Avatar,
  LinearProgress,
} from '@mui/material';
import {
  Search,
  Schedule,
  Person,
  LocationOn,
  CalendarToday,
  AccessTime,
  People,
  Star,
  TrendingUp,
  FilterList,
  Visibility,
  Bookmark,
} from '@mui/icons-material';

const Sessions = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [sessionsPerPage] = useState(9);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock data
      const mockSessions = [
        {
          id: 1,
          title: 'Future of AI in Business',
          description: 'Explore how artificial intelligence is transforming business operations and creating new opportunities.',
          speaker: 'Dr. Sarah Johnson',
          speakerImage: 'https://via.placeholder.com/60x60/6366f1/ffffff?text=SJ',
          startTime: '2024-03-15T10:00:00',
          endTime: '2024-03-15T11:00:00',
          duration: '60 min',
          location: 'Main Hall A',
          event: 'Tech Expo 2024',
          category: 'Technology',
          capacity: 200,
          registered: 150,
          rating: 4.8,
          tags: ['AI', 'Machine Learning', 'Business', 'Innovation'],
          image: 'https://via.placeholder.com/400x250/6366f1/ffffff?text=AI+Session',
          level: 'Intermediate',
          type: 'Keynote',
        },
        {
          id: 2,
          title: 'Digital Marketing Strategies',
          description: 'Learn the latest digital marketing strategies and tools to grow your business.',
          speaker: 'Mike Chen',
          speakerImage: 'https://via.placeholder.com/60x60/ec4899/ffffff?text=MC',
          startTime: '2024-03-15T14:00:00',
          endTime: '2024-03-15T15:30:00',
          duration: '90 min',
          location: 'Conference Room B',
          event: 'Business Summit',
          category: 'Marketing',
          capacity: 150,
          registered: 120,
          rating: 4.6,
          tags: ['Marketing', 'Digital', 'SEO', 'Social Media'],
          image: 'https://via.placeholder.com/400x250/ec4899/ffffff?text=Marketing+Session',
          level: 'Beginner',
          type: 'Workshop',
        },
        {
          id: 3,
          title: 'Startup Funding Workshop',
          description: 'Everything you need to know about securing funding for your startup.',
          speaker: 'Lisa Rodriguez',
          speakerImage: 'https://via.placeholder.com/60x60/10b981/ffffff?text=LR',
          startTime: '2024-03-16T11:30:00',
          endTime: '2024-03-16T13:00:00',
          duration: '90 min',
          location: 'Workshop Room C',
          event: 'Innovation Conference',
          category: 'Business',
          capacity: 100,
          registered: 85,
          rating: 4.7,
          tags: ['Startup', 'Funding', 'Investment', 'Pitch'],
          image: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Startup+Session',
          level: 'Advanced',
          type: 'Workshop',
        },
        {
          id: 4,
          title: 'Blockchain Revolution',
          description: 'Understanding the impact of blockchain technology on various industries.',
          speaker: 'Alex Thompson',
          speakerImage: 'https://via.placeholder.com/60x60/f59e0b/ffffff?text=AT',
          startTime: '2024-03-16T09:00:00',
          endTime: '2024-03-16T10:30:00',
          duration: '90 min',
          location: 'Tech Hub',
          event: 'Tech Expo 2024',
          category: 'Technology',
          capacity: 180,
          registered: 160,
          rating: 4.9,
          tags: ['Blockchain', 'Cryptocurrency', 'Technology', 'Innovation'],
          image: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Blockchain+Session',
          level: 'Intermediate',
          type: 'Presentation',
        },
        {
          id: 5,
          title: 'Customer Experience Design',
          description: 'Learn how to create exceptional customer experiences that drive loyalty.',
          speaker: 'Emma Wilson',
          speakerImage: 'https://via.placeholder.com/60x60/3b82f6/ffffff?text=EW',
          startTime: '2024-03-17T13:00:00',
          endTime: '2024-03-17T14:30:00',
          duration: '90 min',
          location: 'Design Studio',
          event: 'Business Summit',
          category: 'Design',
          capacity: 120,
          registered: 95,
          rating: 4.5,
          tags: ['UX', 'Design', 'Customer Experience', 'User Research'],
          image: 'https://via.placeholder.com/400x250/3b82f6/ffffff?text=Design+Session',
          level: 'Beginner',
          type: 'Workshop',
        },
        {
          id: 6,
          title: 'Data Science Fundamentals',
          description: 'Introduction to data science concepts and practical applications.',
          speaker: 'David Kim',
          speakerImage: 'https://via.placeholder.com/60x60/8b5cf6/ffffff?text=DK',
          startTime: '2024-03-17T10:00:00',
          endTime: '2024-03-17T11:00:00',
          duration: '60 min',
          location: 'Data Lab',
          event: 'Tech Expo 2024',
          category: 'Technology',
          capacity: 150,
          registered: 110,
          rating: 4.4,
          tags: ['Data Science', 'Analytics', 'Python', 'Machine Learning'],
          image: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=Data+Science+Session',
          level: 'Beginner',
          type: 'Tutorial',
        },
      ];

      setSessions(mockSessions);
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = categoryFilter === 'all' || session.category === categoryFilter;
    const matchesDuration = durationFilter === 'all' || 
      (durationFilter === 'short' && session.duration.includes('60')) ||
      (durationFilter === 'medium' && session.duration.includes('90')) ||
      (durationFilter === 'long' && session.duration.includes('120'));

    return matchesSearch && matchesCategory && matchesDuration;
  });

  const indexOfLastSession = page * sessionsPerPage;
  const indexOfFirstSession = indexOfLastSession - sessionsPerPage;
  const currentSessions = filteredSessions.slice(indexOfFirstSession, indexOfLastSession);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Technology':
        return 'primary';
      case 'Business':
        return 'secondary';
      case 'Marketing':
        return 'warning';
      case 'Design':
        return 'info';
      case 'Innovation':
        return 'success';
      default:
        return 'default';
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'success';
      case 'Intermediate':
        return 'warning';
      case 'Advanced':
        return 'error';
      default:
        return 'default';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Keynote':
        return 'primary';
      case 'Workshop':
        return 'secondary';
      case 'Presentation':
        return 'info';
      case 'Tutorial':
        return 'success';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ color: '#6366f1', mb: 4 }}>
            Sessions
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

          {/* Session Cards Skeleton */}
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
            Conference Sessions
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Discover and register for engaging sessions and workshops
          </Typography>
        </Box>

        {/* Search and Filters */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search sessions..."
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
                <MenuItem value="Marketing">Marketing</MenuItem>
                <MenuItem value="Design">Design</MenuItem>
                <MenuItem value="Innovation">Innovation</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Duration</InputLabel>
              <Select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                label="Duration"
              >
                <MenuItem value="all">All Durations</MenuItem>
                <MenuItem value="short">60 minutes</MenuItem>
                <MenuItem value="medium">90 minutes</MenuItem>
                <MenuItem value="long">120+ minutes</MenuItem>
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
                setDurationFilter('all');
              }}
            >
              Clear
            </Button>
          </Grid>
        </Grid>

        {/* Results Count */}
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Showing {currentSessions.length} of {filteredSessions.length} sessions
          </Typography>
          {filteredSessions.length > 0 && (
            <Chip
              icon={<TrendingUp />}
              label={`${Math.round((filteredSessions.reduce((sum, session) => sum + session.registered, 0) / filteredSessions.reduce((sum, session) => sum + session.capacity, 0)) * 100)}% average registration`}
              size="small"
              color="success"
            />
          )}
        </Box>

        {/* Sessions Grid */}
        {currentSessions.length > 0 ? (
          <>
            <Grid container spacing={3}>
              {currentSessions.map((session) => (
                <Grid item xs={12} sm={6} md={4} key={session.id}>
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
                      image={session.image}
                      alt={session.title}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip
                          label={session.category}
                          color={getCategoryColor(session.category)}
                          size="small"
                        />
                        <Chip
                          label={session.level}
                          color={getLevelColor(session.level)}
                          size="small"
                          variant="outlined"
                        />
                        <Chip
                          label={session.type}
                          color={getTypeColor(session.type)}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                      
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                        {session.title}
                      </Typography>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.5 }}>
                        {session.description}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Avatar 
                          src={session.speakerImage} 
                          sx={{ width: 32, height: 32 }}
                        />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {session.speaker}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {session.event}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(session.startTime)}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {formatTime(session.startTime)} - {formatTime(session.endTime)}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {session.location}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <People sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {session.registered}/{session.capacity}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {session.duration}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Star sx={{ fontSize: 16, color: '#f59e0b' }} />
                        <Typography variant="caption" color="text.secondary">
                          {session.rating}/5
                        </Typography>
                        <LinearProgress 
                          variant="determinate" 
                          value={(session.registered / session.capacity) * 100}
                          sx={{ 
                            flexGrow: 1, 
                            height: 6, 
                            borderRadius: 3,
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 3,
                            }
                          }}
                        />
                      </Box>
                      
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {session.tags.slice(0, 3).map((tag) => (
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
                        to={`/sessions/${session.id}`}
                        variant="contained"
                        fullWidth
                        startIcon={<Visibility />}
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
            {filteredSessions.length > sessionsPerPage && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={Math.ceil(filteredSessions.length / sessionsPerPage)}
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
            No sessions found matching your criteria. Try adjusting your search or filters.
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default Sessions; 