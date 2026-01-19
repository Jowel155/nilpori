// ইউজার কন্ট্রোলার (User Controller)
const User = require('../models/User');

// @desc    সব ইউজার পাওয়া (Get all users)
// @route   GET /api/users
// @access  Private (Admin)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password -refreshToken');

    res.json({
      success: true,
      data: { users }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ইউজার পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    একক ইউজার পাওয়া (Get single user)
// @route   GET /api/users/:id
// @access  Public
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password -refreshToken');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ইউজার পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ইউজার পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    নতুন ইউজার তৈরি করা (Create user)
// @route   POST /api/users
// @access  Private (Admin)
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      message: 'ইউজার সফলভাবে তৈরি হয়েছে',
      data: { user }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ইউজার তৈরি করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ইউজার আপডেট করা (Update user)
// @route   PUT /api/users/:id
// @access  Private (Admin)
exports.updateUser = async (req, res) => {
  try {
    // পাসওয়ার্ড আপডেট না করা (Don't update password here)
    if (req.body.password) {
      delete req.body.password;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password -refreshToken');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ইউজার পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'ইউজার সফলভাবে আপডেট হয়েছে',
      data: { user }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ইউজার আপডেট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ইউজার ডিলিট করা (Delete user)
// @route   DELETE /api/users/:id
// @access  Private (Admin)
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ইউজার পাওয়া যায়নি'
      });
    }

    await user.deleteOne();

    res.json({
      success: true,
      message: 'ইউজার সফলভাবে ডিলিট হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ইউজার ডিলিট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ইউজার একটিভ/ডিএক্টিভেট করা (Activate/Deactivate user)
// @route   PUT /api/users/:id/toggle-active
// @access  Private (Admin)
exports.toggleUserActive = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'ইউজার পাওয়া যায়নি'
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      success: true,
      message: user.isActive ? 'ইউজার সক্রিয় করা হয়েছে' : 'ইউজার নিষ্ক্রিয় করা হয়েছে',
      data: { user }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ইউজার স্ট্যাটাস পরিবর্তন করতে ব্যর্থ',
      error: error.message
    });
  }
};
