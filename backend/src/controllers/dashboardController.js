// Dashboard Controller - অ্যাডমিন ড্যাশবোর্ড এর জন্য স্ট্যাটিস্টিকস
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const User = require('../models/User');
const Category = require('../models/Category');
const Tag = require('../models/Tag');

// @desc    ড্যাশবোর্ড স্ট্যাটিস্টিকস পেতে
// @route   GET /api/dashboard/stats
// @access  Private (Admin)
exports.getDashboardStats = async (req, res) => {
  try {
    // মোট পোস্ট সংখ্যা
    const totalPosts = await Post.countDocuments();
    
    // পাবলিশড পোস্ট সংখ্যা
    const publishedPosts = await Post.countDocuments({ status: 'published' });
    
    // ড্রাফট পোস্ট সংখ্যা
    const draftPosts = await Post.countDocuments({ status: 'draft' });
    
    // মোট ভিউ কাউন্ট
    const viewsResult = await Post.aggregate([
      { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);
    const totalViews = viewsResult.length > 0 ? viewsResult[0].totalViews : 0;
    
    // মোট কমেন্ট সংখ্যা
    const totalComments = await Comment.countDocuments();
    
    // পেন্ডিং কমেন্ট সংখ্যা
    const pendingComments = await Comment.countDocuments({ status: 'pending' });
    
    // মোট ইউজার সংখ্যা
    const totalUsers = await User.countDocuments();
    
    // মোট ক্যাটাগরি সংখ্যা
    const totalCategories = await Category.countDocuments();
    
    // মোট ট্যাগ সংখ্যা
    const totalTags = await Tag.countDocuments();
    
    // সাম্প্রতিক ৫টি পোস্ট
    const recentPosts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title slug status views createdAt')
      .populate('author', 'name email');
    
    // সাম্প্রতিক ৫টি কমেন্ট
    const recentComments = await Comment.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('content status createdAt')
      .populate('post', 'title')
      .populate('author', 'name');

    res.json({
      success: true,
      data: {
        stats: {
          totalPosts,
          publishedPosts,
          draftPosts,
          totalViews,
          totalComments,
          pendingComments,
          totalUsers,
          totalCategories,
          totalTags
        },
        recentPosts,
        recentComments
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'ড্যাশবোর্ড ডেটা লোড করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
};

// @desc    মাসিক পোস্ট স্ট্যাটিস্টিকস
// @route   GET /api/dashboard/monthly-stats
// @access  Private (Admin)
exports.getMonthlyStats = async (req, res) => {
  try {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const monthlyPosts = await Post.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    res.json({
      success: true,
      data: monthlyPosts
    });
  } catch (error) {
    console.error('Monthly stats error:', error);
    res.status(500).json({
      success: false,
      message: 'মাসিক স্ট্যাটিস্টিকস লোড করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
};

// @desc    জনপ্রিয় পোস্ট তালিকা
// @route   GET /api/dashboard/popular-posts
// @access  Private (Admin)
exports.getPopularPosts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    const popularPosts = await Post.find({ status: 'published' })
      .sort({ views: -1 })
      .limit(limit)
      .select('title slug views likes createdAt')
      .populate('author', 'name');

    res.json({
      success: true,
      data: popularPosts
    });
  } catch (error) {
    console.error('Popular posts error:', error);
    res.status(500).json({
      success: false,
      message: 'জনপ্রিয় পোস্ট লোড করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
};
