const mongoose = require('mongoose');

const boothSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  number: {
    type: String,
    required: [true, 'Booth number is required'],
    trim: true
  },
  size: {
    type: String,
    required: [true, 'Booth size is required'],
    enum: ['small', 'medium', 'large', 'premium', 'vip']
  },
  price: {
    type: Number,
    required: [true, 'Booth price is required'],
    min: [0, 'Price cannot be negative']
  },
  status: {
    type: String,
    enum: ['available', 'reserved', 'occupied', 'maintenance'],
    default: 'available'
  },
  exhibitor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  location: {
    section: String,
    row: String,
    coordinates: {
      x: Number,
      y: Number,
      width: Number,
      height: Number
    }
  },
  amenities: [{
    type: String,
    enum: ['electricity', 'internet', 'furniture', 'lighting', 'storage', 'display']
  }],
  setup: {
    companyName: String,
    companyLogo: String,
    description: String,
    products: [{
      name: String,
      description: String,
      image: String,
      price: Number
    }],
    staff: [{
      name: String,
      position: String,
      email: String,
      phone: String
    }],
    images: [{
      url: String,
      caption: String,
      isPrimary: {
        type: Boolean,
        default: false
      }
    }],
    documents: [{
      name: String,
      url: String,
      type: String
    }]
  },
  analytics: {
    visits: {
      type: Number,
      default: 0
    },
    leads: {
      type: Number,
      default: 0
    },
    interactions: {
      type: Number,
      default: 0
    },
    averageTime: {
      type: Number,
      default: 0
    }
  },
  reservations: [{
    exhibitor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    requestedAt: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    approvedAt: Date,
    notes: String
  }],
  maintenance: {
    issues: [{
      type: String,
      enum: ['electrical', 'plumbing', 'structural', 'cleaning', 'other'],
      description: String,
      reportedAt: {
        type: Date,
        default: Date.now
      },
      status: {
        type: String,
        enum: ['reported', 'in-progress', 'resolved'],
        default: 'reported'
      },
      resolvedAt: Date,
      notes: String
    }]
  }
}, {
  timestamps: true
});

// Index for efficient queries
boothSchema.index({ event: 1, number: 1 }, { unique: true });
boothSchema.index({ event: 1, status: 1 });
boothSchema.index({ exhibitor: 1 });

// Virtual for booth availability
boothSchema.virtual('isAvailable').get(function() {
  return this.status === 'available';
});

// Virtual for booth occupancy
boothSchema.virtual('isOccupied').get(function() {
  return this.status === 'occupied' && this.exhibitor;
});

// Ensure virtual fields are serialized
boothSchema.set('toJSON', {
  virtuals: true
});

module.exports = mongoose.model('Booth', boothSchema); 