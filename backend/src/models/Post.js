// পোস্ট মডেল - ব্লগ পোস্ট সংরক্ষণ করে (Post Model - Stores blog posts)
const mongoose = require('mongoose');
const slugify = require('slugify');

const postSchema = new mongoose.Schema({
  // পোস্টের শিরোনাম (Post title)
  title: {
    type: String,
    required: [true, 'শিরোনাম আবশ্যক'],
    trim: true
  },
  // URL-friendly স্লাগ (URL-friendly slug)
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  // পোস্টের সংক্ষিপ্ত বিবরণ (Post excerpt/summary)
  excerpt: {
    type: String,
    required: [true, 'সংক্ষিপ্ত বিবরণ আবশ্যক'],
    maxlength: 500
  },
  // পোস্টের মূল কন্টেন্ট - HTML ফরম্যাট (Post content - HTML format)
  content: {
    type: String,
    required: [true, 'কন্টেন্ট আবশ্যক']
  },
  // ফিচার্ড ইমেজ (Featured image)
  featuredImage: {
    type: String,
    default: null
  },
  // গ্যালারি ইমেজ (Gallery images)
  gallery: [{
    type: String
  }],
  // লেখক (Author reference)
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // ক্যাটাগরি (Category reference)
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'ক্যাটাগরি আবশ্যক']
  },
  // ট্যাগ লিস্ট (Tags list)
  tags: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tag'
  }],
  // পোস্টের স্ট্যাটাস - ড্রাফট বা প্রকাশিত (Post status - draft or published)
  status: {
    type: String,
    enum: ['draft', 'published', 'scheduled'],
    default: 'draft'
  },
  // পড়ার সময় (মিনিটে) (Reading time in minutes)
  readingTime: {
    type: Number,
    default: 0
  },
  // ভিউ কাউন্ট (View count)
  views: {
    type: Number,
    default: 0
  },
  // লাইক কাউন্ট (Like count)
  likes: {
    type: Number,
    default: 0
  },
  // ফিচার্ড পোস্ট কিনা (Is featured post)
  isFeatured: {
    type: Boolean,
    default: false
  },
  // প্রকাশের তারিখ (Published date)
  publishedAt: {
    type: Date,
    default: null
  },
  // শিডিউল করা তারিখ (Scheduled date)
  scheduledFor: {
    type: Date,
    default: null
  },
  // SEO মেটা টাইটেল (SEO meta title)
  metaTitle: {
    type: String,
    default: ''
  },
  // SEO মেটা ডেস্ক্রিপশন (SEO meta description)
  metaDescription: {
    type: String,
    default: ''
  },
  // OG ইমেজ (Open Graph image)
  ogImage: {
    type: String,
    default: null
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// স্লাগ স্বয়ংক্রিয়ভাবে তৈরি করা (Auto-generate slug)
postSchema.pre('save', function(next) {
  if (!this.slug || this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now();
  }
  
  // পড়ার সময় ক্যালকুলেট করা (Calculate reading time)
  if (this.isModified('content')) {
    const wordsPerMinute = 200;
    const wordCount = this.content.split(/\s+/).length;
    this.readingTime = Math.ceil(wordCount / wordsPerMinute);
  }
  
  // প্রকাশিত হলে তারিখ সেট করা (Set published date if status is published)
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  
  next();
});

// ইনডেক্স তৈরি করা সার্চের জন্য (Create indexes for search)
postSchema.index({ title: 'text', content: 'text', excerpt: 'text' });
postSchema.index({ status: 1, publishedAt: -1 });
postSchema.index({ author: 1 });
postSchema.index({ category: 1 });

module.exports = mongoose.model('Post', postSchema);
