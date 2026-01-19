// মেইন সার্ভার ফাইল (Main Server File)
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const path = require('path');
const connectDB = require('./src/utils/db');
const {
  notFound,
  errorHandler,
  handleValidationError,
  handleDuplicateKeyError
} = require('./src/middleware/errorHandler');

// ডাটাবেস সংযোগ (Connect to database)
connectDB();

// এক্সপ্রেস অ্যাপ তৈরি (Create Express app)
const app = express();

// মিডলওয়্যার (Middleware)
app.use(helmet()); // নিরাপত্তা হেডার (Security headers)
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
})); // CORS সক্ষম করা (Enable CORS)
app.use(morgan('dev')); // লগিং (Logging)
app.use(express.json()); // JSON পার্স করা (Parse JSON)
app.use(express.urlencoded({ extended: true })); // URL এনকোডেড ডেটা পার্স (Parse URL-encoded data)
app.use(cookieParser()); // কুকি পার্স করা (Parse cookies)

// স্ট্যাটিক ফাইল সার্ভ করা (Serve static files)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// রাউট ইমপোর্ট করা (Import routes)
const authRoutes = require('./src/routes/authRoutes');
const postRoutes = require('./src/routes/postRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const tagRoutes = require('./src/routes/tagRoutes');
const commentRoutes = require('./src/routes/commentRoutes');
const userRoutes = require('./src/routes/userRoutes');
const uploadRoutes = require('./src/routes/uploadRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const settingsRoutes = require('./src/routes/settingsRoutes');

// রাউট ব্যবহার করা (Use routes)
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/settings', settingsRoutes);

// হোম রাউট (Home route)
app.get('/', (req, res) => {
  res.json({
    message: 'Nilpori Blog API সক্রিয় আছে 🚀',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      posts: '/api/posts',
      categories: '/api/categories',
      tags: '/api/tags',
      comments: '/api/comments',
      users: '/api/users',
      upload: '/api/upload',
      dashboard: '/api/dashboard',
      settings: '/api/settings'
    }
  });
});

// এরর হ্যান্ডলিং মিডলওয়্যার (Error handling middleware)
app.use(handleValidationError);
app.use(handleDuplicateKeyError);
app.use(notFound);
app.use(errorHandler);

// সার্ভার শুরু করা (Start server)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║                                           ║
║   🌸 Nilpori Blog API চলছে 🌸            ║
║                                           ║
║   Port: ${PORT}                           ║
║   Environment: ${process.env.NODE_ENV || 'development'}              ║
║   URL: http://localhost:${PORT}           ║
║                                           ║
╚═══════════════════════════════════════════╝
  `);
});
