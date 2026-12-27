const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { submitMessage, getMessages, toggleRead, deleteMessage } = require('../controllers/contactController');
const rateLimit = require('express-rate-limit');

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: { success: false, message: 'Too many messages submitted. Please try again later.' },
});

router.post('/', contactLimiter, submitMessage);

router.get('/admin', authenticate, getMessages);
router.patch('/admin/:id/read', authenticate, toggleRead);
router.delete('/admin/:id', authenticate, deleteMessage);

module.exports = router;
