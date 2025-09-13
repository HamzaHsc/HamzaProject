const express = require('express');
const router = express.Router();

// Import controllers
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  getMyEvents,
  registerForEvent,
  unregisterFromEvent
} = require('../controllers/events');

// Import middleware
const { authMiddleware, authorize, optionalAuth } = require('../middleware/auth');

// @route   GET /api/events
// @desc    Get all events
// @access  Public
router.get('/', optionalAuth, getEvents);

// @route   GET /api/events/my
// @desc    Get user's events
// @access  Private
router.get('/my', authMiddleware, getMyEvents);

// @route   GET /api/events/:id
// @desc    Get single event
// @access  Public
router.get('/:id', optionalAuth, getEvent);

// @route   POST /api/events
// @desc    Create new event
// @access  Private/Admin
router.post('/', authMiddleware, authorize('admin'), createEvent);

// @route   PUT /api/events/:id
// @desc    Update event
// @access  Private/Admin
router.put('/:id', authMiddleware, authorize('admin'), updateEvent);

// @route   DELETE /api/events/:id
// @desc    Delete event
// @access  Private/Admin
router.delete('/:id', authMiddleware, authorize('admin'), deleteEvent);

// @route   POST /api/events/:id/register
// @desc    Register for event
// @access  Private
router.post('/:id/register', authMiddleware, registerForEvent);

// @route   DELETE /api/events/:id/register
// @desc    Unregister from event
// @access  Private
router.delete('/:id/register', authMiddleware, unregisterFromEvent);

module.exports = router; 