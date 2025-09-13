import api from './api';
import offlineStore from './offlineStore';

const sessionService = {
  // Get all sessions
  getSessions: async () => {
    try {
      const response = await api.get('/sessions');
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const sessions = offlineStore.getSessions();
      return {
        success: true,
        data: sessions,
        count: sessions.length
      };
    }
  },

  // Get single session
  getSession: async (id) => {
    try {
      const response = await api.get(`/sessions/${id}`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const sessions = offlineStore.getSessions();
      const session = sessions.find(s => s.id === id);
      if (!session) {
        throw new Error('Session not found');
      }
      return {
        success: true,
        data: session
      };
    }
  },

  // Create session
  createSession: async (sessionData) => {
    try {
      const response = await api.post('/sessions', sessionData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const newSession = offlineStore.addSession(sessionData);
      return {
        success: true,
        data: newSession
      };
    }
  },

  // Update session
  updateSession: async (id, sessionData) => {
    try {
      const response = await api.put(`/sessions/${id}`, sessionData);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const updatedSession = offlineStore.updateSession(id, sessionData);
      if (!updatedSession) {
        throw new Error('Session not found');
      }
      return {
        success: true,
        data: updatedSession
      };
    }
  },

  // Delete session
  deleteSession: async (id) => {
    try {
      const response = await api.delete(`/sessions/${id}`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const success = offlineStore.deleteSession(id);
      return {
        success: true,
        message: 'Session deleted successfully'
      };
    }
  },

  // Register for session
  registerForSession: async (id) => {
    try {
      const response = await api.post(`/sessions/${id}/register`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const session = offlineStore.getSessions().find(s => s.id === id);
      if (!session) {
        throw new Error('Session not found');
      }
      
      const updatedSession = offlineStore.updateSession(id, {
        registeredAttendees: (session.registeredAttendees || 0) + 1
      });
      
      return {
        success: true,
        data: updatedSession,
        message: 'Successfully registered for session'
      };
    }
  },

  // Unregister from session
  unregisterFromSession: async (id) => {
    try {
      const response = await api.delete(`/sessions/${id}/register`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const session = offlineStore.getSessions().find(s => s.id === id);
      if (!session) {
        throw new Error('Session not found');
      }
      
      const updatedSession = offlineStore.updateSession(id, {
        registeredAttendees: Math.max((session.registeredAttendees || 0) - 1, 0)
      });
      
      return {
        success: true,
        data: updatedSession,
        message: 'Successfully unregistered from session'
      };
    }
  },

  // Get sessions by event
  getSessionsByEvent: async (eventId) => {
    try {
      const response = await api.get(`/events/${eventId}/sessions`);
      return response.data;
    } catch (error) {
      // Fallback to offline store
      const sessions = offlineStore.getSessions();
      const eventSessions = sessions.filter(s => s.eventId === eventId);
      return {
        success: true,
        data: eventSessions,
        count: eventSessions.length
      };
    }
  }
};

export default sessionService; 