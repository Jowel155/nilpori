// ক্যাটাগরি কন্ট্রোলার (Category Controller)
const Category = require('../models/Category');

// @desc    সব ক্যাটাগরি পাওয়া (Get all categories)
// @route   GET /api/categories
// @access  Public
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });

    res.json({
      success: true,
      data: { categories }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ক্যাটাগরি পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    একক ক্যাটাগরি পাওয়া (Get single category)
// @route   GET /api/categories/:slug
// @access  Public
exports.getCategoryBySlug = async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'ক্যাটাগরি পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      data: { category }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ক্যাটাগরি পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    নতুন ক্যাটাগরি তৈরি করা (Create category)
// @route   POST /api/categories
// @access  Private (Admin)
exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);

    res.status(201).json({
      success: true,
      message: 'ক্যাটাগরি সফলভাবে তৈরি হয়েছে',
      data: { category }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ক্যাটাগরি তৈরি করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ক্যাটাগরি আপডেট করা (Update category)
// @route   PUT /api/categories/:id
// @access  Private (Admin)
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'ক্যাটাগরি পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'ক্যাটাগরি সফলভাবে আপডেট হয়েছে',
      data: { category }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ক্যাটাগরি আপডেট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ক্যাটাগরি ডিলিট করা (Delete category)
// @route   DELETE /api/categories/:id
// @access  Private (Admin)
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'ক্যাটাগরি পাওয়া যায়নি'
      });
    }

    await category.deleteOne();

    res.json({
      success: true,
      message: 'ক্যাটাগরি সফলভাবে ডিলিট হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ক্যাটাগরি ডিলিট করতে ব্যর্থ',
      error: error.message
    });
  }
};
