// এরর হ্যান্ডলিং মিডলওয়্যার (Error Handling Middleware)

// 404 নট ফাউন্ড হ্যান্ডলার (404 Not Found handler)
exports.notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// গ্লোবাল এরর হ্যান্ডলার (Global error handler)
exports.errorHandler = (err, req, res, next) => {
  // স্ট্যাটাস কোড সেট করা (Set status code)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  // এরর রেসপন্স পাঠানো (Send error response)
  res.json({
    success: false,
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
    ...(err.errors && { errors: err.errors }) // ভ্যালিডেশন এরর (Validation errors)
  });
};

// Mongoose ভ্যালিডেশন এরর হ্যান্ডলার (Mongoose validation error handler)
exports.handleValidationError = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      success: false,
      message: 'ভ্যালিডেশন এরর',
      errors
    });
  }
  next(err);
};

// Duplicate key এরর হ্যান্ডলার (Duplicate key error handler)
exports.handleDuplicateKeyError = (err, req, res, next) => {
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).json({
      success: false,
      message: `${field} ইতিমধ্যে ব্যবহৃত হচ্ছে।`
    });
  }
  next(err);
};
