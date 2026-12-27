const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getEducation, createEducation, updateEducation, deleteEducation } = require('../controllers/educationController');

router.get('/', getEducation);

router.post('/admin', authenticate, createEducation);
router.put('/admin/:id', authenticate, updateEducation);
router.delete('/admin/:id', authenticate, deleteEducation);

module.exports = router;
