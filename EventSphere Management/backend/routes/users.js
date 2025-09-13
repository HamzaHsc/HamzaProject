const express = require('express');
const router = express.Router();

// Import controllers
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  approveUser,
  getExhibitors,
  getAttendees
} = require('../controllers/users');

// Import middleware
const { authMiddleware, authorize } = require('../middleware/auth');

// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Private/Admin
router.get('/', authMiddleware, authorize('admin'), getUsers);

// @route   GET /api/users/exhibitors
// @desc    Get all exhibitors
// @access  Private
router.get('/exhibitors', authMiddleware, getExhibitors);

// @route   GET /api/users/attendees
// @desc    Get all attendees
// @access  Private
router.get('/attendees', authMiddleware, getAttendees);

// @route   GET /api/users/:id
// @desc    Get single user
// @access  Private
router.get('/:id', authMiddleware, getUser);

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private
router.put('/:id', authMiddleware, updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private/Admin
router.delete('/:id', authMiddleware, authorize('admin'), deleteUser);

// @route   PUT /api/users/:id/approve
// @desc    Approve user (admin only)
// @access  Private/Admin
router.put('/:id/approve', authMiddleware, authorize('admin'), approveUser);

module.exports = router; 