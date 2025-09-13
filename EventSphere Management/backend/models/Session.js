const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Session title is required'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Session description is required'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  type: {
    type: String,
    enum: ['session', 'workshop', 'keynote', 'panel', 'networking'],
    default: 'session'
  },
  startTime: {
    type: Date,
    required: [true, 'Start time is required']
  },
  endTime: {
    type: Date,
    required: [true, 'End time is required']
  },
  location: {
    venue: String,
    room: String,
    capacity: Number
  },
  speakers: [{
    name: {
      type: String,
      required: true
    },
    title: String,
    company: String,
    bio: String,
    avatar: String,
    email: String,
    linkedin: String,
    twitter: String
  }],
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'cancelled'],
    default: 'draft'
  },
  category: {
    type: String,
    required: [true, 'Session category is required'],
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  capacity: {
    type: Number,
    default: 0
  },
  registration: {
    isRequired: {
      type: Boolean,
      default: false
    },
    isFree: {
      type: Boolean,
      default: true
    },
    price: {
      type: Number,
      default: 0
    },
    maxAttendees: {
      type: Number,
      default: 0
    },
    registeredAttendees: [{
      attendee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      registeredAt: {
        type: Date,
        default: Date.now
      },
      status: {
        type: String,
        enum: ['registered', 'attended', 'cancelled'],
        default: 'registered'
      }
    }]
  },
  materials: [{
    name: String,
    type: {
      type: String,
      enum: ['document', 'video', 'presentation', 'link']
    },
    url: String,
    description: String
  }],
  analytics: {
    registrations: {
      type: Number,
      default: 0
    },
    attendance: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0
    },
    totalRatings: {
      type: Number,
      default: 0
    }
  },
  feedback: [{
    attendee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comment: String,
    submittedAt: {
      type: Date,
      default: Date.now
    }
  }],
  requirements: {
    prerequisites: [String],
    materials: [String],
    equipment: [String]
  },
  notes: {
    internal: String,
    public: String
  }
}, {
  timestamps: true
});

// Index for efficient queries
sessionSchema.index({ event: 1, startTime: 1 });
sessionSchema.index({ organizer: 1 });
sessionSchema.index({ type: 1, status: 1 });

// Virtual for session duration in minutes
sessionSchema.virtual('duration').get(function() {
  return Math.ceil((this.endTime - this.startTime) / (1000 * 60));
});

// Virtual for registration status
sessionSchema.virtual('isRegistrationOpen').get(function() {
  const now = new Date();
  return this.status === 'published' && 
         now < this.startTime &&
         (this.registration.maxAttendees === 0 || 
          this.registration.registeredAttendees.length < this.registration.maxAttendees);
});

// Virtual for session availability
sessionSchema.virtual('isAvailable').get(function() {
  const now = new Date();
  return this.status === 'published' && now < this.endTime;
});

// Ensure virtual fields are serialized
sessionSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Session', sessionSchema); 