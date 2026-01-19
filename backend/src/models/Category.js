// ক্যাটাগরি মডেল - পোস্টের বিভাগ সংরক্ষণ করে (Category Model - Stores post categories)
const mongoose = require('mongoose');
const slugify = require('slugify');

const categorySchema = new mongoose.Schema({
  // ক্যাটাগরির নাম (Category name)
  name: {
    type: String,
    required: [true, 'ক্যাটাগরির নাম আবশ্যক'],
    unique: true,
    trim: true
  },
  // URL-friendly স্লাগ (URL-friendly slug)
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  // ক্যাটাগরির বর্ণনা (Category description)
  description: {
    type: String,
    default: ''
  },
  // ক্যাটাগরির রঙ (Category color for UI)
  color: {
    type: String,
    default: '#3B82F6'
  }
}, {
  timestamps: true
});

// স্লাগ স্বয়ংক্রিয়ভাবে তৈরি করা (Auto-generate slug)
categorySchema.pre('save', function(next) {
  if (!this.slug || this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Category', categorySchema);
