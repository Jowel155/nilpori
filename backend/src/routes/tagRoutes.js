// ট্যাগ রাউট (Tag Routes)
const express = require('express');
const router = express.Router();
const tagController = require('../controllers/tagController');
const { protect, authorize } = require('../middleware/auth');

// পাবলিক রাউট (Public routes)
router.get('/', tagController.getTags);

// প্রোটেক্টেড রাউট - শুধু এডমিন (Protected routes - Admin only)
router.post('/', protect, authorize('admin'), tagController.createTag);
router.put('/:id', protect, authorize('admin'), tagController.updateTag);
router.delete('/:id', protect, authorize('admin'), tagController.deleteTag);

module.exports = router;
