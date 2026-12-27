const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getSkills, createSkill, updateSkill, deleteSkill, createCategory, deleteCategory } = require('../controllers/skillController');

router.get('/', getSkills);

router.post('/admin', authenticate, createSkill);
router.put('/admin/:id', authenticate, updateSkill);
router.delete('/admin/:id', authenticate, deleteSkill);
router.post('/admin/categories', authenticate, createCategory);
router.delete('/admin/categories/:id', authenticate, deleteCategory);

module.exports = router;
