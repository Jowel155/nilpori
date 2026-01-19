// অথ কন্ট্রোলার - লগইন এবং রেজিস্ট্রেশন (Auth Controller - Login and Registration)
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// জেনারেট এক্সেস টোকেন (Generate access token)
const generateAccessToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRY
  });
};

// জেনারেট রিফ্রেশ টোকেন (Generate refresh token)
const generateRefreshToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRY
  });
};

// @desc    লগইন করা (Login user)
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ইমেইল এবং পাসওয়ার্ড চেক করা (Check email and password)
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'ইমেইল এবং পাসওয়ার্ড প্রয়োজন'
      });
    }

    // ইউজার খুঁজে বের করা পাসওয়ার্ড সহ (Find user with password)
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'ভুল ইমেইল বা পাসওয়ার্ড'
      });
    }

    // অ্যাকাউন্ট সক্রিয় কিনা চেক করা (Check if account is active)
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'অ্যাকাউন্ট নিষ্ক্রিয় করা হয়েছে'
      });
    }

    // পাসওয়ার্ড মিলাচ্ছে কিনা চেক করা (Check if password matches)
    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'ভুল ইমেইল বা পাসওয়ার্ড'
      });
    }

    // টোকেন তৈরি করা (Generate tokens)
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // রিফ্রেশ টোকেন ডাটাবেসে সেভ করা (Save refresh token in database)
    user.refreshToken = refreshToken;
    await user.save();

    // কুকিতে রিফ্রেশ টোকেন সেট করা (Set refresh token in cookie)
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    // ইউজার অবজেক্ট থেকে পাসওয়ার্ড রিমুভ করা (Remove password from user object)
    user.password = undefined;
    user.refreshToken = undefined;

    res.json({
      success: true,
      message: 'সফলভাবে লগইন হয়েছে',
      data: {
        user,
        accessToken
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'লগইন করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    রিফ্রেশ টোকেন (Refresh access token)
// @route   POST /api/auth/refresh
// @access  Public
exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'রিফ্রেশ টোকেন নেই'
      });
    }

    // টোকেন ভেরিফাই করা (Verify token)
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // ইউজার খুঁজে বের করা (Find user)
    const user = await User.findById(decoded.id).select('+refreshToken');

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'অবৈধ রিফ্রেশ টোকেন'
      });
    }

    // নতুন এক্সেস টোকেন তৈরি করা (Generate new access token)
    const newAccessToken = generateAccessToken(user._id);

    res.json({
      success: true,
      data: {
        accessToken: newAccessToken
      }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'টোকেন রিফ্রেশ করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    লগআউট করা (Logout user)
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res) => {
  try {
    // রিফ্রেশ টোকেন মুছে ফেলা (Remove refresh token)
    await User.findByIdAndUpdate(req.user._id, { refreshToken: null });

    // কুকি ক্লিয়ার করা (Clear cookie)
    res.clearCookie('refreshToken');

    res.json({
      success: true,
      message: 'সফলভাবে লগআউট হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'লগআউট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    বর্তমান ইউজার তথ্য (Get current user)
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ইউজার তথ্য পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    পাসওয়ার্ড পরিবর্তন করা (Change password)
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // ভ্যালিডেশন (Validation)
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'বর্তমান এবং নতুন পাসওয়ার্ড প্রয়োজন'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'পাসওয়ার্ড সর্বনিম্ন ৬ অক্ষরের হতে হবে'
      });
    }

    // ইউজার খুঁজে বের করা পাসওয়ার্ড সহ (Find user with password)
    const user = await User.findById(req.user._id).select('+password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ইউজার পাওয়া যায়নি'
      });
    }

    // বর্তমান পাসওয়ার্ড যাচাই করা (Verify current password)
    const isPasswordCorrect = await user.comparePassword(currentPassword);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'বর্তমান পাসওয়ার্ড ভুল'
      });
    }

    // নতুন পাসওয়ার্ড সেট করা (Set new password)
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'পাসওয়ার্ড পরিবর্তন করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    প্রোফাইল আপডেট করা (Update profile)
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, bio } = req.body;

    // ইউজার খুঁজে বের করা (Find user)
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ইউজার পাওয়া যায়নি'
      });
    }

    // আপডেট করা (Update)
    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio;

    await user.save();

    res.json({
      success: true,
      message: 'প্রোফাইল সফলভাবে আপডেট হয়েছে',
      data: { user }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'প্রোফাইল আপডেট করতে ব্যর্থ',
      error: error.message
    });
  }
};
