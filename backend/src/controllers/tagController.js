// ট্যাগ কন্ট্রোলার (Tag Controller)
const Tag = require('../models/Tag');

// @desc    সব ট্যাগ পাওয়া (Get all tags)
// @route   GET /api/tags
// @access  Public
exports.getTags = async (req, res) => {
  try {
    const tags = await Tag.find().sort({ name: 1 });

    res.json({
      success: true,
      data: { tags }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ট্যাগ পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    নতুন ট্যাগ তৈরি করা (Create tag)
// @route   POST /api/tags
// @access  Private (Admin)
exports.createTag = async (req, res) => {
  try {
    const tag = await Tag.create(req.body);

    res.status(201).json({
      success: true,
      message: 'ট্যাগ সফলভাবে তৈরি হয়েছে',
      data: { tag }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ট্যাগ তৈরি করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ট্যাগ আপডেট করা (Update tag)
// @route   PUT /api/tags/:id
// @access  Private (Admin)
exports.updateTag = async (req, res) => {
  try {
    const tag = await Tag.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!tag) {
      return res.status(404).json({
        success: false,
        message: 'ট্যাগ পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'ট্যাগ সফলভাবে আপডেট হয়েছে',
      data: { tag }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ট্যাগ আপডেট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ট্যাগ ডিলিট করা (Delete tag)
// @route   DELETE /api/tags/:id
// @access  Private (Admin)
exports.deleteTag = async (req, res) => {
  try {
    const tag = await Tag.findById(req.params.id);

    if (!tag) {
      return res.status(404).json({
        success: false,
        message: 'ট্যাগ পাওয়া যায়নি'
      });
    }

    await tag.deleteOne();

    res.json({
      success: true,
      message: 'ট্যাগ সফলভাবে ডিলিট হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ট্যাগ ডিলিট করতে ব্যর্থ',
      error: error.message
    });
  }
};
