// কমেন্ট কন্ট্রোলার (Comment Controller)
const Comment = require('../models/Comment');

// @desc    পোস্টের সব কমেন্ট পাওয়া (Get all comments for a post)
// @route   GET /api/comments/post/:postId
// @access  Public
exports.getCommentsByPost = async (req, res) => {
  try {
    const { status = 'approved' } = req.query;

    const comments = await Comment.find({
      post: req.params.postId,
      status,
      parentComment: null // শুধু মূল কমেন্ট (Only parent comments)
    })
      .sort({ createdAt: -1 })
      .populate({
        path: 'post',
        select: 'title slug'
      });

    // রিপ্লাই খুঁজে বের করা (Find replies)
    const commentsWithReplies = await Promise.all(
      comments.map(async (comment) => {
        const replies = await Comment.find({
          parentComment: comment._id,
          status: 'approved'
        }).sort({ createdAt: 1 });

        return {
          ...comment.toObject(),
          replies
        };
      })
    );

    res.json({
      success: true,
      data: { comments: commentsWithReplies }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'কমেন্ট পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    সব কমেন্ট পাওয়া এডমিনের জন্য (Get all comments for admin)
// @route   GET /api/comments
// @access  Private (Admin)
exports.getAllComments = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const comments = await Comment.find(filter)
      .populate('post', 'title slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Comment.countDocuments(filter);

    res.json({
      success: true,
      data: {
        comments,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'কমেন্ট পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    নতুন কমেন্ট তৈরি করা (Create comment)
// @route   POST /api/comments
// @access  Public
exports.createComment = async (req, res) => {
  try {
    // আইপি অ্যাড্রেস যুক্ত করা (Add IP address)
    req.body.ipAddress = req.ip || req.connection.remoteAddress;

    const comment = await Comment.create(req.body);

    res.status(201).json({
      success: true,
      message: 'আপনার মন্তব্য অনুমোদনের জন্য পাঠানো হয়েছে',
      data: { comment }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'কমেন্ট তৈরি করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    কমেন্ট অনুমোদন করা (Approve comment)
// @route   PUT /api/comments/:id/approve
// @access  Private (Admin)
exports.approveComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { status: 'approved' },
      { new: true }
    );

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'কমেন্ট পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'কমেন্ট অনুমোদন করা হয়েছে',
      data: { comment }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'কমেন্ট অনুমোদন করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    কমেন্ট প্রত্যাখ্যান করা (Reject comment)
// @route   PUT /api/comments/:id/reject
// @access  Private (Admin)
exports.rejectComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    );

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'কমেন্ট পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'কমেন্ট প্রত্যাখ্যান করা হয়েছে',
      data: { comment }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'কমেন্ট প্রত্যাখ্যান করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    কমেন্ট ডিলিট করা (Delete comment)
// @route   DELETE /api/comments/:id
// @access  Private (Admin)
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'কমেন্ট পাওয়া যায়নি'
      });
    }

    // রিপ্লাই কমেন্টও ডিলিট করা (Delete reply comments too)
    await Comment.deleteMany({ parentComment: comment._id });
    await comment.deleteOne();

    res.json({
      success: true,
      message: 'কমেন্ট সফলভাবে ডিলিট হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'কমেন্ট ডিলিট করতে ব্যর্থ',
      error: error.message
    });
  }
};
