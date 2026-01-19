// ট্যাগ মডেল - পোস্টের ট্যাগ সংরক্ষণ করে (Tag Model - Stores post tags)
const mongoose = require('mongoose');
const slugify = require('slugify');

const tagSchema = new mongoose.Schema({
  // ট্যাগের নাম (Tag name)
  name: {
    type: String,
    required: [true, 'ট্যাগের নাম আবশ্যক'],
    unique: true,
    trim: true
  },
  // URL-friendly স্লাগ (URL-friendly slug)
  slug: {
    type: String,
    unique: true,
    lowercase: true
  }
}, {
  timestamps: true
});

// স্লাগ স্বয়ংক্রিয়ভাবে তৈরি করা (Auto-generate slug)
tagSchema.pre('save', function(next) {
  if (!this.slug || this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Tag', tagSchema);
