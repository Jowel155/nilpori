// আপলোড রাউট (Upload Routes)
const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const upload = require('../middleware/upload');
const { protect, authorize } = require('../middleware/auth');

// প্রোটেক্টেড রাউট - এডমিন/এডিটর (Protected routes - Admin/Editor)
router.post(
  '/',
  protect,
  authorize('admin', 'editor'),
  upload.single('image'),
  uploadController.uploadImage
);

router.post(
  '/multiple',
  protect,
  authorize('admin', 'editor'),
  upload.array('images', 10),
  uploadController.uploadMultipleImages
);

router.delete(
  '/:filename',
  protect,
  authorize('admin'),
  uploadController.deleteFile
);

module.exports = router;
