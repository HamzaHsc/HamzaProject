import api from './api';
import offlineStore from './offlineStore';

// Mock data for offline mode
const mockUsers = [
  {
    id: 'mock-admin-id',
    email: 'admin@eventsphere.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    isVerified: true,
    isApproved: true,
    phone: '+1234567890',
    company: 'EventSphere',
    position: 'Administrator'
  }
];

// Check if we're in offline mode (no backend connection)
const isOfflineMode = () => {
  // Check if we're running on localhost and if API is available
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  
  // For now, let's enable offline mode for demonstration
  // In a real app, you'd check if the API is actually reachable
  return true; // Force offline mode for demo
};

// Generate mock JWT token
const generateMockToken = (user) => {
  const payload = {
    id: user.id,
    role: user.role,
    email: user.email
  };
  return btoa(JSON.stringify(payload)); // Simple base64 encoding for demo
};

const authService = {
  // Register user
  register: async (userData) => {
    if (isOfflineMode()) {
      // Mock registration for offline mode
      const newUser = {
        id: `mock-user-${Date.now()}`,
        ...userData,
        isVerified: true,
        isApproved: userData.role === 'admin' ? true : false,
        createdAt: new Date().toISOString()
      };
      
      // Add to mock users
      mockUsers.push(newUser);
      
      const token = generateMockToken(newUser);
      
      return {
        success: true,
        token,
        user: newUser
      };
    }
    
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  login: async (userData) => {
    if (isOfflineMode()) {
      // Mock login for offline mode
      const user = mockUsers.find(u => u.email === userData.email);
      
      if (!user) {
        // Check for admin login
        if (userData.email === 'admin@eventsphere.com' && userData.password === 'admin123') {
          const adminUser = mockUsers.find(u => u.email === 'admin@eventsphere.com');
          const token = generateMockToken(adminUser);
          return {
            success: true,
            token,
            user: adminUser
          };
        }
        throw new Error('Invalid credentials');
      }
      
      const token = generateMockToken(user);
      return {
        success: true,
        token,
        user
      };
    }
    
    const response = await api.post('/auth/login', userData);
    return response.data;
  },

  // Logout user
  logout: async () => {
    if (isOfflineMode()) {
      return { success: true, message: 'Logged out successfully' };
    }
    
    const response = await api.post('/auth/logout');
    return response.data;
  },

  // Get current user
  getCurrentUser: async () => {
    if (isOfflineMode()) {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No token found');
      }
      
      try {
        const payload = JSON.parse(atob(token));
        const user = mockUsers.find(u => u.id === payload.id);
        if (!user) {
          throw new Error('User not found');
        }
        return user;
      } catch (error) {
        throw new Error('Invalid token');
      }
    }
    
    const response = await api.get('/auth/me');
    return response.data.data;
  },

  // Update profile
  updateProfile: async (userData) => {
    if (isOfflineMode()) {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No token found');
      }
      
      const payload = JSON.parse(atob(token));
      const userIndex = mockUsers.findIndex(u => u.id === payload.id);
      
      if (userIndex === -1) {
        throw new Error('User not found');
      }
      
      mockUsers[userIndex] = { ...mockUsers[userIndex], ...userData };
      return mockUsers[userIndex];
    }
    
    const response = await api.put('/auth/profile', userData);
    return response.data.data;
  },

  // Update password
  updatePassword: async (passwordData) => {
    if (isOfflineMode()) {
      return {
        success: true,
        message: 'Password updated successfully'
      };
    }
    
    const response = await api.put('/auth/password', passwordData);
    return response.data;
  },

  // Forgot password
  forgotPassword: async (email) => {
    if (isOfflineMode()) {
      return {
        success: true,
        message: 'Password reset email sent (mock)'
      };
    }
    
    const response = await api.post('/auth/forgotpassword', { email });
    return response.data;
  },

  // Reset password
  resetPassword: async (token, password) => {
    if (isOfflineMode()) {
      return {
        success: true,
        message: 'Password reset successfully (mock)'
      };
    }
    
    const response = await api.put(`/auth/resetpassword/${token}`, { password });
    return response.data;
  },

  // Verify email
  verifyEmail: async (token) => {
    if (isOfflineMode()) {
      return {
        success: true,
        message: 'Email verified successfully (mock)'
      };
    }
    
    const response = await api.get(`/auth/verify/${token}`);
    return response.data;
  },
};

export default authService; 