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
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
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
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Checkbox,
  IconButton,
} from '@mui/material';
import {
  Feedback as FeedbackIcon,
  Star,
  Add,
  Edit,
  Delete,
  ThumbUp,
  ThumbDown,
  Message,
  Event,
  Schedule,
} from '@mui/icons-material';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toastService from '../../services/toastService';

const Feedback = () => {
  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [feedbackList, setFeedbackList] = useState([]);
  const [events, setEvents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'general',
    category: 'overall',
    rating: 5,
    event: '',
    session: '',
    isAnonymous: false,
    isPublic: true,
  });

  useEffect(() => {
    fetchFeedbackData();
  }, []);

  const fetchFeedbackData = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock data
      const mockFeedback = [
        {
          id: 1,
          title: 'Excellent Event Organization',
          description: 'The event was very well organized with great speakers and networking opportunities.',
          type: 'event',
          category: 'organization',
          rating: 5,
          event: 'Tech Expo 2024',
          session: null,
          user: {
            firstName: 'John',
            lastName: 'Doe',
            isAnonymous: false
          },
          status: 'resolved',
          helpfulCount: 12,
          createdAt: '2024-02-15T10:30:00Z',
          adminResponse: {
            message: 'Thank you for your feedback! We appreciate your kind words.',
            respondedAt: '2024-02-16T09:00:00Z'
          }
        },
        {
          id: 2,
          title: 'Great Session on AI',
          description: 'The AI session was very informative and the speaker was excellent.',
          type: 'session',
          category: 'content',
          rating: 4,
          event: 'Tech Expo 2024',
          session: 'Future of AI in Business',
          user: {
            firstName: 'Sarah',
            lastName: 'Johnson',
            isAnonymous: false
          },
          status: 'pending',
          helpfulCount: 8,
          createdAt: '2024-02-14T14:20:00Z',
          adminResponse: null
        },
        {
          id: 3,
          title: 'Venue Could Be Better',
          description: 'The venue was a bit cramped and the sound system needs improvement.',
          type: 'event',
          category: 'venue',
          rating: 3,
          event: 'Business Summit',
          session: null,
          user: {
            firstName: 'Mike',
            lastName: 'Chen',
            isAnonymous: true
          },
          status: 'reviewed',
          helpfulCount: 5,
          createdAt: '2024-02-13T16:45:00Z',
          adminResponse: {
            message: 'We are working on improving the venue facilities for future events.',
            respondedAt: '2024-02-14T11:30:00Z'
          }
        }
      ];

      const mockEvents = [
        { id: 1, title: 'Tech Expo 2024' },
        { id: 2, title: 'Business Summit' },
        { id: 3, title: 'Innovation Conference' }
      ];

      const mockSessions = [
        { id: 1, title: 'Future of AI in Business', event: 'Tech Expo 2024' },
        { id: 2, title: 'Digital Marketing Strategies', event: 'Business Summit' },
        { id: 3, title: 'Startup Funding Workshop', event: 'Innovation Conference' }
      ];

      setFeedbackList(mockFeedback);
      setEvents(mockEvents);
      setSessions(mockSessions);
    } catch (error) {
      console.error('Error fetching feedback data:', error);
      toastService.error('Failed to load feedback data');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleInputChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'isAnonymous' || name === 'isPublic' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newFeedback = {
        id: Date.now(),
        ...formData,
        user: {
          firstName: user.firstName,
          lastName: user.lastName,
          isAnonymous: formData.isAnonymous
        },
        status: 'pending',
        helpfulCount: 0,
        createdAt: new Date().toISOString(),
        adminResponse: null
      };

      setFeedbackList(prev => [newFeedback, ...prev]);
      setOpenDialog(false);
      setFormData({
        title: '',
        description: '',
        type: 'general',
        category: 'overall',
        rating: 5,
        event: '',
        session: '',
        isAnonymous: false,
        isPublic: true,
      });
      toastService.success('Feedback submitted successfully!');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toastService.error('Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkHelpful = (feedbackId) => {
    setFeedbackList(prev => prev.map(feedback => 
      feedback.id === feedbackId 
        ? { ...feedback, helpfulCount: feedback.helpfulCount + 1 }
        : feedback
    ));
    toastService.success('Marked as helpful');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved':
        return 'success';
      case 'reviewed':
        return 'warning';
      case 'pending':
        return 'info';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading && feedbackList.length === 0) {
    return <LoadingSpinner message="Loading feedback..." />;
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ color: '#c2185b' }}>
            Feedback
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Share your thoughts and help us improve our events
          </Typography>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ mb: 4, display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenDialog(true)}
            sx={{
              background: 'linear-gradient(45deg, #e91e63 30%, #c2185b 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #c2185b 30%, #ad1457 90%)',
              },
            }}
          >
            Submit Feedback
          </Button>
        </Box>

        {/* Tabs */}
        <Paper sx={{ mb: 4 }}>
          <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tab label="All Feedback" />
            <Tab label="My Feedback" />
            <Tab label="Pending" />
          </Tabs>

          {/* Tab Content */}
          <Box sx={{ p: 3 }}>
            {activeTab === 0 && (
              <List>
                {feedbackList.map((feedback) => (
                  <ListItem key={feedback.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        <FeedbackIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Typography variant="h6">
                            {feedback.title}
                          </Typography>
                          <Chip
                            label={feedback.status}
                            color={getStatusColor(feedback.status)}
                            size="small"
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary" paragraph>
                            {feedback.description}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                            <Rating value={feedback.rating} readOnly size="small" />
                            <Typography variant="body2" color="text.secondary">
                              {feedback.event}
                              {feedback.session && ` • ${feedback.session}`}
                            </Typography>
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            By {feedback.user.isAnonymous ? 'Anonymous' : `${feedback.user.firstName} ${feedback.user.lastName}`} • {formatDate(feedback.createdAt)}
                          </Typography>
                          {feedback.adminResponse && (
                            <Alert severity="info" sx={{ mt: 1 }}>
                              <Typography variant="subtitle2" gutterBottom>
                                Admin Response:
                              </Typography>
                              <Typography variant="body2">
                                {feedback.adminResponse.message}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {formatDate(feedback.adminResponse.respondedAt)}
                              </Typography>
                            </Alert>
                          )}
                        </Box>
                      }
                    />
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                      <Button
                        size="small"
                        startIcon={<ThumbUp />}
                        onClick={() => handleMarkHelpful(feedback.id)}
                      >
                        {feedback.helpfulCount}
                      </Button>
                      <Chip label={feedback.type} size="small" />
                      <Chip label={feedback.category} size="small" />
                    </Box>
                  </ListItem>
                ))}
              </List>
            )}

            {activeTab === 1 && (
              <List>
                {feedbackList.filter(f => !f.user.isAnonymous && f.user.firstName === user?.firstName).map((feedback) => (
                  <ListItem key={feedback.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        <FeedbackIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Typography variant="h6">
                            {feedback.title}
                          </Typography>
                          <Chip
                            label={feedback.status}
                            color={getStatusColor(feedback.status)}
                            size="small"
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary" paragraph>
                            {feedback.description}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                            <Rating value={feedback.rating} readOnly size="small" />
                            <Typography variant="body2" color="text.secondary">
                              {feedback.event}
                              {feedback.session && ` • ${feedback.session}`}
                            </Typography>
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(feedback.createdAt)}
                          </Typography>
                        </Box>
                      }
                    />
                    <Box>
                      <IconButton size="small" color="primary">
                        <Edit />
                      </IconButton>
                      <IconButton size="small" color="error">
                        <Delete />
                      </IconButton>
                    </Box>
                  </ListItem>
                ))}
              </List>
            )}

            {activeTab === 2 && (
              <List>
                {feedbackList.filter(f => f.status === 'pending').map((feedback) => (
                  <ListItem key={feedback.id} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.7)', borderRadius: 1 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#c2185b' }}>
                        <FeedbackIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Typography variant="h6">
                            {feedback.title}
                          </Typography>
                          <Chip
                            label={feedback.status}
                            color={getStatusColor(feedback.status)}
                            size="small"
                          />
                        </Box>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary" paragraph>
                            {feedback.description}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                            <Rating value={feedback.rating} readOnly size="small" />
                            <Typography variant="body2" color="text.secondary">
                              {feedback.event}
                              {feedback.session && ` • ${feedback.session}`}
                            </Typography>
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            By {feedback.user.isAnonymous ? 'Anonymous' : `${feedback.user.firstName} ${feedback.user.lastName}`} • {formatDate(feedback.createdAt)}
                          </Typography>
                        </Box>
                      }
                    />
                    <Box>
                      <Button size="small" variant="outlined" sx={{ mr: 1 }}>
                        Review
                      </Button>
                      <Button size="small" variant="outlined" color="success">
                        Resolve
                      </Button>
                    </Box>
                  </ListItem>
                ))}
              </List>
            )}
          </Box>
        </Paper>

        {/* Submit Feedback Dialog */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
          <DialogTitle>Submit Feedback</DialogTitle>
          <form onSubmit={handleSubmit}>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    multiline
                    rows={4}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Type</InputLabel>
                    <Select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      label="Type"
                    >
                      <MenuItem value="general">General</MenuItem>
                      <MenuItem value="event">Event</MenuItem>
                      <MenuItem value="session">Session</MenuItem>
                      <MenuItem value="booth">Booth</MenuItem>
                      <MenuItem value="technical">Technical</MenuItem>
                      <MenuItem value="suggestion">Suggestion</MenuItem>
                      <MenuItem value="complaint">Complaint</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Category</InputLabel>
                    <Select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      label="Category"
                    >
                      <MenuItem value="overall">Overall</MenuItem>
                      <MenuItem value="organization">Organization</MenuItem>
                      <MenuItem value="content">Content</MenuItem>
                      <MenuItem value="speakers">Speakers</MenuItem>
                      <MenuItem value="venue">Venue</MenuItem>
                      <MenuItem value="logistics">Logistics</MenuItem>
                      <MenuItem value="technology">Technology</MenuItem>
                      <MenuItem value="food">Food</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Event</InputLabel>
                    <Select
                      name="event"
                      value={formData.event}
                      onChange={handleInputChange}
                      label="Event"
                    >
                      <MenuItem value="">None</MenuItem>
                      {events.map((event) => (
                        <MenuItem key={event.id} value={event.id}>
                          {event.title}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Session</InputLabel>
                    <Select
                      name="session"
                      value={formData.session}
                      onChange={handleInputChange}
                      label="Session"
                    >
                      <MenuItem value="">None</MenuItem>
                      {sessions.map((session) => (
                        <MenuItem key={session.id} value={session.id}>
                          {session.title}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Typography component="legend">Rating</Typography>
                  <Rating
                    name="rating"
                    value={formData.rating}
                    onChange={(event, newValue) => {
                      setFormData(prev => ({ ...prev, rating: newValue }));
                    }}
                    size="large"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="isAnonymous"
                        checked={formData.isAnonymous}
                        onChange={handleInputChange}
                      />
                    }
                    label="Submit anonymously"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="isPublic"
                        checked={formData.isPublic}
                        onChange={handleInputChange}
                      />
                    }
                    label="Make feedback public"
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{
                  background: 'linear-gradient(45deg, #e91e63 30%, #c2185b 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #c2185b 30%, #ad1457 90%)',
                  },
                }}
              >
                {loading ? 'Submitting...' : 'Submit Feedback'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Box>
    </Container>
  );
};

export default Feedback; 