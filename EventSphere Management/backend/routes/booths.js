const express = require('express');
const router = express.Router();

// Import controllers
const {
  getBooths,
  getBooth,
  createBooth,
  updateBooth,
  deleteBooth,
  assignBooth,
  unassignBooth,
  reserveBooth,
  cancelReservation,
  getMyBooths
} = require('../controllers/booths');

// Import middleware
const { authMiddleware, authorize } = require('../middleware/auth');

// @route   GET /api/booths
// @desc    Get all booths for an event
// @access  Private
router.get('/', authMiddleware, getBooths);

// @route   GET /api/booths/my
// @desc    Get user's booths
// @access  Private
router.get('/my', authMiddleware, getMyBooths);

// @route   GET /api/booths/:id
// @desc    Get single booth
// @access  Private
router.get('/:id', authMiddleware, getBooth);

// @route   POST /api/booths
// @desc    Create new booth
// @access  Private/Admin
router.post('/', authMiddleware, authorize('admin'), createBooth);

// @route   PUT /api/booths/:id
// @desc    Update booth
// @access  Private/Admin
router.put('/:id', authMiddleware, authorize('admin'), updateBooth);

// @route   DELETE /api/booths/:id
// @desc    Delete booth
// @access  Private/Admin
router.delete('/:id', authMiddleware, authorize('admin'), deleteBooth);

// @route   POST /api/booths/:id/assign
// @desc    Assign booth to exhibitor
// @access  Private/Admin
router.post('/:id/assign', authMiddleware, authorize('admin'), assignBooth);

// @route   DELETE /api/booths/:id/assign
// @desc    Unassign booth
// @access  Private/Admin
router.delete('/:id/assign', authMiddleware, authorize('admin'), unassignBooth);

// @route   POST /api/booths/:id/reserve
// @desc    Reserve booth
// @access  Private
router.post('/:id/reserve', authMiddleware, reserveBooth);

// @route   DELETE /api/booths/:id/reserve
// @desc    Cancel booth reservation
// @access  Private
router.delete('/:id/reserve', authMiddleware, cancelReservation);

module.exports = router; 