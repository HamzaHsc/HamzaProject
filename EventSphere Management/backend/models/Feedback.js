const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Please add a user']
  },
  event: {
    type: mongoose.Schema.ObjectId,
    ref: 'Event',
    required: function() {
      return !this.session; // Event is required if session is not provided
    }
  },
  session: {
    type: mongoose.Schema.ObjectId,
    ref: 'Session'
  },
  type: {
    type: String,
    required: [true, 'Please add a feedback type'],
    enum: ['general', 'event', 'session', 'booth', 'technical', 'suggestion', 'complaint'],
    default: 'general'
  },
  title: {
    type: String,
    required: [true, 'Please add a feedback title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  rating: {
    type: Number,
    required: [true, 'Please add a rating'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['overall', 'organization', 'content', 'speakers', 'venue', 'logistics', 'technology', 'food', 'other'],
    default: 'overall'
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'resolved', 'closed'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  tags: [{
    type: String,
    trim: true
  }],
  isAnonymous: {
    type: Boolean,
    default: false
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  adminResponse: {
    message: {
      type: String,
      maxlength: [500, 'Response cannot be more than 500 characters']
    },
    respondedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    respondedAt: {
      type: Date
    }
  },
  attachments: [{
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    url: String
  }],
  helpfulCount: {
    type: Number,
    default: 0
  },
  helpfulUsers: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for better query performance
FeedbackSchema.index({ user: 1, createdAt: -1 });
FeedbackSchema.index({ event: 1, createdAt: -1 });
FeedbackSchema.index({ session: 1, createdAt: -1 });
FeedbackSchema.index({ type: 1, status: 1 });
FeedbackSchema.index({ rating: 1 });

// Virtual for average rating
FeedbackSchema.virtual('averageRating').get(function() {
  return this.rating;
});

// Pre-save middleware to update timestamps
FeedbackSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Method to mark feedback as helpful
FeedbackSchema.methods.markHelpful = function(userId) {
  if (!this.helpfulUsers.includes(userId)) {
    this.helpfulUsers.push(userId);
    this.helpfulCount = this.helpfulUsers.length;
  }
  return this.save();
};

// Method to unmark feedback as helpful
FeedbackSchema.methods.unmarkHelpful = function(userId) {
  this.helpfulUsers = this.helpfulUsers.filter(id => id.toString() !== userId.toString());
  this.helpfulCount = this.helpfulUsers.length;
  return this.save();
};

// Static method to get feedback statistics
FeedbackSchema.statics.getStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        totalFeedback: { $sum: 1 },
        averageRating: { $avg: '$rating' },
        pendingCount: {
          $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
        },
        resolvedCount: {
          $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] }
        }
      }
    }
  ]);
};

// Static method to get feedback by rating
FeedbackSchema.statics.getByRating = function(rating) {
  return this.find({ rating: rating })
    .populate('user', 'firstName lastName')
    .populate('event', 'title')
    .populate('session', 'title')
    .sort({ createdAt: -1 });
};

module.exports = mongoose.model('Feedback', FeedbackSchema); 