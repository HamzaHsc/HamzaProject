const Feedback = require('../models/Feedback');
const Event = require('../models/Event');
const Session = require('../models/Session');
const ErrorResponse = require('../utils/errorResponse');
const { validationResult } = require('express-validator');

// @desc    Get all feedback (Admin only)
// @route   GET /api/feedback
// @access  Private (Admin only)
exports.getFeedback = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, type, rating, eventId, sessionId } = req.query;
    
    let query = {};
    
    // Filter by type
    if (type) {
      query.type = type;
    }
    
    // Filter by rating
    if (rating) {
      query.rating = parseInt(rating);
    }
    
    // Filter by event
    if (eventId) {
      query.event = eventId;
    }
    
    // Filter by session
    if (sessionId) {
      query.session = sessionId;
    }

    const feedback = await Feedback.find(query)
      .populate('user', 'firstName lastName email')
      .populate('event', 'title date')
      .populate('session', 'title startTime')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Feedback.countDocuments(query);

    res.status(200).json({
      success: true,
      count: feedback.length,
      total,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit)
      },
      data: feedback
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single feedback
// @route   GET /api/feedback/:id
// @access  Private
exports.getFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id)
      .populate('user', 'firstName lastName email')
      .populate('event', 'title date location')
      .populate('session', 'title startTime location');

    if (!feedback) {
      return next(new ErrorResponse(`Feedback not found with id of ${req.params.id}`, 404));
    }

    // Check if user is authorized to view this feedback
    if (feedback.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse(`Not authorized to view this feedback`, 401));
    }

    res.status(200).json({
      success: true,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new feedback
// @route   POST /api/feedback
// @access  Private
exports.createFeedback = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    // Add user to req.body
    req.body.user = req.user.id;

    const feedback = await Feedback.create(req.body);

    res.status(201).json({
      success: true,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update feedback
// @route   PUT /api/feedback/:id
// @access  Private
exports.updateFeedback = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    let feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return next(new ErrorResponse(`Feedback not found with id of ${req.params.id}`, 404));
    }

    // Make sure user is feedback owner or admin
    if (feedback.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse(`User ${req.user.id} is not authorized to update this feedback`, 401));
    }

    feedback = await Feedback.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete feedback
// @route   DELETE /api/feedback/:id
// @access  Private
exports.deleteFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return next(new ErrorResponse(`Feedback not found with id of ${req.params.id}`, 404));
    }

    // Make sure user is feedback owner or admin
    if (feedback.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse(`User ${req.user.id} is not authorized to delete this feedback`, 401));
    }

    await feedback.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's feedback
// @route   GET /api/feedback/my-feedback
// @access  Private
exports.getMyFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.find({ user: req.user.id })
      .populate('event', 'title date')
      .populate('session', 'title startTime')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: feedback.length,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get feedback by event
// @route   GET /api/events/:eventId/feedback
// @access  Public
exports.getFeedbackByEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const { rating, type } = req.query;

    let query = { event: eventId };

    // Filter by rating
    if (rating) {
      query.rating = parseInt(rating);
    }

    // Filter by type
    if (type) {
      query.type = type;
    }

    const feedback = await Feedback.find(query)
      .populate('user', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: feedback.length,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get feedback by session
// @route   GET /api/sessions/:sessionId/feedback
// @access  Public
exports.getFeedbackBySession = async (req, res, next) => {
  try {
    const { sessionId } = req.params;
    const { rating, type } = req.query;

    let query = { session: sessionId };

    // Filter by rating
    if (rating) {
      query.rating = parseInt(rating);
    }

    // Filter by type
    if (type) {
      query.type = type;
    }

    const feedback = await Feedback.find(query)
      .populate('user', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: feedback.length,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
}; 