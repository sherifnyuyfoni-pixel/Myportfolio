const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { uploadProjectImage } = require('../middleware/upload');
const {
  getPublishedProjects, getProjectBySlug,
  getAllProjects, createProject, updateProject, deleteProject,
  addProjectImage, deleteProjectImage,
} = require('../controllers/projectController');

// Public routes
router.get('/', getPublishedProjects);
router.get('/:slug', getProjectBySlug);

// Admin routes
router.get('/admin/all', authenticate, getAllProjects);
router.post('/admin/create', authenticate, uploadProjectImage.single('thumbnail'), createProject);
router.put('/admin/:id', authenticate, uploadProjectImage.single('thumbnail'), updateProject);
router.delete('/admin/:id', authenticate, deleteProject);
router.post('/admin/images', authenticate, uploadProjectImage.single('image'), addProjectImage);
router.delete('/admin/images/:id', authenticate, deleteProjectImage);

module.exports = router;
