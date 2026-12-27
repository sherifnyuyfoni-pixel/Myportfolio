const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { uploadProfileImage, uploadCV } = require('../middleware/upload');
const { getAbout, updateAbout, uploadCV: uploadCVHandler, deleteCV } = require('../controllers/aboutController');

router.get('/', getAbout);

router.put('/admin', authenticate, uploadProfileImage.single('profile_image'), updateAbout);
router.post('/admin/cv', authenticate, uploadCV.single('cv'), uploadCVHandler);
router.delete('/admin/cv', authenticate, deleteCV);

module.exports = router;
