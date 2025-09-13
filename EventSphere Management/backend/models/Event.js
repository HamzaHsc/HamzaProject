const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Event description is required'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  theme: {
    type: String,
    required: [true, 'Event theme is required'],
    trim: true
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  location: {
    venue: {
      type: String,
      required: [true, 'Venue name is required']
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'active', 'completed', 'cancelled'],
    default: 'draft'
  },
  capacity: {
    attendees: {
      type: Number,
      default: 0
    },
    exhibitors: {
      type: Number,
      default: 0
    }
  },
  pricing: {
    attendee: {
      earlyBird: Number,
      regular: Number,
      late: Number
    },
    exhibitor: {
      standard: Number,
      premium: Number,
      vip: Number
    }
  },
  categories: [{
    type: String,
    trim: true
  }],
  tags: [{
    type: String,
    trim: true
  }],
  images: [{
    url: String,
    caption: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  floorPlan: {
    image: String,
    booths: [{
      id: String,
      number: String,
      size: String,
      price: Number,
      status: {
        type: String,
        enum: ['available', 'reserved', 'occupied'],
        default: 'available'
      },
      coordinates: {
        x: Number,
        y: Number,
        width: Number,
        height: Number
      }
    }]
  },
  schedule: {
    sessions: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session'
    }],
    workshops: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session'
    }]
  },
  settings: {
    registrationOpen: {
      type: Boolean,
      default: true
    },
    exhibitorApplicationsOpen: {
      type: Boolean,
      default: true
    },
    publicVisibility: {
      type: Boolean,
      default: true
    },
    requireApproval: {
      type: Boolean,
      default: true
    }
  },
  analytics: {
    totalRegistrations: {
      type: Number,
      default: 0
    },
    totalExhibitors: {
      type: Number,
      default: 0
    },
    totalSessions: {
      type: Number,
      default: 0
    },
    totalBooths: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Index for efficient queries
eventSchema.index({ startDate: 1, status: 1 });
eventSchema.index({ organizer: 1 });
eventSchema.index({ 'location.city': 1, 'location.state': 1 });

// Virtual for event duration
eventSchema.virtual('duration').get(function() {
  return Math.ceil((this.endDate - this.startDate) / (1000 * 60 * 60 * 24));
});

// Virtual for registration status
eventSchema.virtual('isRegistrationOpen').get(function() {
  const now = new Date();
  return this.settings.registrationOpen && 
         this.status === 'published' && 
         now >= this.startDate && 
         now <= this.endDate;
});

// Ensure virtual fields are serialized
eventSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Event', eventSchema); 