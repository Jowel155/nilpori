// বিভিন্ন helper/utility functions

// Date format করা - Bangla তারিখ format এ
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  
  return d.toLocaleDateString('bn-BD', options);
};

// Reading time calculate করা
export const calculateReadingTime = (content) => {
  if (!content) return 0;
  
  // HTML tags remove করা
  const text = content.replace(/<[^>]*>/g, '');
  
  // Words count করা
  const words = text.trim().split(/\s+/).length;
  
  // Average reading speed 200 words per minute ধরে
  const minutes = Math.ceil(words / 200);
  
  return minutes;
};

// Excerpt তৈরি করা - প্রথম কিছু text নেওয়া
export const createExcerpt = (content, length = 150) => {
  if (!content) return '';
  
  // HTML tags remove করা
  const text = content.replace(/<[^>]*>/g, '');
  
  // নির্দিষ্ট length পর্যন্ত নেওয়া
  if (text.length <= length) return text;
  
  return text.substr(0, length) + '...';
};

// Slug তৈরি করা - title থেকে URL friendly slug
export const createSlug = (text) => {
  if (!text) return '';
  
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // special characters remove
    .replace(/\s+/g, '-') // spaces কে hyphen এ convert
    .replace(/--+/g, '-'); // multiple hyphens কে single hyphen এ convert
};

// Image URL তৈরি করা
export const getImageUrl = (path) => {
  if (!path) return '/images/placeholder.jpg';
  
  // যদি full URL হয়
  if (path.startsWith('http')) return path;
  
  // Backend এর upload folder থেকে image URL
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  return `${API_URL}${path}`;
};

// Number format করা - Bangla সংখ্যায় (optional)
export const formatNumber = (num) => {
  if (!num) return '০';
  
  // English to Bangla number conversion
  const banglaNumbers = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  
  return String(num)
    .split('')
    .map(digit => banglaNumbers[digit] || digit)
    .join('');
};

// Validate email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Truncate text
export const truncate = (text, length = 50) => {
  if (!text || text.length <= length) return text;
  return text.substr(0, length) + '...';
};

// Debounce function - search এর জন্য
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Share URL তৈরি করা - social media sharing এর জন্য
export const getShareUrls = (url, title) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
  };
};

// Check if user is admin
export const isAdmin = (user) => {
  return user?.role === 'admin';
};

// Check if user is editor
export const isEditor = (user) => {
  return user?.role === 'editor';
};

// Format view count
export const formatViewCount = (count) => {
  if (!count) return '০';
  
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + 'M';
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(1) + 'K';
  }
  return formatNumber(count);
};
