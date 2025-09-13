// Offline Data Store - Manages all data in localStorage
class OfflineStore {
  constructor() {
    this.initializeData();
  }

  // Initialize default data if not exists
  initializeData() {
    if (!localStorage.getItem('offline_events')) {
      localStorage.setItem('offline_events', JSON.stringify([
        {
          id: 'event-1',
          title: 'Tech Expo 2024',
          description: 'The biggest technology exhibition of the year',
          theme: 'Innovation & Technology',
          startDate: '2024-03-15T09:00:00Z',
          endDate: '2024-03-17T18:00:00Z',
          location: {
            venue: 'Convention Center',
            address: {
              street: '123 Tech Street',
              city: 'San Francisco',
              state: 'CA',
              zipCode: '94105',
              country: 'USA'
            }
          },
          status: 'active',
          capacity: {
            attendees: 1000,
            exhibitors: 50
          },
          pricing: {
            attendee: { earlyBird: 50, regular: 75, late: 100 },
            exhibitor: { standard: 500, premium: 1000, vip: 2000 }
          },
          categories: ['Technology', 'Innovation', 'Startups'],
          tags: ['tech', 'innovation', 'startup'],
          analytics: {
            totalRegistrations: 450,
            totalExhibitors: 25,
            totalSessions: 15,
            totalBooths: 50
          }
        },
        {
          id: 'event-2',
          title: 'Business Summit 2024',
          description: 'Annual business conference and networking event',
          theme: 'Business & Networking',
          startDate: '2024-04-20T08:00:00Z',
          endDate: '2024-04-22T17:00:00Z',
          location: {
            venue: 'Business Center',
            address: {
              street: '456 Business Ave',
              city: 'New York',
              state: 'NY',
              zipCode: '10001',
              country: 'USA'
            }
          },
          status: 'upcoming',
          capacity: {
            attendees: 800,
            exhibitors: 40
          },
          pricing: {
            attendee: { earlyBird: 40, regular: 60, late: 80 },
            exhibitor: { standard: 400, premium: 800, vip: 1500 }
          },
          categories: ['Business', 'Networking', 'Leadership'],
          tags: ['business', 'networking', 'leadership'],
          analytics: {
            totalRegistrations: 320,
            totalExhibitors: 18,
            totalSessions: 12,
            totalBooths: 40
          }
        }
      ]));
    }

    if (!localStorage.getItem('offline_booths')) {
      localStorage.setItem('offline_booths', JSON.stringify([
        {
          id: 'booth-1',
          eventId: 'event-1',
          number: 'A1',
          size: '10x10',
          price: 1000,
          status: 'occupied',
          exhibitor: {
            id: 'exhibitor-1',
            name: 'TechCorp',
            email: 'contact@techcorp.com',
            phone: '+1234567890'
          },
          setup: {
            companyName: 'TechCorp',
            products: ['AI Solutions', 'Cloud Services', 'Mobile Apps'],
            staff: [
              { name: 'John Smith', position: 'CEO', email: 'john@techcorp.com' },
              { name: 'Sarah Johnson', position: 'CTO', email: 'sarah@techcorp.com' }
            ],
            description: 'Leading technology solutions provider'
          }
        },
        {
          id: 'booth-2',
          eventId: 'event-1',
          number: 'A2',
          size: '10x10',
          price: 1000,
          status: 'available',
          exhibitor: null,
          setup: null
        },
        {
          id: 'booth-3',
          eventId: 'event-1',
          number: 'B1',
          size: '20x10',
          price: 2000,
          status: 'reserved',
          exhibitor: {
            id: 'exhibitor-2',
            name: 'InnovateLab',
            email: 'info@innovatelab.com',
            phone: '+1987654321'
          },
          setup: {
            companyName: 'InnovateLab',
            products: ['Research Tools', 'Analytics Platform'],
            staff: [
              { name: 'Mike Wilson', position: 'Founder', email: 'mike@innovatelab.com' }
            ],
            description: 'Innovative research and analytics solutions'
          }
        }
      ]));
    }

    if (!localStorage.getItem('offline_sessions')) {
      localStorage.setItem('offline_sessions', JSON.stringify([
        {
          id: 'session-1',
          eventId: 'event-1',
          title: 'Future of AI in Business',
          description: 'Exploring how artificial intelligence is transforming business operations',
          speaker: {
            name: 'Dr. Emily Chen',
            company: 'TechCorp',
            position: 'AI Research Director',
            email: 'emily@techcorp.com'
          },
          startTime: '2024-03-15T10:00:00Z',
          endTime: '2024-03-15T11:30:00Z',
          location: 'Main Hall A',
          capacity: 200,
          registeredAttendees: 150,
          category: 'Technology',
          tags: ['AI', 'Business', 'Innovation']
        },
        {
          id: 'session-2',
          eventId: 'event-1',
          title: 'Startup Success Stories',
          description: 'Learn from successful entrepreneurs and their journey',
          speaker: {
            name: 'Alex Rodriguez',
            company: 'StartupHub',
            position: 'Founder & CEO',
            email: 'alex@startuphub.com'
          },
          startTime: '2024-03-15T14:00:00Z',
          endTime: '2024-03-15T15:30:00Z',
          location: 'Conference Room B',
          capacity: 100,
          registeredAttendees: 85,
          category: 'Business',
          tags: ['Startup', 'Entrepreneurship', 'Success']
        }
      ]));
    }

    if (!localStorage.getItem('offline_messages')) {
      localStorage.setItem('offline_messages', JSON.stringify([
        {
          id: 'msg-1',
          sender: 'admin@eventsphere.com',
          recipient: 'contact@techcorp.com',
          subject: 'Booth Assignment Confirmed',
          content: 'Your booth A1 has been successfully assigned for Tech Expo 2024.',
          timestamp: '2024-02-15T10:30:00Z',
          read: false,
          type: 'notification'
        },
        {
          id: 'msg-2',
          sender: 'contact@techcorp.com',
          recipient: 'admin@eventsphere.com',
          subject: 'Setup Requirements',
          content: 'We need additional electrical outlets for our booth setup.',
          timestamp: '2024-02-16T14:20:00Z',
          read: true,
          type: 'inquiry'
        }
      ]));
    }

    if (!localStorage.getItem('offline_feedback')) {
      localStorage.setItem('offline_feedback', JSON.stringify([
        {
          id: 'feedback-1',
          userId: 'user-1',
          eventId: 'event-1',
          rating: 5,
          comment: 'Excellent event organization and great networking opportunities!',
          category: 'general',
          timestamp: '2024-03-17T16:00:00Z',
          status: 'submitted'
        },
        {
          id: 'feedback-2',
          userId: 'user-2',
          eventId: 'event-1',
          rating: 4,
          comment: 'Good sessions but could use more interactive workshops.',
          category: 'sessions',
          timestamp: '2024-03-17T15:30:00Z',
          status: 'submitted'
        }
      ]));
    }
  }

  // Generic CRUD operations
  getData(key) {
    try {
      return JSON.parse(localStorage.getItem(`offline_${key}`) || '[]');
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error);
      return [];
    }
  }

  setData(key, data) {
    try {
      localStorage.setItem(`offline_${key}`, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error(`Error writing ${key} to localStorage:`, error);
      return false;
    }
  }

  addData(key, item) {
    const data = this.getData(key);
    const newItem = { ...item, id: `${key}-${Date.now()}` };
    data.push(newItem);
    this.setData(key, data);
    return newItem;
  }

  updateData(key, id, updates) {
    const data = this.getData(key);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
      data[index] = { ...data[index], ...updates };
      this.setData(key, data);
      return data[index];
    }
    return null;
  }

  deleteData(key, id) {
    const data = this.getData(key);
    const filteredData = data.filter(item => item.id !== id);
    this.setData(key, filteredData);
    return true;
  }

  // Specific data operations
  getEvents() {
    return this.getData('events');
  }

  addEvent(event) {
    return this.addData('events', event);
  }

  updateEvent(id, updates) {
    return this.updateData('events', id, updates);
  }

  deleteEvent(id) {
    return this.deleteData('events', id);
  }

  getBooths() {
    return this.getData('booths');
  }

  addBooth(booth) {
    return this.addData('booths', booth);
  }

  updateBooth(id, updates) {
    return this.updateData('booths', id, updates);
  }

  deleteBooth(id) {
    return this.deleteData('booths', id);
  }

  getSessions() {
    return this.getData('sessions');
  }

  addSession(session) {
    return this.addData('sessions', session);
  }

  updateSession(id, updates) {
    return this.updateData('sessions', id, updates);
  }

  deleteSession(id) {
    return this.deleteData('sessions', id);
  }

  getMessages() {
    return this.getData('messages');
  }

  addMessage(message) {
    return this.addData('messages', message);
  }

  getFeedback() {
    return this.getData('feedback');
  }

  addFeedback(feedback) {
    return this.addData('feedback', feedback);
  }

  // Analytics and statistics
  getStats() {
    const events = this.getEvents();
    const booths = this.getBooths();
    const sessions = this.getSessions();
    
    return {
      totalEvents: events.length,
      totalBooths: booths.length,
      totalSessions: sessions.length,
      totalRevenue: events.reduce((sum, event) => sum + (event.pricing?.exhibitor?.standard || 0), 0),
      activeEvents: events.filter(e => e.status === 'active').length,
      upcomingEvents: events.filter(e => e.status === 'upcoming').length
    };
  }
}

export default new OfflineStore(); 