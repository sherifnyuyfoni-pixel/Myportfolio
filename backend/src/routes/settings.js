const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getSettings, updateSettings, getDashboardStats } = require('../controllers/settingsController');

router.get('/', getSettings);

router.put('/admin', authenticate, updateSettings);
router.get('/admin/dashboard-stats', authenticate, getDashboardStats);

module.exports = router;
