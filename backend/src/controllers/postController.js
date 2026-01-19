// পোস্ট কন্ট্রোলার - ব্লগ পোস্ট ম্যানেজমেন্ট (Post Controller - Blog post management)
const Post = require('../models/Post');

// @desc    সব পোস্ট পাওয়া (Get all posts)
// @route   GET /api/posts
// @access  Public
exports.getPosts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status = 'published',
      category,
      tag,
      author,
      search,
      featured
    } = req.query;

    // ফিল্টার তৈরি করা (Build filter)
    const filter = {};

    // শুধু প্রকাশিত পোস্ট (Only published posts for public)
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (tag) filter.tags = tag;
    if (author) filter.author = author;
    if (featured) filter.isFeatured = featured === 'true';

    // সার্চ করা (Search)
    if (search) {
      filter.$text = { $search: search };
    }

    // পেজিনেশন (Pagination)
    const skip = (page - 1) * limit;

    // পোস্ট খুঁজে বের করা (Find posts)
    const posts = await Post.find(filter)
      .populate('author', 'name avatar')
      .populate('category', 'name slug color')
      .populate('tags', 'name slug')
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // টোটাল কাউন্ট (Total count)
    const total = await Post.countDocuments(filter);

    res.json({
      success: true,
      data: {
        posts,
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
      message: 'পোস্ট পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    একক পোস্ট পাওয়া স্লাগ দিয়ে (Get single post by slug)
// @route   GET /api/posts/:slug
// @access  Public
exports.getPostBySlug = async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, status: 'published' })
      .populate('author', 'name avatar bio')
      .populate('category', 'name slug color')
      .populate('tags', 'name slug');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'পোস্ট পাওয়া যায়নি'
      });
    }

    // ভিউ কাউন্ট বাড়ানো (Increment view count)
    post.views += 1;
    await post.save();

    // সম্পর্কিত পোস্ট খুঁজে বের করা (Find related posts)
    const relatedPosts = await Post.find({
      _id: { $ne: post._id },
      $or: [
        { category: post.category },
        { tags: { $in: post.tags } }
      ],
      status: 'published'
    })
      .populate('author', 'name avatar')
      .populate('category', 'name slug')
      .limit(3)
      .sort({ publishedAt: -1 });

    res.json({
      success: true,
      data: {
        post,
        relatedPosts
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'পোস্ট পেতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    নতুন পোস্ট তৈরি করা (Create new post)
// @route   POST /api/posts
// @access  Private (Admin/Editor)
exports.createPost = async (req, res) => {
  try {
    // লেখক ID যুক্ত করা (Add author ID)
    req.body.author = req.user._id;

    const post = await Post.create(req.body);

    res.status(201).json({
      success: true,
      message: 'পোস্ট সফলভাবে তৈরি হয়েছে',
      data: { post }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'পোস্ট তৈরি করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    পোস্ট আপডেট করা (Update post)
// @route   PUT /api/posts/:id
// @access  Private (Admin/Editor)
exports.updatePost = async (req, res) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'পোস্ট পাওয়া যায়নি'
      });
    }

    // শুধু লেখক বা এডমিন আপডেট করতে পারবে (Only author or admin can update)
    if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'এই পোস্ট আপডেট করার অনুমতি নেই'
      });
    }

    post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      message: 'পোস্ট সফলভাবে আপডেট হয়েছে',
      data: { post }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'পোস্ট আপডেট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    পোস্ট ডিলিট করা (Delete post)
// @route   DELETE /api/posts/:id
// @access  Private (Admin)
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'পোস্ট পাওয়া যায়নি'
      });
    }

    await post.deleteOne();

    res.json({
      success: true,
      message: 'পোস্ট সফলভাবে ডিলিট হয়েছে'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'পোস্ট ডিলিট করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    পোস্ট লাইক করা (Like a post)
// @route   PUT /api/posts/:id/like
// @access  Public
exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'পোস্ট পাওয়া যায়নি'
      });
    }

    post.likes += 1;
    await post.save();

    res.json({
      success: true,
      message: 'পোস্ট লাইক করা হয়েছে',
      data: { likes: post.likes }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'লাইক করতে ব্যর্থ',
      error: error.message
    });
  }
};

// @desc    ফিচার্ড পোস্ট টগল করা (Toggle featured post)
// @route   PUT /api/posts/:id/featured
// @access  Private (Admin)
exports.toggleFeatured = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'পোস্ট পাওয়া যায়নি'
      });
    }

    post.isFeatured = !post.isFeatured;
    await post.save();

    res.json({
      success: true,
      message: 'ফিচার্ড স্ট্যাটাস পরিবর্তন হয়েছে',
      data: { post }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'ফিচার্ড স্ট্যাটাস পরিবর্তন করতে ব্যর্থ',
      error: error.message
    });
  }
};
