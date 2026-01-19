// Settings Routes - সাইট সেটিংস ম্যানেজমেন্ট
const express = require('express');
const router = express.Router();
const {
  getSettings,
  updateSettings
} = require('../controllers/settingsController');
const { protect, adminOnly } = require('../middleware/auth');

// পাবলিক রাউট - সেটিংস দেখার জন্য
router.get('/', getSettings);

// প্রাইভেট রাউট - শুধু অ্যাডমিন সেটিংস আপডেট করতে পারবে
router.put('/', protect, adminOnly, updateSettings);

module.exports = router;
