const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getExperiences, createExperience, updateExperience, deleteExperience } = require('../controllers/experienceController');

router.get('/', getExperiences);

router.post('/admin', authenticate, createExperience);
router.put('/admin/:id', authenticate, updateExperience);
router.delete('/admin/:id', authenticate, deleteExperience);

module.exports = router;
