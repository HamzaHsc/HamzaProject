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
  LinearProgress,
} from '@mui/material';
import {
  Search,
  Store,
  LocationOn,
  Business,
  AttachMoney,
  SquareFoot,
  Star,
  TrendingUp,
  FilterList,
  Visibility,
  Bookmark,
} from '@mui/icons-material';

const Booths = () => {
  const [booths, setBooths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sizeFilter, setSizeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [boothsPerPage] = useState(9);

  useEffect(() => {
    fetchBooths();
  }, []);

  const fetchBooths = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock data
      const mockBooths = [
        {
          id: 1,
          boothNumber: 'A12',
          size: '10x10',
          price: 2500,
          status: 'available',
          location: 'Main Hall A',
          category: 'Technology',
          description: 'Premium corner booth with high foot traffic',
          image: 'https://via.placeholder.com/400x250/6366f1/ffffff?text=Booth+A12',
          features: ['Corner Location', 'High Visibility', 'Power Included', 'WiFi'],
          traffic: 'High',
          rating: 4.8,
          exhibitor: null,
        },
        {
          id: 2,
          boothNumber: 'B08',
          size: '8x8',
          price: 1800,
          status: 'assigned',
          location: 'Main Hall B',
          category: 'Business',
          description: 'Standard booth with good visibility',
          image: 'https://via.placeholder.com/400x250/ec4899/ffffff?text=Booth+B08',
          features: ['Standard Location', 'Good Visibility', 'Power Included'],
          traffic: 'Medium',
          rating: 4.5,
          exhibitor: {
            name: 'TechCorp',
            description: 'Leading AI solutions provider',
            logo: 'https://via.placeholder.com/60x60/6366f1/ffffff?text=TC'
          },
        },
        {
          id: 3,
          boothNumber: 'C15',
          size: '12x12',
          price: 3500,
          status: 'available',
          location: 'Premium Hall C',
          category: 'Innovation',
          description: 'Large premium booth with maximum exposure',
          image: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Booth+C15',
          features: ['Premium Location', 'Maximum Visibility', 'Power Included', 'WiFi', 'Furniture'],
          traffic: 'Very High',
          rating: 4.9,
          exhibitor: null,
        },
        {
          id: 4,
          boothNumber: 'D05',
          size: '6x6',
          price: 1200,
          status: 'assigned',
          location: 'Hall D',
          category: 'Startup',
          description: 'Compact booth perfect for startups',
          image: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Booth+D05',
          features: ['Compact Design', 'Power Included'],
          traffic: 'Medium',
          rating: 4.2,
          exhibitor: {
            name: 'InnovateLab',
            description: 'Cutting-edge research and development',
            logo: 'https://via.placeholder.com/60x60/ec4899/ffffff?text=IL'
          },
        },
        {
          id: 5,
          boothNumber: 'E20',
          size: '10x10',
          price: 2200,
          status: 'available',
          location: 'Hall E',
          category: 'Marketing',
          description: 'Well-positioned booth with good traffic flow',
          image: 'https://via.placeholder.com/400x250/3b82f6/ffffff?text=Booth+E20',
          features: ['Good Location', 'High Visibility', 'Power Included', 'WiFi'],
          traffic: 'High',
          rating: 4.6,
          exhibitor: null,
        },
        {
          id: 6,
          boothNumber: 'F12',
          size: '8x8',
          price: 1600,
          status: 'available',
          location: 'Hall F',
          category: 'Technology',
          description: 'Standard booth with reliable amenities',
          image: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=Booth+F12',
          features: ['Standard Location', 'Power Included', 'WiFi'],
          traffic: 'Medium',
          rating: 4.3,
          exhibitor: null,
        },
      ];

      setBooths(mockBooths);
    } catch (error) {
      console.error('Error fetching booths:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBooths = booths.filter(booth => {
    const matchesSearch = booth.boothNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booth.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booth.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSize = sizeFilter === 'all' || booth.size === sizeFilter;
    const matchesStatus = statusFilter === 'all' || booth.status === statusFilter;
    const matchesPrice = priceFilter === 'all' || 
      (priceFilter === 'low' && booth.price < 2000) ||
      (priceFilter === 'medium' && booth.price >= 2000 && booth.price < 3000) ||
      (priceFilter === 'high' && booth.price >= 3000);

    return matchesSearch && matchesSize && matchesStatus && matchesPrice;
  });

  const indexOfLastBooth = page * boothsPerPage;
  const indexOfFirstBooth = indexOfLastBooth - boothsPerPage;
  const currentBooths = filteredBooths.slice(indexOfFirstBooth, indexOfLastBooth);

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'success';
      case 'assigned':
        return 'primary';
      case 'reserved':
        return 'warning';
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

  const getTrafficColor = (traffic) => {
    switch (traffic) {
      case 'Very High':
        return 'success';
      case 'High':
        return 'primary';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'default';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Typography variant="h3" gutterBottom sx={{ color: '#6366f1', mb: 4 }}>
            Exhibition Booths
          </Typography>
          
          {/* Search and Filter Skeleton */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={3}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
            <Grid item xs={12} md={2}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
            <Grid item xs={12} md={2}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
            <Grid item xs={12} md={2}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
            <Grid item xs={12} md={3}>
              <Skeleton variant="rectangular" height={56} />
            </Grid>
          </Grid>

          {/* Booth Cards Skeleton */}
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
            Exhibition Booths
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Find the perfect booth for your exhibition needs
          </Typography>
        </Box>

        {/* Search and Filters */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              placeholder="Search booths..."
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
          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Size</InputLabel>
              <Select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                label="Size"
              >
                <MenuItem value="all">All Sizes</MenuItem>
                <MenuItem value="6x6">6x6</MenuItem>
                <MenuItem value="8x8">8x8</MenuItem>
                <MenuItem value="10x10">10x10</MenuItem>
                <MenuItem value="12x12">12x12</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label="Status"
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="available">Available</MenuItem>
                <MenuItem value="assigned">Assigned</MenuItem>
                <MenuItem value="reserved">Reserved</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <InputLabel>Price</InputLabel>
              <Select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                label="Price"
              >
                <MenuItem value="all">All Prices</MenuItem>
                <MenuItem value="low">Under $2,000</MenuItem>
                <MenuItem value="medium">$2,000 - $3,000</MenuItem>
                <MenuItem value="high">Over $3,000</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterList />}
              onClick={() => {
                setSearchTerm('');
                setSizeFilter('all');
                setStatusFilter('all');
                setPriceFilter('all');
              }}
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>

        {/* Results Count */}
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Showing {currentBooths.length} of {filteredBooths.length} booths
          </Typography>
          {filteredBooths.length > 0 && (
            <Chip
              icon={<TrendingUp />}
              label={`${Math.round((filteredBooths.filter(b => b.status === 'assigned').length / filteredBooths.length) * 100)}% occupancy rate`}
              size="small"
              color="success"
            />
          )}
        </Box>

        {/* Booths Grid */}
        {currentBooths.length > 0 ? (
          <>
            <Grid container spacing={3}>
              {currentBooths.map((booth) => (
                <Grid item xs={12} sm={6} md={4} key={booth.id}>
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
                      image={booth.image}
                      alt={`Booth ${booth.boothNumber}`}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Chip
                          label={booth.status}
                          color={getStatusColor(booth.status)}
                          size="small"
                        />
                        <Chip
                          label={booth.category}
                          color={getCategoryColor(booth.category)}
                          size="small"
                          variant="outlined"
                        />
                        <Chip
                          label={booth.traffic}
                          color={getTrafficColor(booth.traffic)}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                      
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                        Booth {booth.boothNumber}
                      </Typography>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.5 }}>
                        {booth.description}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <SquareFoot sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {booth.size}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {booth.location}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Star sx={{ fontSize: 16, color: '#f59e0b' }} />
                        <Typography variant="caption" color="text.secondary">
                          {booth.rating}/5
                        </Typography>
                        <Typography variant="h6" color="primary" sx={{ ml: 'auto', fontWeight: 600 }}>
                          ${booth.price.toLocaleString()}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                        {booth.features.slice(0, 3).map((feature) => (
                          <Chip
                            key={feature}
                            label={feature}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '0.7rem' }}
                          />
                        ))}
                      </Box>
                      
                      {booth.exhibitor && (
                        <Box sx={{ 
                          p: 2, 
                          bgcolor: 'rgba(99, 102, 241, 0.08)', 
                          borderRadius: 1,
                          mb: 2 
                        }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <img 
                              src={booth.exhibitor.logo} 
                              alt={booth.exhibitor.name}
                              style={{ width: 24, height: 24, borderRadius: 4 }}
                            />
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {booth.exhibitor.name}
                            </Typography>
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            {booth.exhibitor.description}
                          </Typography>
                        </Box>
                      )}
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button
                        component={RouterLink}
                        to={`/booths/${booth.id}`}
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
            {filteredBooths.length > boothsPerPage && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={Math.ceil(filteredBooths.length / boothsPerPage)}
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
            No booths found matching your criteria. Try adjusting your search or filters.
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default Booths; 