// ডাটাবেসে নমুনা ডেটা যুক্ত করার স্ক্রিপ্ট (Seed script to populate database with sample data)
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Category = require('../src/models/Category');
const Tag = require('../src/models/Tag');
const Post = require('../src/models/Post');
const Settings = require('../src/models/Settings');

// ডাটাবেস সংযোগ (Connect to database)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB সংযুক্ত হয়েছে'))
  .catch(err => console.error('❌ MongoDB সংযোগ ব্যর্থ:', err));

// নমুনা ডেটা (Sample data)
const seedData = async () => {
  try {
    // পুরনো ডেটা মুছে ফেলা (Delete old data)
    console.log('🗑️  পুরনো ডেটা মুছে ফেলা হচ্ছে...');
    await User.deleteMany({});
    await Category.deleteMany({});
    await Tag.deleteMany({});
    await Post.deleteMany({});
    await Settings.deleteMany({});

    // ইউজার তৈরি করা (Create users)
    console.log('👤 ইউজার তৈরি হচ্ছে...');
    const admin = await User.create({
      name: 'এডমিন',
      email: 'admin@nilpori.com',
      password: 'admin123',
      role: 'admin',
      bio: 'Nilpori ব্লগের প্রধান এডমিন'
    });

    const editor = await User.create({
      name: 'সম্পাদক',
      email: 'editor@nilpori.com',
      password: 'editor123',
      role: 'editor',
      bio: 'Nilpori ব্লগের কন্টেন্ট সম্পাদক'
    });

    // ক্যাটাগরি তৈরি করা (Create categories)
    console.log('📁 ক্যাটাগরি তৈরি হচ্ছে...');
    const categories = await Category.insertMany([
      { name: 'প্রযুক্তি', description: 'প্রযুক্তি বিষয়ক লেখা', color: '#3B82F6' },
      { name: 'জীবনযাপন', description: 'জীবনযাপন এবং লাইফস্টাইল', color: '#10B981' },
      { name: 'ভ্রমণ', description: 'ভ্রমণ কাহিনী এবং গাইড', color: '#F59E0B' },
      { name: 'খাবার', description: 'রান্না এবং খাবারের রেসিপি', color: '#EF4444' },
      { name: 'শিক্ষা', description: 'শিক্ষা এবং ক্যারিয়ার', color: '#8B5CF6' }
    ]);

    // ট্যাগ তৈরি করা (Create tags)
    console.log('🏷️  ট্যাগ তৈরি হচ্ছে...');
    const tags = await Tag.insertMany([
      { name: 'ওয়েব ডেভেলপমেন্ট' },
      { name: 'কৃত্রিম বুদ্ধিমত্তা' },
      { name: 'স্বাস্থ্য' },
      { name: 'ফিটনেস' },
      { name: 'বাংলাদেশ' },
      { name: 'রেসিপি' },
      { name: 'টিউটোরিয়াল' },
      { name: 'টিপস' }
    ]);

    // পোস্ট তৈরি করা (Create posts)
    console.log('📝 পোস্ট তৈরি হচ্ছে...');
    const posts = await Post.insertMany([
      {
        title: 'ওয়েব ডেভেলপমেন্টে Next.js এর গুরুত্ব',
        excerpt: 'Next.js হলো একটি শক্তিশালী React ফ্রেমওয়ার্ক যা আধুনিক ওয়েব অ্যাপ্লিকেশন তৈরিতে সহায়তা করে।',
        content: `<h2>Next.js কি?</h2>
<p>Next.js হলো একটি React ফ্রেমওয়ার্ক যা Vercel দ্বারা তৈরি। এটি সার্ভার-সাইড রেন্ডারিং, স্ট্যাটিক সাইট জেনারেশন এবং আরও অনেক ফিচার প্রদান করে।</p>

<h3>মূল বৈশিষ্ট্য</h3>
<ul>
<li>সার্ভার-সাইড রেন্ডারিং (SSR)</li>
<li>স্ট্যাটিক সাইট জেনারেশন (SSG)</li>
<li>API রাউট</li>
<li>ইমেজ অপটিমাইজেশন</li>
<li>ফাইল-বেসড রাউটিং</li>
</ul>

<h3>কেন Next.js ব্যবহার করবেন?</h3>
<p>Next.js ব্যবহার করে আপনি দ্রুত এবং SEO-বান্ধব ওয়েবসাইট তৈরি করতে পারবেন। এটি পারফরম্যান্স এবং ডেভেলপার এক্সপেরিয়েন্স দুটোতেই অসাধারণ।</p>`,
        author: admin._id,
        category: categories[0]._id,
        tags: [tags[0]._id, tags[6]._id],
        status: 'published',
        publishedAt: new Date(),
        isFeatured: true,
        views: 125,
        likes: 45
      },
      {
        title: 'স্বাস্থ্যকর জীবনযাপনের ১০টি টিপস',
        excerpt: 'একটি স্বাস্থ্যকর জীবনযাপনের জন্য কিছু সহজ কিন্তু কার্যকর টিপস যা আপনার দৈনন্দিন জীবনে অনুসরণ করতে পারেন।',
        content: `<h2>স্বাস্থ্যকর জীবনের গুরুত্ব</h2>
<p>স্বাস্থ্যই সকল সুখের মূল। একটি স্বাস্থ্যকর জীবনযাপন আপনাকে শারীরিক ও মানসিকভাবে সুস্থ রাখে।</p>

<h3>প্রধান টিপস</h3>
<ol>
<li>নিয়মিত ব্যায়াম করুন</li>
<li>পর্যাপ্ত পানি পান করুন</li>
<li>সুষম খাবার খান</li>
<li>পর্যাপ্ত ঘুম নিশ্চিত করুন</li>
<li>মানসিক চাপ কমান</li>
</ol>`,
        author: editor._id,
        category: categories[1]._id,
        tags: [tags[2]._id, tags[3]._id, tags[7]._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 86400000),
        views: 89,
        likes: 32
      },
      {
        title: 'বাংলাদেশের সুন্দরবন ভ্রমণ গাইড',
        excerpt: 'বিশ্বের সবচেয়ে বড় ম্যানগ্রোভ বন সুন্দরবন ভ্রমণের একটি সম্পূর্ণ গাইড।',
        content: `<h2>সুন্দরবন - প্রকৃতির অপরূপ সৌন্দর্য</h2>
<p>সুন্দরবন বাংলাদেশ এবং ভারতের সীমানায় অবস্থিত বিশ্বের বৃহত্তম ম্যানগ্রোভ বন। এটি ইউনেস্কো ওয়ার্ল্ড হেরিটেজ সাইট।</p>

<h3>কিভাবে যাবেন</h3>
<p>ঢাকা থেকে বাসে করে খুলনা বা মংলা গিয়ে সেখান থেকে লঞ্চে করে সুন্দরবন যেতে পারবেন।</p>

<h3>দর্শনীয় স্থান</h3>
<ul>
<li>হিরণ পয়েন্ট</li>
<li>কটকা</li>
<li>কচিখালী</li>
<li>দুবলার চর</li>
</ul>`,
        author: admin._id,
        category: categories[2]._id,
        tags: [tags[4]._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 172800000),
        isFeatured: true,
        views: 156,
        likes: 67
      },
      {
        title: 'বাংলাদেশি ইলিশ মাছের রেসিপি',
        excerpt: 'বাংলাদেশের জাতীয় মাছ ইলিশ দিয়ে কয়েকটি সুস্বাদু রান্নার রেসিপি।',
        content: `<h2>ইলিশ মাছ - বাঙালির প্রিয়</h2>
<p>ইলিশ মাছ বাংলাদেশের জাতীয় মাছ এবং বাঙালিদের সবচেয়ে প্রিয় মাছগুলির একটি।</p>

<h3>ইলিশ ভাজা</h3>
<p>সবচেয়ে সহজ এবং জনপ্রিয় ইলিশ রান্না। হলুদ, লবণ মাখিয়ে তেলে ভেজে নিন।</p>

<h3>ইলিশ পাতুরি</h3>
<p>কলাপাতায় মোড়ানো ইলিশ মাছের একটি ঐতিহ্যবাহী রান্না।</p>`,
        author: editor._id,
        category: categories[3]._id,
        tags: [tags[4]._id, tags[5]._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 259200000),
        views: 203,
        likes: 89
      },
      {
        title: 'কৃত্রিম বুদ্ধিমত্তা এবং ভবিষ্যৎ',
        excerpt: 'AI প্রযুক্তি কিভাবে আমাদের ভবিষ্যৎ পরিবর্তন করবে তার একটি বিস্তারিত আলোচনা।',
        content: `<h2>কৃত্রিম বুদ্ধিমত্তার যুগ</h2>
<p>কৃত্রিম বুদ্ধিমত্তা (AI) আধুনিক প্রযুক্তির একটি বৈপ্লবিক অগ্রগতি।</p>

<h3>AI এর ব্যবহার</h3>
<ul>
<li>স্বাস্থ্যসেবা</li>
<li>শিক্ষা</li>
<li>ব্যবসা</li>
<li>বিনোদন</li>
</ul>`,
        author: admin._id,
        category: categories[0]._id,
        tags: [tags[1]._id, tags[6]._id],
        status: 'draft',
        views: 0,
        likes: 0
      }
    ]);

    // সেটিংস তৈরি করা (Create settings)
    console.log('⚙️  সেটিংস তৈরি হচ্ছে...');
    await Settings.create({
      siteName: 'Nilpori',
      tagline: 'আপনার চিন্তার আয়না',
      footerText: '© 2024 Nilpori. সর্বস্বত্ব সংরক্ষিত।',
      socialLinks: {
        facebook: 'https://facebook.com/nilpori',
        twitter: 'https://twitter.com/nilpori',
        instagram: 'https://instagram.com/nilpori'
      },
      contact: {
        email: 'contact@nilpori.com'
      }
    });

    console.log('✅ নমুনা ডেটা সফলভাবে যুক্ত হয়েছে!');
    console.log('\n📊 তৈরি হয়েছে:');
    console.log(`   - ${2} জন ইউজার`);
    console.log(`   - ${categories.length} টি ক্যাটাগরি`);
    console.log(`   - ${tags.length} টি ট্যাগ`);
    console.log(`   - ${posts.length} টি পোস্ট`);
    console.log('\n🔐 লগইন তথ্য:');
    console.log('   এডমিন: admin@nilpori.com / admin123');
    console.log('   এডিটর: editor@nilpori.com / editor123');

    process.exit(0);
  } catch (error) {
    console.error('❌ ডেটা যুক্ত করতে ব্যর্থ:', error);
    process.exit(1);
  }
};

// স্ক্রিপ্ট চালানো (Run script)
seedData();
