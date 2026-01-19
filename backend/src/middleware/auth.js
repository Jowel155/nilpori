// অথেন্টিকেশন মিডলওয়্যার - JWT টোকেন যাচাই করে (Auth Middleware - Verifies JWT token)
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// টোকেন যাচাই করা (Verify token)
exports.protect = async (req, res, next) => {
  try {
    let token;

    // হেডার থেকে টোকেন নেওয়া (Get token from header)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    // টোকেন না থাকলে এরর (Error if no token)
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'অনুমতি নেই। দয়া করে লগইন করুন।'
      });
    }

    // টোকেন ডিকোড করা (Decode token)
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // ইউজার খুঁজে বের করা (Find user)
    const user = await User.findById(decoded.id).select('-password -refreshToken');

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'ইউজার খুঁজে পাওয়া যায়নি বা নিষ্ক্রিয়।'
      });
    }

    // রিকোয়েস্টে ইউজার যুক্ত করা (Attach user to request)
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'অবৈধ টোকেন।',
      error: error.message
    });
  }
};

// এডমিন চেক করা (Check if user is admin)
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'এই কাজের অনুমতি নেই।'
      });
    }
    next();
  };
};
