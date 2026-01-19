// ক্যাটাগরি রাউট (Category Routes)
const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');

// পাবলিক রাউট (Public routes)
router.get('/', categoryController.getCategories);
router.get('/:slug', categoryController.getCategoryBySlug);

// প্রোটেক্টেড রাউট - শুধু এডমিন (Protected routes - Admin only)
router.post('/', protect, authorize('admin'), categoryController.createCategory);
router.put('/:id', protect, authorize('admin'), categoryController.updateCategory);
router.delete('/:id', protect, authorize('admin'), categoryController.deleteCategory);

module.exports = router;
