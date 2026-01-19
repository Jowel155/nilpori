// পোস্ট রাউট (Post Routes)
const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { protect, authorize } = require('../middleware/auth');

// পাবলিক রাউট (Public routes)
router.get('/', postController.getPosts);
router.get('/:slug', postController.getPostBySlug);
router.put('/:id/like', postController.likePost);

// প্রোটেক্টেড রাউট - এডমিন/এডিটর (Protected routes - Admin/Editor)
router.post('/', protect, authorize('admin', 'editor'), postController.createPost);
router.put('/:id', protect, authorize('admin', 'editor'), postController.updatePost);
router.delete('/:id', protect, authorize('admin'), postController.deletePost);
router.put('/:id/featured', protect, authorize('admin'), postController.toggleFeatured);

module.exports = router;
