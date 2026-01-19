// কমেন্ট মডেল - পোস্টের মন্তব্য সংরক্ষণ করে (Comment Model - Stores post comments)
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  // পোস্ট রেফারেন্স (Post reference)
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  },
  // মন্তব্যকারীর নাম (Commenter's name)
  name: {
    type: String,
    required: [true, 'নাম আবশ্যক'],
    trim: true
  },
  // মন্তব্যকারীর ইমেইল (Commenter's email)
  email: {
    type: String,
    required: [true, 'ইমেইল আবশ্যক'],
    lowercase: true,
    trim: true
  },
  // মন্তব্যের কন্টেন্ট (Comment content)
  content: {
    type: String,
    required: [true, 'মন্তব্য আবশ্যক'],
    maxlength: 1000
  },
  // প্যারেন্ট কমেন্ট - রিপ্লাইয়ের জন্য (Parent comment - for replies)
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
    default: null
  },
  // অনুমোদন স্ট্যাটাস (Approval status)
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  // আইপি অ্যাড্রেস (IP address for security)
  ipAddress: {
    type: String,
    default: null
  }
}, {
  timestamps: true
});

// পোস্ট এবং স্ট্যাটাসের উপর ইনডেক্স (Index on post and status)
commentSchema.index({ post: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model('Comment', commentSchema);
