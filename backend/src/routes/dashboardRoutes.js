// সেটিংস এবং ড্যাশবোর্ড রাউট (Settings and Dashboard Routes)
const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');
const { protect, authorize } = require('../middleware/auth');

// সেটিংস রাউট (Settings routes)
router.get('/settings', settingsController.getSettings);
router.put('/settings', protect, authorize('admin'), settingsController.updateSettings);

// ড্যাশবোর্ড রাউট (Dashboard routes)
router.get('/stats', protect, authorize('admin', 'editor'), settingsController.getDashboardStats);

module.exports = router;
