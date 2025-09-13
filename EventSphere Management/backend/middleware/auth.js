const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ErrorResponse = require('../utils/errorResponse');

// Protect routes
exports.authMiddleware = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');

    // Check for mock admin
    if (decoded.id === 'mock-admin-id') {
      req.user = {
        id: 'mock-admin-id',
        email: 'admin@eventsphere.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        isVerified: true,
        isApproved: true
      };
    } else {
      req.user = await User.findById(decoded.id);
    }

    if (!req.user) {
      return next(new ErrorResponse('User not found', 404));
    }

    next();
  } catch (err) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorResponse(
          `User role ${req.user.role} is not authorized to access this route`,
          403
        )
      );
    }
    next();
  };
};

// Check if user is admin
exports.isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin access required'
    });
  }
  next();
};

// Check if user is exhibitor
exports.isExhibitor = (req, res, next) => {
  if (req.user.role !== 'exhibitor') {
    return res.status(403).json({
      success: false,
      message: 'Exhibitor access required'
    });
  }
  next();
};

// Check if user is attendee
exports.isAttendee = (req, res, next) => {
  if (req.user.role !== 'attendee') {
    return res.status(403).json({
      success: false,
      message: 'Attendee access required'
    });
  }
  next();
};

// Check if user is admin or exhibitor
exports.isAdminOrExhibitor = (req, res, next) => {
  if (!['admin', 'exhibitor'].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Admin or exhibitor access required'
    });
  }
  next();
};

// Check if user is admin or attendee
exports.isAdminOrAttendee = (req, res, next) => {
  if (!['admin', 'attendee'].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Admin or attendee access required'
    });
  }
  next();
};

// Optional authentication - doesn't fail if no token
exports.optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      if (user && user.isVerified) {
        req.user = user;
      }
    } catch (error) {
      // Token is invalid, but we don't fail the request
    }
  }

  next();
}; 