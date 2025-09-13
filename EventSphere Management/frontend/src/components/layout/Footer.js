import React from 'react';
import { Box, Container, Typography, Link, Grid, IconButton } from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: 2,
        mt: 'auto',
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
              EventSphere
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.6 }}>
              The complete digital platform for managing large-scale expos and trade shows. 
              Connect organizers, exhibitors, and attendees seamlessly.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton 
                size="small" 
                sx={{ 
                  color: 'white', 
                  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' } 
                }}
              >
                <Facebook />
              </IconButton>
              <IconButton 
                size="small" 
                sx={{ 
                  color: 'white', 
                  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' } 
                }}
              >
                <Twitter />
              </IconButton>
              <IconButton 
                size="small" 
                sx={{ 
                  color: 'white', 
                  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' } 
                }}
              >
                <Instagram />
              </IconButton>
              <IconButton 
                size="small" 
                sx={{ 
                  color: 'white', 
                  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' } 
                }}
              >
                <LinkedIn />
              </IconButton>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Quick Links
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/events" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Events
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/about" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  About Us
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/contact" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Contact
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/help" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Help Center
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/privacy" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Privacy Policy
                </Link>
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Services
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/event-management" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Event Management
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/booth-management" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Booth Management
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/attendee-engagement" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Attendee Engagement
                </Link>
              </Box>
              <Box component="li" sx={{ mb: 1.5 }}>
                <Link 
                  href="/analytics" 
                  sx={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    opacity: 0.8,
                    '&:hover': { 
                      opacity: 1,
                      textDecoration: 'underline' 
                    }
                  }}
                >
                  Analytics & Reports
                </Link>
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
              Contact Info
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Email sx={{ mr: 1, fontSize: 20, opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  support@eventsphere.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Phone sx={{ mr: 1, fontSize: 20, opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                <LocationOn sx={{ mr: 1, fontSize: 20, opacity: 0.8, mt: 0.2 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  123 Event Street<br />
                  Innovation City, IC 12345
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
        
        <Box sx={{ 
          mt: 4, 
          pt: 3, 
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center'
        }}>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} EventSphere Management. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer; 