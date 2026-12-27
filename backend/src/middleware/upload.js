const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const ALLOWED_CV_TYPES = ['application/pdf'];

function createStorage(destination) {
  return multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads', destination)),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${uuidv4()}${ext}`);
    },
  });
}

function imageFilter(req, file, cb) {
  if (ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG, PNG, and WebP images are allowed.'), false);
  }
}

function cvFilter(req, file, cb) {
  if (ALLOWED_CV_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed for CV uploads.'), false);
  }
}

const uploadProjectImage = multer({
  storage: createStorage('projects'),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

const uploadProfileImage = multer({
  storage: createStorage('profile'),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const uploadCV = multer({
  storage: createStorage('cv'),
  fileFilter: cvFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

module.exports = { uploadProjectImage, uploadProfileImage, uploadCV };
