// সেটিংস এবং ড্যাশবোর্ড কন্ট্রোলার (Settings and Dashboard Controller)
const Settings = require('../models/Settings');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const User = require('../models/User');

// @desc    সাইট সেটিংস পাওয়া (Get site settings)
// @route   GET /api/settings
// @access  Public
exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();

    // সেটিংস না থাকলে ডিফল্ট তৈরি করা (Create default if not exists)
    if (!settings) {
      settings = await Settings.create({});
    }

    res.json({
      success: true,
      data: { settings }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'সেটিংস পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    সাইট সেটিংস আপডেট করা (Update site settings)
// @route   PUT /api/settings
// @access  Private (Admin)
exports.updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      settings = await Settings.findOneAndUpdate({}, req.body, {
        new: true,
        runValidators: true
      });
    }

    res.json({
      success: true,
      message: 'সেটিংস সফলভাবে আপডেট হয়েছে',
      data: { settings }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'সেটিংস আপডেট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ড্যাশবোর্ড পরিসংখ্যান পাওয়া (Get dashboard statistics)
// @route   GET /api/dashboard/stats
// @access  Private (Admin/Editor)
exports.getDashboardStats = async (req, res) => {
  try {
    // টোটাল পোস্ট (Total posts)
    const totalPosts = await Post.countDocuments();
    const publishedPosts = await Post.countDocuments({ status: 'published' });
    const draftPosts = await Post.countDocuments({ status: 'draft' });

    // টোটাল ভিউ (Total views)
    const viewsResult = await Post.aggregate([
      {
        $group: {
          _id: null,
          totalViews: { $sum: '$views' }
        }
      }
    ]);
    const totalViews = viewsResult.length > 0 ? viewsResult[0].totalViews : 0;

    // কমেন্ট স্ট্যাটিস্টিক্স (Comment statistics)
    const totalComments = await Comment.countDocuments();
    const pendingComments = await Comment.countDocuments({ status: 'pending' });
    const approvedComments = await Comment.countDocuments({ status: 'approved' });

    // টোটাল ইউজার (Total users)
    const totalUsers = await User.countDocuments();

    // সাম্প্রতিক পোস্ট (Recent posts)
    const recentPosts = await Post.find()
      .populate('author', 'name')
      .populate('category', 'name')
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title slug status views createdAt');

    // সাম্প্রতিক কমেন্ট (Recent comments)
    const recentComments = await Comment.find()
      .populate('post', 'title slug')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        posts: {
          total: totalPosts,
          published: publishedPosts,
          draft: draftPosts
        },
        views: totalViews,
        comments: {
          total: totalComments,
          pending: pendingComments,
          approved: approvedComments
        },
        users: totalUsers,
        recentPosts,
        recentComments
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ড্যাশবোর্ড ডেটা পেতে ব্যর্থ',
      error: error.message
    });
  }
};
