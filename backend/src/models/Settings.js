// সাইট সেটিংস মডেল - ওয়েবসাইট কনফিগারেশন সংরক্ষণ করে (Settings Model - Stores website configuration)
const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  // সাইটের নাম (Site name)
  siteName: {
    type: String,
    default: 'Nilpori'
  },
  // সাইট ট্যাগলাইন (Site tagline)
  tagline: {
    type: String,
    default: 'আপনার চিন্তার আয়না'
  },
  // লোগো URL (Logo URL)
  logo: {
    type: String,
    default: null
  },
  // ফেভিকন URL (Favicon URL)
  favicon: {
    type: String,
    default: null
  },
  // ফুটার টেক্সট (Footer text)
  footerText: {
    type: String,
    default: '© 2024 Nilpori. সর্বস্বত্ব সংরক্ষিত।'
  },
  // সোশ্যাল মিডিয়া লিংক (Social media links)
  socialLinks: {
    facebook: { type: String, default: '' },
    twitter: { type: String, default: '' },
    instagram: { type: String, default: '' },
    youtube: { type: String, default: '' },
    linkedin: { type: String, default: '' }
  },
  // SEO ডিফল্ট সেটিংস (SEO default settings)
  seo: {
    defaultMetaTitle: { type: String, default: 'Nilpori - আপনার চিন্তার আয়না' },
    defaultMetaDescription: { type: String, default: 'আধুনিক বাংলা ব্লগিং প্ল্যাটফর্ম' },
    defaultOgImage: { type: String, default: null }
  },
  // কন্টাক্ট তথ্য (Contact information)
  contact: {
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    address: { type: String, default: '' }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Settings', settingsSchema);
