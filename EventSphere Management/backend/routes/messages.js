const express = require('express');
const router = express.Router();

// Import controllers
const {
  getMessages,
  getMessage,
  sendMessage,
  updateMessage,
  deleteMessage,
  getConversations,
  markAsRead
} = require('../controllers/messages');

// Import middleware
const { authMiddleware } = require('../middleware/auth');

// @route   GET /api/messages/conversations
// @desc    Get user's conversations
// @access  Private
router.get('/conversations', authMiddleware, getConversations);

// @route   GET /api/messages/:conversationId
// @desc    Get messages for a conversation
// @access  Private
router.get('/:conversationId', authMiddleware, getMessages);

// @route   GET /api/messages/:conversationId/:id
// @desc    Get single message
// @access  Private
router.get('/:conversationId/:id', authMiddleware, getMessage);

// @route   POST /api/messages
// @desc    Send a message
// @access  Private
router.post('/', authMiddleware, sendMessage);

// @route   PUT /api/messages/:id
// @desc    Update message
// @access  Private
router.put('/:id', authMiddleware, updateMessage);

// @route   DELETE /api/messages/:id
// @desc    Delete message
// @access  Private
router.delete('/:id', authMiddleware, deleteMessage);

// @route   PUT /api/messages/:conversationId/read
// @desc    Mark conversation as read
// @access  Private
router.put('/:conversationId/read', authMiddleware, markAsRead);

module.exports = router; 