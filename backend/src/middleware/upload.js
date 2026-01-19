// ফাইল আপলোড মিডলওয়্যার - Multer ব্যবহার করে (File Upload Middleware - Using Multer)
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// আপলোড ডিরেক্টরি তৈরি করা (Create upload directory)
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// স্টোরেজ কনফিগারেশন (Storage configuration)
const storage = multer.diskStorage({
  // ফাইল কোথায় সেভ হবে (Where to save file)
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  // ফাইলের নাম (Filename)
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// ফাইল ফিল্টার - শুধু ইমেজ অনুমোদিত (File filter - only images allowed)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('শুধুমাত্র ইমেজ ফাইল অনুমোদিত! (jpeg, jpg, png, gif, webp)'));
  }
};

// আপলোড মিডলওয়্যার (Upload middleware)
const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB default
  },
  fileFilter: fileFilter
});

module.exports = upload;
