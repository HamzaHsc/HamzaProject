const Booth = require('../models/Booth');
const Event = require('../models/Event');
const User = require('../models/User');
const ErrorResponse = require('../utils/errorResponse');
const { validationResult } = require('express-validator');

// @desc    Get all booths for an event
// @route   GET /api/events/:eventId/booths
// @access  Public
exports.getBooths = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const { status, size, price } = req.query;

    let query = { event: eventId };

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by size
    if (size) {
      query.size = size;
    }

    // Filter by price range
    if (price) {
      const [min, max] = price.split('-');
      query.price = {};
      if (min) query.price.$gte = parseFloat(min);
      if (max) query.price.$lte = parseFloat(max);
    }

    const booths = await Booth.find(query)
      .populate('event', 'title date location')
      .populate('exhibitor', 'firstName lastName company email')
      .sort({ boothNumber: 1 });

    res.status(200).json({
      success: true,
      count: booths.length,
      data: booths
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booth
// @route   GET /api/booths/:id
// @access  Public
exports.getBooth = async (req, res, next) => {
  try {
    const booth = await Booth.findById(req.params.id)
      .populate('event', 'title date location theme')
      .populate('exhibitor', 'firstName lastName company email phone');

    if (!booth) {
      return next(new ErrorResponse(`Booth not found with id of ${req.params.id}`, 404));
    }

    res.status(200).json({
      success: true,
      data: booth
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new booth
// @route   POST /api/events/:eventId/booths
// @access  Private (Admin only)
exports.createBooth = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    req.body.event = req.params.eventId;

    const booth = await Booth.create(req.body);

    res.status(201).json({
      success: true,
      data: booth
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booth
// @route   PUT /api/booths/:id
// @access  Private (Admin only)
exports.updateBooth = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    let booth = await Booth.findById(req.params.id);

    if (!booth) {
      return next(new ErrorResponse(`Booth not found with id of ${req.params.id}`, 404));
    }

    booth = await Booth.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: booth
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete booth
// @route   DELETE /api/booths/:id
// @access  Private (Admin only)
exports.deleteBooth = async (req, res, next) => {
  try {
    const booth = await Booth.findById(req.params.id);

    if (!booth) {
      return next(new ErrorResponse(`Booth not found with id of ${req.params.id}`, 404));
    }

    await booth.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Assign booth to exhibitor
// @route   PUT /api/booths/:id/assign
// @access  Private (Admin only)
exports.assignBooth = async (req, res, next) => {
  try {
    const { exhibitorId } = req.body;

    const booth = await Booth.findById(req.params.id);
    if (!booth) {
      return next(new ErrorResponse(`Booth not found with id of ${req.params.id}`, 404));
    }

    const exhibitor = await User.findById(exhibitorId);
    if (!exhibitor || exhibitor.role !== 'exhibitor') {
      return next(new ErrorResponse(`Exhibitor not found or invalid`, 404));
    }

    booth.exhibitor = exhibitorId;
    booth.status = 'assigned';
    booth.assignedAt = Date.now();

    await booth.save();

    res.status(200).json({
      success: true,
      data: booth
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Unassign booth
// @route   PUT /api/booths/:id/unassign
// @access  Private (Admin only)
exports.unassignBooth = async (req, res, next) => {
  try {
    const booth = await Booth.findById(req.params.id);
    if (!booth) {
      return next(new ErrorResponse(`Booth not found with id of ${req.params.id}`, 404));
    }

    booth.exhibitor = null;
    booth.status = 'available';
    booth.assignedAt = null;

    await booth.save();

    res.status(200).json({
      success: true,
      data: booth
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Reserve booth
// @route   POST /api/booths/:id/reserve
// @access  Private (Exhibitor only)
exports.reserveBooth = async (req, res, next) => {
  try {
    const booth = await Booth.findById(req.params.id);
    if (!booth) {
      return next(new ErrorResponse(`Booth not found with id of ${req.params.id}`, 404));
    }

    if (booth.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: 'Booth is not available for reservation'
      });
    }

    booth.exhibitor = req.user.id;
    booth.status = 'reserved';
    booth.reservedAt = Date.now();

    await booth.save();

    res.status(200).json({
      success: true,
      data: booth
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booth reservation
// @route   DELETE /api/booths/:id/reserve
// @access  Private (Exhibitor only)
exports.cancelBoothReservation = async (req, res, next) => {
  try {
    const booth = await Booth.findById(req.params.id);
    if (!booth) {
      return next(new ErrorResponse(`Booth not found with id of ${req.params.id}`, 404));
    }

    if (booth.exhibitor.toString() !== req.user.id) {
      return next(new ErrorResponse(`Not authorized to cancel this reservation`, 401));
    }

    booth.exhibitor = null;
    booth.status = 'available';
    booth.reservedAt = null;

    await booth.save();

    res.status(200).json({
      success: true,
      data: booth
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's booths
// @route   GET /api/booths/my-booths
// @access  Private
exports.getMyBooths = async (req, res, next) => {
  try {
    const booths = await Booth.find({ exhibitor: req.user.id })
      .populate('event', 'title date location')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: booths.length,
      data: booths
    });
  } catch (error) {
    next(error);
  }
}; 