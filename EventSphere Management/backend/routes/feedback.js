const express = require('express');
const router = express.Router();

// Import controllers
const {
  getFeedback,
  getFeedbackById,
  createFeedback,
  updateFeedback,
  deleteFeedback,
  getMyFeedback
} = require('../controllers/feedback');

// Import middleware
const { authMiddleware, authorize } = require('../middleware/auth');

// @route   GET /api/feedback
// @desc    Get all feedback (admin only)
// @access  Private/Admin
router.get('/', authMiddleware, authorize('admin'), getFeedback);

// @route   GET /api/feedback/my
// @desc    Get user's feedback
// @access  Private
router.get('/my', authMiddleware, getMyFeedback);

// @route   GET /api/feedback/:id
// @desc    Get single feedback
// @access  Private
router.get('/:id', authMiddleware, getFeedbackById);

// @route   POST /api/feedback
// @desc    Create new feedback
// @access  Private
router.post('/', authMiddleware, createFeedback);

// @route   PUT /api/feedback/:id
// @desc    Update feedback
// @access  Private
router.put('/:id', authMiddleware, updateFeedback);

// @route   DELETE /api/feedback/:id
// @desc    Delete feedback
// @access  Private
router.delete('/:id', authMiddleware, deleteFeedback);

module.exports = router; 