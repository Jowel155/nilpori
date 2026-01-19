// ইউজার মডেল - ব্যবহারকারীদের তথ্য সংরক্ষণ করে (User Model - Stores user information)
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // ব্যবহারকারীর নাম (User's name)
  name: {
    type: String,
    required: [true, 'নাম আবশ্যক'],
    trim: true
  },
  // ইমেইল ঠিকানা (Email address)
  email: {
    type: String,
    required: [true, 'ইমেইল আবশ্যক'],
    unique: true,
    lowercase: true,
    trim: true
  },
  // পাসওয়ার্ড (Password)
  password: {
    type: String,
    required: [true, 'পাসওয়ার্ড আবশ্যক'],
    minlength: 6,
    select: false
  },
  // ব্যবহারকারীর ভূমিকা - এডমিন বা এডিটর (User role - Admin or Editor)
  role: {
    type: String,
    enum: ['admin', 'editor'],
    default: 'editor'
  },
  // প্রোফাইল ছবি (Profile picture)
  avatar: {
    type: String,
    default: null
  },
  // বায়ো/পরিচয় (Bio/About)
  bio: {
    type: String,
    default: ''
  },
  // অ্যাকাউন্ট সক্রিয় কিনা (Is account active)
  isActive: {
    type: Boolean,
    default: true
  },
  // রিফ্রেশ টোকেন (Refresh token)
  refreshToken: {
    type: String,
    select: false
  }
}, {
  timestamps: true // তৈরি এবং আপডেট সময় স্বয়ংক্রিয়ভাবে যুক্ত হবে (Created and updated timestamps)
});

// পাসওয়ার্ড সেভ করার আগে হ্যাশ করা (Hash password before saving)
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// পাসওয়ার্ড যাচাই করার মেথড (Method to verify password)
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// পাসওয়ার্ড ছাড়া ইউজার অবজেক্ট রিটার্ন (Return user object without password)
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  delete user.refreshToken;
  return user;
};

module.exports = mongoose.model('User', userSchema);
