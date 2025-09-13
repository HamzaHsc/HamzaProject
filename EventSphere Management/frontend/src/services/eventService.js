import api from './api';
import offlineStore from './offlineStore';

const eventService = {
  // Get all events
  getEvents: async () => {
    try {
      const response = await api.get('/events');
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const events = offlineStore.getEvents();
      return {
        success: true,
        data: events,
        count: events.length
      };
    }
  },

  // Get single event
  getEvent: async (id) => {
    try {
      const response = await api.get(`/events/${id}`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const events = offlineStore.getEvents();
      const event = events.find(e => e.id === id);
      if (!event) {
        throw new Error('Event not found');
      }
      return {
        success: true,
        data: event
      };
    }
  },

  // Create event
  createEvent: async (eventData) => {
    try {
      const response = await api.post('/events', eventData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const newEvent = offlineStore.addEvent(eventData);
      return {
        success: true,
        data: newEvent
      };
    }
  },

  // Update event
  updateEvent: async (id, eventData) => {
    try {
      const response = await api.put(`/events/${id}`, eventData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const updatedEvent = offlineStore.updateEvent(id, eventData);
      if (!updatedEvent) {
        throw new Error('Event not found');
      }
      return {
        success: true,
        data: updatedEvent
      };
    }
  },

  // Delete event
  deleteEvent: async (id) => {
    try {
      const response = await api.delete(`/events/${id}`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const success = offlineStore.deleteEvent(id);
      return {
        success: true,
        message: 'Event deleted successfully'
      };
    }
  },

  // Get event statistics
  getEventStats: async () => {
    try {
      const response = await api.get('/events/stats');
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const stats = offlineStore.getStats();
      return {
        success: true,
        data: stats
      };
    }
  }
};

export default eventService; 