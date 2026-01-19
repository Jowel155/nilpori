// অথ রাউট (Auth Routes)
const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// রেট লিমিটার - লগইন এন্ডপয়েন্টের জন্য (Rate limiter for login)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 মিনিট (15 minutes)
  max: 5, // ৫টি চেষ্টা (5 attempts)
  message: 'অনেক লগইন চেষ্টা হয়েছে। ১৫ মিনিট পরে চেষ্টা করুন।'
});

// পাবলিক রাউট (Public routes)
router.post('/login', loginLimiter, authController.login);
router.post('/refresh', authController.refreshToken);

// প্রোটেক্টেড রাউট (Protected routes)
router.post('/logout', protect, authController.logout);
router.get('/me', protect, authController.getMe);
router.put('/change-password', protect, authController.changePassword);
router.put('/profile', protect, authController.updateProfile);

module.exports = router;
