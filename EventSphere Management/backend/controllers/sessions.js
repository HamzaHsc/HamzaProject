const Session = require('../models/Session');
const Event = require('../models/Event');
const ErrorResponse = require('../utils/errorResponse');
const { validationResult } = require('express-validator');

// @desc    Get all sessions
// @route   GET /api/sessions
// @access  Public
exports.getSessions = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, eventId, speaker, category, date } = req.query;
    
    let query = {};
    
    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { speaker: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by event
    if (eventId) {
      query.event = eventId;
    }
    
    // Filter by speaker
    if (speaker) {
      query.speaker = { $regex: speaker, $options: 'i' };
    }
    
    // Filter by category
    if (category) {
      query.category = category;
    }
    
    // Filter by date
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.startTime = { $gte: startDate, $lt: endDate };
    }

    const sessions = await Session.find(query)
      .populate('event', 'title date location')
      .populate('organizer', 'firstName lastName email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ startTime: 1 });

    const total = await Session.countDocuments(query);

    res.status(200).json({
      success: true,
      count: sessions.length,
      total,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit)
      },
      data: sessions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single session
// @route   GET /api/sessions/:id
// @access  Public
exports.getSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id)
      .populate('event', 'title date location theme')
      .populate('organizer', 'firstName lastName email')
      .populate('registeredAttendees', 'firstName lastName email');

    if (!session) {
      return next(new ErrorResponse(`Session not found with id of ${req.params.id}`, 404));
    }

    res.status(200).json({
      success: true,
      data: session
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new session
// @route   POST /api/sessions
// @access  Private (Admin only)
exports.createSession = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    // Add organizer to req.body
    req.body.organizer = req.user.id;

    const session = await Session.create(req.body);

    res.status(201).json({
      success: true,
      data: session
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update session
// @route   PUT /api/sessions/:id
// @access  Private (Admin only)
exports.updateSession = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    let session = await Session.findById(req.params.id);

    if (!session) {
      return next(new ErrorResponse(`Session not found with id of ${req.params.id}`, 404));
    }

    // Make sure user is session organizer or admin
    if (session.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse(`User ${req.user.id} is not authorized to update this session`, 401));
    }

    session = await Session.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: session
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete session
// @route   DELETE /api/sessions/:id
// @access  Private (Admin only)
exports.deleteSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);

    if (!session) {
      return next(new ErrorResponse(`Session not found with id of ${req.params.id}`, 404));
    }

    // Make sure user is session organizer or admin
    if (session.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorResponse(`User ${req.user.id} is not authorized to delete this session`, 401));
    }

    await session.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get sessions by organizer
// @route   GET /api/sessions/my-sessions
// @access  Private
exports.getMySessions = async (req, res, next) => {
  try {
    const sessions = await Session.find({ organizer: req.user.id })
      .populate('event', 'title date location')
      .sort({ startTime: 1 });

    res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Register for session
// @route   POST /api/sessions/:id/register
// @access  Private
exports.registerForSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);

    if (!session) {
      return next(new ErrorResponse(`Session not found with id of ${req.params.id}`, 404));
    }

    // Check if user is already registered
    if (session.registeredAttendees.includes(req.user.id)) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered for this session'
      });
    }

    // Check if session is at capacity
    if (session.registeredAttendees.length >= session.capacity) {
      return res.status(400).json({
        success: false,
        message: 'Session is at capacity'
      });
    }

    session.registeredAttendees.push(req.user.id);
    await session.save();

    res.status(200).json({
      success: true,
      message: 'Successfully registered for session'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Unregister from session
// @route   DELETE /api/sessions/:id/register
// @access  Private
exports.unregisterFromSession = async (req, res, next) => {
  try {
    const session = await Session.findById(req.params.id);

    if (!session) {
      return next(new ErrorResponse(`Session not found with id of ${req.params.id}`, 404));
    }

    // Check if user is registered
    if (!session.registeredAttendees.includes(req.user.id)) {
      return res.status(400).json({
        success: false,
        message: 'You are not registered for this session'
      });
    }

    session.registeredAttendees = session.registeredAttendees.filter(
      attendee => attendee.toString() !== req.user.id
    );
    await session.save();

    res.status(200).json({
      success: true,
      message: 'Successfully unregistered from session'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get sessions by event
// @route   GET /api/events/:eventId/sessions
// @access  Public
exports.getSessionsByEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const { date, category, speaker } = req.query;

    let query = { event: eventId };

    // Filter by date
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.startTime = { $gte: startDate, $lt: endDate };
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by speaker
    if (speaker) {
      query.speaker = { $regex: speaker, $options: 'i' };
    }

    const sessions = await Session.find(query)
      .populate('organizer', 'firstName lastName email')
      .sort({ startTime: 1 });

    res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (error) {
    next(error);
  }
}; 