# 🌸 নীলপরি (Nilpori) - আধুনিক বাংলা ব্লগ প্ল্যাটফর্ম

নীলপরি একটি সম্পূর্ণ ফিচার-সমৃদ্ধ ব্লগ ওয়েবসাইট যা Next.js, Express.js এবং MongoDB দিয়ে তৈরি।

## 📋 বিষয়সূচী

- [ফিচার সমূহ](#-ফিচার-সমূহ)
- [টেক স্ট্যাক](#-টেক-স্ট্যাক)
- [প্রজেক্ট স্ট্রাকচার](#-প্রজেক্ট-স্ট্রাকচার)
- [ইন্সটলেশন](#-ইন্সটলেশন)
- [চালানোর নিয়ম](#-চালানোর-নিয়ম)
- [এনভায়রনমেন্ট ভেরিয়েবল](#-এনভায়রনমেন্ট-ভেরিয়েবল)
- [API এন্ডপয়েন্ট](#-api-এন্ডপয়েন্ট)
- [ডিপ্লয়মেন্ট](#-ডিপ্লয়মেন্ট)
- [লাইসেন্স](#-লাইসেন্স)

## ✨ ফিচার সমূহ

### পাবলিক ওয়েবসাইট
- 🏠 আকর্ষণীয় হোমপেজ (সর্বশেষ ও ফিচারড পোস্ট)
- 📝 পোস্ট বিস্তারিত পেজ (SEO অপটিমাইজড)
- 🗂️ ক্যাটাগরি ও ট্যাগ ভিত্তিক ফিল্টারিং
- 🔍 শক্তিশালী সার্চ ফাংশনালিটি
- 👤 লেখক প্রোফাইল পেজ
- 💬 কমেন্ট সিস্টেম
- 👁️ ভিউ কাউন্ট ও পড়ার সময়
- 📱 সম্পূর্ণ রেস্পন্সিভ ডিজাইন
- ℹ️ About এবং Contact পেজ

### অ্যাডমিন প্যানেল
- 📊 ড্যাশবোর্ড (স্ট্যাটিস্টিকস সহ)
- ✍️ পোস্ট ম্যানেজমেন্ট (CRUD অপারেশন)
- 🗂️ ক্যাটাগরি ও ট্যাগ ম্যানেজমেন্ট
- 💬 কমেন্ট মডারেশন
- 👥 ইউজার ম্যানেজমেন্ট
- 🖼️ মিডিয়া আপলোড
- ⚙️ সাইট সেটিংস
- 🔐 JWT ভিত্তিক অথেন্টিকেশন

### টেকনিক্যাল ফিচার
- 🚀 Server-Side Rendering (SSR)
- 🎯 SEO Optimized (Meta tags, Sitemap)
- 🔒 Secure Authentication (JWT)
- 📸 Image Upload (Multer)
- ✅ Input Validation
- 🛡️ Security Headers (Helmet)
- ⚡ Fast Performance
- 📝 Rich Text Editor Support

## 🛠️ টেক স্ট্যাক

### Frontend
- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Notifications**: React Hot Toast
- **Rich Editor**: React Quill

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT (Access + Refresh Tokens)
- **File Upload**: Multer
- **Validation**: Express Validator
- **Security**: Helmet, CORS
- **Logging**: Morgan

## 📁 প্রজেক্ট স্ট্রাকচার

\`\`\`
Nilpori/
├── backend/                 # Backend API Server
│   ├── src/
│   │   ├── config/         # কনফিগারেশন ফাইল
│   │   ├── controllers/    # কন্ট্রোলার (বিজনেস লজিক)
│   │   ├── middleware/     # মিডলওয়্যার (auth, error handling)
│   │   ├── models/         # Mongoose Models
│   │   ├── routes/         # API Routes
│   │   └── utils/          # Utility Functions
│   ├── uploads/            # আপলোডেড ফাইল
│   ├── scripts/            # Seed Scripts
│   ├── .env.example        # Environment Variables Example
│   ├── server.js           # মেইন সার্ভার ফাইল
│   └── package.json
│
├── frontend/               # Next.js Frontend
│   ├── src/
│   │   ├── app/           # Next.js App Router Pages
│   │   │   ├── admin/     # Admin Panel Pages
│   │   │   ├── post/      # Post Pages
│   │   │   ├── category/  # Category Pages
│   │   │   ├── tag/       # Tag Pages
│   │   │   ├── author/    # Author Pages
│   │   │   ├── about/     # About Page
│   │   │   ├── contact/   # Contact Page
│   │   │   └── search/    # Search Page
│   │   ├── components/    # React Components
│   │   │   ├── admin/     # Admin Components
│   │   │   ├── blog/      # Blog Components
│   │   │   └── layout/    # Layout Components
│   │   ├── lib/           # Utilities & API Client
│   │   └── store/         # Zustand Store
│   ├── public/            # Static Files
│   ├── .env.example       # Environment Variables Example
│   ├── next.config.js     # Next.js Configuration
│   ├── tailwind.config.js # Tailwind Configuration
│   └── package.json
│
└── README.md              # প্রজেক্ট ডকুমেন্টেশন
\`\`\`

## 🚀 ইন্সটলেশন

### প্রয়োজনীয় সফটওয়্যার
- Node.js (v18 বা তার উপরে)
- MongoDB (Local বা MongoDB Atlas)
- npm বা yarn

### ১. রিপোজিটরি ক্লোন করুন
\`\`\`bash
cd /Users/jwelmiah/Nilpori
\`\`\`

### ২. Backend সেটআপ

\`\`\`bash
cd backend

# Dependencies ইনস্টল করুন
npm install

# .env ফাইল তৈরি করুন
cp .env.example .env

# .env ফাইল এডিট করে MongoDB URI এবং অন্যান্য সেটিংস পূরণ করুন
\`\`\`

### ৩. Frontend সেটআপ

\`\`\`bash
cd ../frontend

# Dependencies ইনস্টল করুন
npm install

# .env.local ফাইল তৈরি করুন
cp .env.example .env.local

# Backend URL সেট করুন
\`\`\`

## 🏃 চালানোর নিয়ম

### Development Mode

#### Backend চালান (Terminal 1)
\`\`\`bash
cd backend
npm run dev
\`\`\`
Backend চলবে: **http://localhost:5000**

#### Frontend চালান (Terminal 2)
\`\`\`bash
cd frontend
npm run dev
\`\`\`
Frontend চলবে: **http://localhost:3000**

### প্রথমবার ডেটাবেস Seed করুন
\`\`\`bash
cd backend
npm run seed
\`\`\`

এটি তৈরি করবে:
- একজন অ্যাডমিন ইউজার (email: admin@nilpori.com, password: Admin@123)
- কিছু ডেমো ক্যাটাগরি
- কিছু ডেমো ট্যাগ
- কিছু ডেমো পোস্ট

## 🔐 ডিফল্ট অ্যাডমিন ক্রেডেনশিয়াল

\`\`\`
Email: admin@nilpori.com
Password: Admin@123
\`\`\`

**Admin Panel**: http://localhost:3000/admin

## 🌐 এনভায়রনমেন্ট ভেরিয়েবল

### Backend (.env)
\`\`\`env
NODE_ENV=development
PORT=5000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/nilpori

# JWT Secrets
JWT_ACCESS_SECRET=your_access_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

# Frontend URL
FRONTEND_URL=http://localhost:3000

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
\`\`\`

### Frontend (.env.local)
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_NAME=Nilpori Blog
NEXT_PUBLIC_SITE_URL=http://localhost:3000
\`\`\`

## 📡 API এন্ডপয়েন্ট

### Authentication
- `POST /api/auth/register` - নতুন ইউজার রেজিস্টার
- `POST /api/auth/login` - লগইন
- `POST /api/auth/logout` - লগআউট
- `POST /api/auth/refresh` - রিফ্রেশ টোকেন
- `GET /api/auth/me` - বর্তমান ইউজার

### Posts
- `GET /api/posts` - সব পোস্ট
- `GET /api/posts/:slug` - একটি পোস্ট
- `POST /api/posts` - নতুন পোস্ট (Auth)
- `PUT /api/posts/:id` - পোস্ট আপডেট (Auth)
- `DELETE /api/posts/:id` - পোস্ট ডিলিট (Auth)
- `GET /api/posts/search?q=query` - পোস্ট সার্চ

### Categories
- `GET /api/categories` - সব ক্যাটাগরি
- `GET /api/categories/:slug` - একটি ক্যাটাগরি
- `POST /api/categories` - নতুন ক্যাটাগরি (Admin)
- `PUT /api/categories/:id` - আপডেট (Admin)
- `DELETE /api/categories/:id` - ডিলিট (Admin)

### Tags
- `GET /api/tags` - সব ট্যাগ
- `GET /api/tags/:slug/posts` - ট্যাগের পোস্ট
- `POST /api/tags` - নতুন ট্যাগ (Admin)
- `PUT /api/tags/:id` - আপডেট (Admin)
- `DELETE /api/tags/:id` - ডিলিট (Admin)

### Comments
- `GET /api/comments/post/:postId` - পোস্টের কমেন্ট
- `POST /api/comments` - নতুন কমেন্ট
- `PUT /api/comments/:id` - আপডেট (Admin)
- `DELETE /api/comments/:id` - ডিলিট (Admin)

### Dashboard
- `GET /api/dashboard/stats` - ড্যাশবোর্ড স্ট্যাটিস্টিকস (Admin)

### Upload
- `POST /api/upload` - ফাইল আপলোড (Auth)

## 🚢 ডিপ্লয়মেন্ট

### MongoDB Atlas সেটআপ
1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) এ একাউন্ট তৈরি করুন
2. একটি ফ্রি ক্লাস্টার তৈরি করুন
3. Database User তৈরি করুন
4. Network Access এ Your IP বা 0.0.0.0/0 যোগ করুন
5. Connection String কপি করুন

### Backend ডিপ্লয়মেন্ট (Render)

1. [Render.com](https://render.com) এ একাউন্ট তৈরি করুন
2. "New Web Service" তৈরি করুন
3. GitHub রিপো কানেক্ট করুন
4. Settings:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment Variables**: .env থেকে সব ভ্যারিয়েবল যোগ করুন

### Frontend ডিপ্লয়মেন্ট (Vercel)

1. [Vercel](https://vercel.com) এ একাউন্ট তৈরি করুন
2. "New Project" তৈরি করুন
3. GitHub রিপো কানেক্ট করুন
4. Settings:
   - **Root Directory**: `frontend`
   - **Environment Variables**: 
     - `NEXT_PUBLIC_API_URL`: আপনার Render Backend URL
     - অন্যান্য ভ্যারিয়েবল

### ডিপ্লয়মেন্ট চেকলিস্ট
- ✅ MongoDB Atlas ডাটাবেস সেটআপ
- ✅ Backend Environment Variables সেট করা
- ✅ Frontend Environment Variables সেট করা
- ✅ CORS Settings আপডেট করা
- ✅ JWT Secrets পরিবর্তন করা
- ✅ Production URL সেট করা

## 🎨 ফিচার টু-ডু

আপনি নিজে যোগ করতে পারেন:
- [ ] Social Media Share বাটন
- [ ] Newsletter Subscription
- [ ] RSS Feed
- [ ] সোশ্যাল লগইন (Google, Facebook)
- [ ] পোস্ট লাইক/রিঅ্যাক্ট ফিচার
- [ ] ডার্ক মোড
- [ ] Multi-language Support
- [ ] Email Notifications
- [ ] Advanced Analytics
- [ ] পোস্ট Scheduling
- [ ] Image Optimization (Cloudinary/S3)

## 📝 কোড স্টাইল

- সব ফাইলে বাংলা কমেন্ট যোগ করা আছে
- Clean Code Principles অনুসরণ করা হয়েছে
- Consistent Naming Convention
- Proper Error Handling
- Security Best Practices

## 🤝 কন্ট্রিবিউশন

এই প্রজেক্টে কন্ট্রিবিউট করতে চাইলে:
1. Fork করুন
2. Feature Branch তৈরি করুন
3. Changes Commit করুন
4. Pull Request পাঠান

## 📧 সাপোর্ট

কোনো সমস্যা হলে:
- GitHub Issues তৈরি করুন
- Email: support@nilpori.com

## 📄 লাইসেন্স

এই প্রজেক্ট MIT লাইসেন্সের অধীনে প্রকাশিত।

## 🙏 কৃতজ্ঞতা

- Next.js Team
- Express.js Community
- MongoDB Team
- সব Open Source Developers

---

**তৈরি করেছেন ❤️ দিয়ে বাংলাদেশ থেকে**

🌸 **নীলপরি - জ্ঞান ভাগাভাগির প্ল্যাটফর্ম**
