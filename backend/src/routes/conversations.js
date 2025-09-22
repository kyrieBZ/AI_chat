const express = require('express');
const router = express.Router();
const { 
  getConversationHistory, 
  clearConversation, 
  getAllUserConversations 
} = require('../controllers/conversationController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, getConversationHistory);
router.delete('/', authenticate, clearConversation);
router.get('/history', authenticate, getAllUserConversations);

module.exports = router;