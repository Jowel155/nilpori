// কমেন্ট রাউট (Comment Routes)
const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { protect, authorize } = require('../middleware/auth');

// পাবলিক রাউট (Public routes)
router.get('/post/:postId', commentController.getCommentsByPost);
router.post('/', commentController.createComment);

// প্রোটেক্টেড রাউট - এডমিন (Protected routes - Admin)
router.get('/', protect, authorize('admin'), commentController.getAllComments);
router.put('/:id/approve', protect, authorize('admin'), commentController.approveComment);
router.put('/:id/reject', protect, authorize('admin'), commentController.rejectComment);
router.delete('/:id', protect, authorize('admin'), commentController.deleteComment);

module.exports = router;
