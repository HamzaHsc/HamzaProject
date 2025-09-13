import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  TextField,
  Button,
  Chip,
  IconButton,
  Divider,
  Badge,
  Skeleton,
  Alert,
  Paper,
  InputAdornment,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Send,
  Search,
  MoreVert,
  Delete,
  Archive,
  MarkEmailRead,
  MarkEmailUnread,
  Reply,
  Forward,
  Person,
  Business,
  Event,
  Schedule,
} from '@mui/icons-material';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock data
      const mockMessages = [
        {
          id: 1,
          sender: {
            name: 'John Smith',
            email: 'john@techcorp.com',
            avatar: 'https://via.placeholder.com/40x40/6366f1/ffffff?text=JS',
            type: 'exhibitor'
          },
          subject: 'Booth Inquiry - Tech Expo 2024',
          content: 'Hi, I\'m interested in booking a booth for the upcoming Tech Expo. Could you provide more information about available options and pricing?',
          timestamp: '2024-02-15T10:30:00Z',
          isRead: false,
          priority: 'high',
          category: 'inquiry'
        },
        {
          id: 2,
          sender: {
            name: 'Sarah Johnson',
            email: 'sarah@innovatelab.com',
            avatar: 'https://via.placeholder.com/40x40/ec4899/ffffff?text=SJ',
            type: 'attendee'
          },
          subject: 'Session Registration Confirmation',
          content: 'Thank you for confirming my registration for the "Future of AI in Business" session. I\'m looking forward to attending!',
          timestamp: '2024-02-14T14:20:00Z',
          isRead: true,
          priority: 'normal',
          category: 'confirmation'
        },
        {
          id: 3,
          sender: {
            name: 'Mike Chen',
            email: 'mike@startupxyz.com',
            avatar: 'https://via.placeholder.com/40x40/10b981/ffffff?text=MC',
            type: 'exhibitor'
          },
          subject: 'Partnership Opportunity',
          content: 'We would like to discuss potential partnership opportunities for the upcoming events. Are you available for a call next week?',
          timestamp: '2024-02-13T16:45:00Z',
          isRead: true,
          priority: 'high',
          category: 'partnership'
        },
        {
          id: 4,
          sender: {
            name: 'EventSphere Support',
            email: 'support@eventsphere.com',
            avatar: 'https://via.placeholder.com/40x40/f59e0b/ffffff?text=ES',
            type: 'system'
          },
          subject: 'Welcome to EventSphere!',
          content: 'Welcome to EventSphere! We\'re excited to have you on board. Here are some tips to get started with our platform.',
          timestamp: '2024-02-12T09:15:00Z',
          isRead: true,
          priority: 'normal',
          category: 'welcome'
        },
        {
          id: 5,
          sender: {
            name: 'Lisa Rodriguez',
            email: 'lisa@designstudio.com',
            avatar: 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=LR',
            type: 'attendee'
          },
          subject: 'Feedback on Recent Event',
          content: 'I attended the recent design conference and wanted to share some feedback about the sessions and overall experience.',
          timestamp: '2024-02-11T11:30:00Z',
          isRead: false,
          priority: 'normal',
          category: 'feedback'
        },
        {
          id: 6,
          sender: {
            name: 'David Kim',
            email: 'david@datatech.com',
            avatar: 'https://via.placeholder.com/40x40/8b5cf6/ffffff?text=DK',
            type: 'exhibitor'
          },
          subject: 'Technical Support Request',
          content: 'I\'m having trouble accessing my booth management dashboard. Could you help me resolve this issue?',
          timestamp: '2024-02-10T13:45:00Z',
          isRead: true,
          priority: 'high',
          category: 'support'
        }
      ];

      setMessages(mockMessages);
      if (mockMessages.length > 0) {
        setSelectedMessage(mockMessages[0]);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.sender.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        sender: {
          name: 'You',
          email: 'you@example.com',
          avatar: 'https://via.placeholder.com/40x40/6366f1/ffffff?text=Y',
          type: 'user'
        },
        subject: 'Re: ' + (selectedMessage?.subject || 'Message'),
        content: newMessage,
        timestamp: new Date().toISOString(),
        isRead: true,
        priority: 'normal',
        category: 'reply'
      };
      
      setMessages(prev => [message, ...prev]);
      setNewMessage('');
    }
  };

  const handleMessageClick = (message) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      setMessages(prev => prev.map(msg => 
        msg.id === message.id ? { ...msg, isRead: true } : msg
      ));
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'error';
      case 'normal':
        return 'default';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'inquiry':
        return 'primary';
      case 'confirmation':
        return 'success';
      case 'partnership':
        return 'warning';
      case 'support':
        return 'error';
      case 'feedback':
        return 'info';
      default:
        return 'default';
    }
  };

  const getSenderIcon = (type) => {
    switch (type) {
      case 'exhibitor':
        return <Business />;
      case 'attendee':
        return <Person />;
      case 'system':
        return <Event />;
      default:
        return <Person />;
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ color: '#6366f1', mb: 4 }}>
            Messages
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Skeleton variant="text" height={32} sx={{ mb: 2 }} />
                  <Skeleton variant="rectangular" height={56} sx={{ mb: 2 }} />
                  {[...Array(5)].map((_, index) => (
                    <Skeleton key={index} variant="rectangular" height={80} sx={{ mb: 1 }} />
                  ))}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Skeleton variant="text" height={32} sx={{ mb: 2 }} />
                  <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                  <Skeleton variant="text" height={20} sx={{ mb: 1 }} />
                  <Skeleton variant="text" height={20} sx={{ mb: 3 }} />
                  <Skeleton variant="rectangular" height={200} />
                </CardContent>
              </Card>
            </Grid>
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
            Messages
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Stay connected with organizers, exhibitors, and attendees
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Message List */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '70vh' }}>
              <CardContent sx={{ p: 0 }}>
                {/* Search */}
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                  <TextField
                    fullWidth
                    placeholder="Search messages..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search />
                        </InputAdornment>
                      ),
                    }}
                    size="small"
                  />
                </Box>

                {/* Message List */}
                <Box sx={{ height: 'calc(70vh - 80px)', overflow: 'auto' }}>
                  {filteredMessages.length > 0 ? (
                    <List sx={{ p: 0 }}>
                      {filteredMessages.map((message, index) => (
                        <React.Fragment key={message.id}>
                          <ListItem
                            button
                            selected={selectedMessage?.id === message.id}
                            onClick={() => handleMessageClick(message)}
                            sx={{
                              '&:hover': {
                                backgroundColor: 'rgba(99, 102, 241, 0.08)',
                              },
                              '&.Mui-selected': {
                                backgroundColor: 'rgba(99, 102, 241, 0.12)',
                              },
                            }}
                          >
                            <ListItemAvatar>
                              <Badge
                                badgeContent={!message.isRead ? 1 : 0}
                                color="primary"
                              >
                                <Avatar src={message.sender.avatar}>
                                  {getSenderIcon(message.sender.type)}
                                </Avatar>
                              </Badge>
                            </ListItemAvatar>
                            <ListItemText
                              primary={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      fontWeight: message.isRead ? 400 : 600,
                                      color: message.isRead ? 'text.primary' : 'text.primary',
                                    }}
                                  >
                                    {message.sender.name}
                                  </Typography>
                                  <Chip
                                    label={message.priority}
                                    color={getPriorityColor(message.priority)}
                                    size="small"
                                    sx={{ height: 16, fontSize: '0.6rem' }}
                                  />
                                </Box>
                              }
                              secondary={
                                <Box>
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      fontWeight: message.isRead ? 400 : 600,
                                      color: 'text.primary',
                                      mb: 0.5,
                                    }}
                                    noWrap
                                  >
                                    {message.subject}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    noWrap
                                    sx={{ display: 'block' }}
                                  >
                                    {message.content.substring(0, 50)}...
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ display: 'block', mt: 0.5 }}
                                  >
                                    {formatDate(message.timestamp)}
                                  </Typography>
                                </Box>
                              }
                            />
                          </ListItem>
                          {index < filteredMessages.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                    </List>
                  ) : (
                    <Box sx={{ p: 3, textAlign: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        No messages found
                      </Typography>
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Message Detail */}
          <Grid item xs={12} md={8}>
            <Card sx={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
              {selectedMessage ? (
                <>
                  {/* Message Header */}
                  <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar src={selectedMessage.sender.avatar} sx={{ width: 48, height: 48 }}>
                          {getSenderIcon(selectedMessage.sender.type)}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {selectedMessage.sender.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {selectedMessage.sender.email}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={selectedMessage.category}
                          color={getCategoryColor(selectedMessage.category)}
                          size="small"
                        />
                        <IconButton size="small">
                          <MoreVert />
                        </IconButton>
                      </Box>
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {selectedMessage.subject}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(selectedMessage.timestamp)}
                    </Typography>
                  </Box>

                  {/* Message Content */}
                  <Box sx={{ flexGrow: 1, p: 3, overflow: 'auto' }}>
                    <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
                      {selectedMessage.content}
                    </Typography>
                  </Box>

                  {/* Reply Section */}
                  <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <TextField
                        fullWidth
                        placeholder="Type your reply..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        multiline
                        rows={2}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                      />
                      <Button
                        variant="contained"
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        sx={{
                          background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)',
                          },
                        }}
                      >
                        <Send />
                      </Button>
                    </Box>
                  </Box>
                </>
              ) : (
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  height: '100%',
                  flexDirection: 'column',
                  gap: 2
                }}>
                  <Typography variant="h6" color="text.secondary">
                    Select a message to view
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Choose a message from the list to start reading
                  </Typography>
                </Box>
              )}
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Messages; 