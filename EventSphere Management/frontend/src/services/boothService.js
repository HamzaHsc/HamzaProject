import api from './api';
import offlineStore from './offlineStore';

const boothService = {
  // Get all booths
  getBooths: async () => {
    try {
      const response = await api.get('/booths');
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const booths = offlineStore.getBooths();
      return {
        success: true,
        data: booths,
        count: booths.length
      };
    }
  },

  // Get single booth
  getBooth: async (id) => {
    try {
      const response = await api.get(`/booths/${id}`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const booths = offlineStore.getBooths();
      const booth = booths.find(b => b.id === id);
      if (!booth) {
        throw new Error('Booth not found');
      }
      return {
        success: true,
        data: booth
      };
    }
  },

  // Create booth
  createBooth: async (boothData) => {
    try {
      const response = await api.post('/booths', boothData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const newBooth = offlineStore.addBooth(boothData);
      return {
        success: true,
        data: newBooth
      };
    }
  },

  // Update booth
  updateBooth: async (id, boothData) => {
    try {
      const response = await api.put(`/booths/${id}`, boothData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const updatedBooth = offlineStore.updateBooth(id, boothData);
      if (!updatedBooth) {
        throw new Error('Booth not found');
      }
      return {
        success: true,
        data: updatedBooth
      };
    }
  },

  // Delete booth
  deleteBooth: async (id) => {
    try {
      const response = await api.delete(`/booths/${id}`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const success = offlineStore.deleteBooth(id);
      return {
        success: true,
        message: 'Booth deleted successfully'
      };
    }
  },

  // Assign booth
  assignBooth: async (id, exhibitorData) => {
    try {
      const response = await api.put(`/booths/${id}/assign`, exhibitorData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const updatedBooth = offlineStore.updateBooth(id, {
        status: 'occupied',
        exhibitor: exhibitorData
      });
      return {
        success: true,
        data: updatedBooth
      };
    }
  },

  // Reserve booth
  reserveBooth: async (id, reservationData) => {
    try {
      const response = await api.post(`/booths/${id}/reserve`, reservationData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const updatedBooth = offlineStore.updateBooth(id, {
        status: 'reserved',
        exhibitor: reservationData
      });
      return {
        success: true,
        data: updatedBooth
      };
    }
  },

  // Get booths by event
  getBoothsByEvent: async (eventId) => {
    try {
      const response = await api.get(`/events/${eventId}/booths`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const booths = offlineStore.getBooths();
      const eventBooths = booths.filter(b => b.eventId === eventId);
      return {
        success: true,
        data: eventBooths,
        count: eventBooths.length
      };
    }
  }
};

export default boothService; 