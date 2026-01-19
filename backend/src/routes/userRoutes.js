// ইউজার রাউট (User Routes)
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// পাবলিক রাউট (Public routes)
router.get('/:id', userController.getUserById);

// প্রোটেক্টেড রাউট - শুধু এডমিন (Protected routes - Admin only)
router.get('/', protect, authorize('admin'), userController.getUsers);
router.post('/', protect, authorize('admin'), userController.createUser);
router.put('/:id', protect, authorize('admin'), userController.updateUser);
router.delete('/:id', protect, authorize('admin'), userController.deleteUser);
router.put('/:id/toggle-active', protect, authorize('admin'), userController.toggleUserActive);

module.exports = router;
