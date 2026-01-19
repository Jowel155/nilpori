// আপলোড কন্ট্রোলার (Upload Controller)
const path = require('path');
const fs = require('fs').promises;

// @desc    ইমেজ আপলোড করা (Upload image)
// @route   POST /api/upload
// @access  Private (Admin/Editor)
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'কোন ফাইল আপলোড করা হয়নি'
      });
    }

    // ফাইল URL তৈরি করা (Create file URL)
    const fileUrl = `/uploads/${req.file.filename}`;

    res.json({
      success: true,
      message: 'ফাইল সফলভাবে আপলোড হয়েছে',
      data: {
        filename: req.file.filename,
        url: fileUrl,
        size: req.file.size,
        mimetype: req.file.mimetype
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ফাইল আপলোড করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    একাধিক ইমেজ আপলোড করা (Upload multiple images)
// @route   POST /api/upload/multiple
// @access  Private (Admin/Editor)
exports.uploadMultipleImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'কোন ফাইল আপলোড করা হয়নি'
      });
    }

    // সব ফাইলের URL তৈরি করা (Create URLs for all files)
    const files = req.files.map(file => ({
      filename: file.filename,
      url: `/uploads/${file.filename}`,
      size: file.size,
      mimetype: file.mimetype
    }));

    res.json({
      success: true,
      message: 'ফাইলগুলি সফলভাবে আপলোড হয়েছে',
      data: { files }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ফাইল আপলোড করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ফাইল ডিলিট করা (Delete file)
// @route   DELETE /api/upload/:filename
// @access  Private (Admin)
exports.deleteFile = async (req, res) => {
  try {
    const filePath = path.join(__dirname, '../../uploads', req.params.filename);

    // ফাইল আছে কিনা চেক করা (Check if file exists)
    await fs.access(filePath);

    // ফাইল ডিলিট করা (Delete file)
    await fs.unlink(filePath);

    res.json({
      success: true,
      message: 'ফাইল সফলভাবে ডিলিট হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ফাইল ডিলিট করতে ব্যর্থ',
      error: error.message
    });
  }
};
