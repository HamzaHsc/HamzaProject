const express = require('express');
const router = express.Router();

// Import controllers
const {
  getSessions,
  getSession,
  createSession,
  updateSession,
  deleteSession,
  registerForSession,
  unregisterFromSession,
  getMySessions
} = require('../controllers/sessions');

// Import middleware
const { authMiddleware, authorize, optionalAuth } = require('../middleware/auth');

// @route   GET /api/sessions
// @desc    Get all sessions
// @access  Public
router.get('/', optionalAuth, getSessions);

// @route   GET /api/sessions/my
// @desc    Get user's registered sessions
// @access  Private
router.get('/my', authMiddleware, getMySessions);

// @route   GET /api/sessions/:id
// @desc    Get single session
// @access  Public
router.get('/:id', optionalAuth, getSession);

// @route   POST /api/sessions
// @desc    Create new session
// @access  Private/Admin
router.post('/', authMiddleware, authorize('admin'), createSession);

// @route   PUT /api/sessions/:id
// @desc    Update session
// @access  Private/Admin
router.put('/:id', authMiddleware, authorize('admin'), updateSession);

// @route   DELETE /api/sessions/:id
// @desc    Delete session
// @access  Private/Admin
router.delete('/:id', authMiddleware, authorize('admin'), deleteSession);

// @route   POST /api/sessions/:id/register
// @desc    Register for session
// @access  Private
router.post('/:id/register', authMiddleware, registerForSession);

// @route   DELETE /api/sessions/:id/register
// @desc    Unregister from session
// @access  Private
router.delete('/:id/register', authMiddleware, unregisterFromSession);

module.exports = router; 