// ডাটাবেস কানেকশন সেটআপ
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB এর সাথে কানেক্ট করা
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // useNewUrlParser এবং useUnifiedTopology ডিফল্টে true থাকে Mongoose 6+ এ
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // এরর হলে অ্যাপ বন্ধ করে দেওয়া
  }
};

module.exports = connectDB;
