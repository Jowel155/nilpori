# 🚀 Nilpori - দ্রুত শুরু করার গাইড

## ⚡ ৫ মিনিটে প্রজেক্ট চালু করুন

### প্রয়োজনীয়তা
- ✅ Node.js (v18+)
- ✅ MongoDB (Local অথবা Atlas)

---

## 📦 ধাপ ১: Dependencies ইনস্টল করুন

### Backend
\`\`\`bash
cd backend
npm install
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
\`\`\`

---

## ⚙️ ধাপ ২: Environment Variables সেটআপ

### Backend (.env)
\`\`\`bash
cd backend
cp .env.example .env
\`\`\`

**backend/.env** ফাইল এডিট করুন:
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/nilpori
# অথবা MongoDB Atlas এর connection string
\`\`\`

### Frontend (.env.local)
\`\`\`bash
cd frontend
cp .env.example .env.local
\`\`\`

ফাইল ইতিমধ্যে সঠিকভাবে কনফিগার করা আছে!

---

## 🗄️ ধাপ ৩: Database Seed করুন

\`\`\`bash
cd backend
npm run seed
\`\`\`

এটি তৈরি করবে:
- ✅ Admin user (email: admin@nilpori.com, password: Admin@123)
- ✅ Sample categories
- ✅ Sample tags
- ✅ Sample posts

---

## 🎯 ধাপ ৪: প্রজেক্ট চালান

### Terminal 1 - Backend চালান
\`\`\`bash
cd backend
npm run dev
\`\`\`
✅ Backend: http://localhost:5000

### Terminal 2 - Frontend চালান
\`\`\`bash
cd frontend
npm run dev
\`\`\`
✅ Frontend: http://localhost:3000

---

## 🎉 সব কিছু প্রস্তুত!

### 🌐 এখন ভিজিট করুন:

#### পাবলিক সাইট
- **হোম পেজ**: http://localhost:3000
- **পোস্ট দেখুন**: http://localhost:3000/post/[slug]
- **ক্যাটাগরি**: http://localhost:3000/category/[slug]
- **ট্যাগ**: http://localhost:3000/tag/[slug]
- **সার্চ**: http://localhost:3000/search
- **About**: http://localhost:3000/about
- **Contact**: http://localhost:3000/contact

#### Admin Panel
- **Login**: http://localhost:3000/admin/login
- **Dashboard**: http://localhost:3000/admin
- **Posts**: http://localhost:3000/admin/posts
- **Categories**: http://localhost:3000/admin/categories
- **Tags**: http://localhost:3000/admin/tags

#### Backend API
- **API Base**: http://localhost:5000/api
- **API Docs**: http://localhost:5000

---

## 🔑 ডিফল্ট Admin Login

\`\`\`
Email: admin@nilpori.com
Password: Admin@123
\`\`\`

---

## 🛠️ Troubleshooting

### MongoDB Connection Error?
\`\`\`bash
# MongoDB service চালু আছে কিনা চেক করুন
# Mac/Linux:
brew services start mongodb-community

# Windows:
net start MongoDB
\`\`\`

### Port Already in Use?
\`\`\`bash
# Backend port পরিবর্তন করুন (backend/.env):
PORT=5001

# Frontend port পরিবর্তন করুন:
npm run dev -- -p 3001
\`\`\`

### Module Not Found?
\`\`\`bash
# Dependencies আবার ইনস্টল করুন
rm -rf node_modules package-lock.json
npm install
\`\`\`

---

## 📚 পরবর্তী পদক্ষেপ

1. ✍️ **নতুন পোস্ট লিখুন**: Admin Panel → Posts → New Post
2. 🗂️ **ক্যাটাগরি তৈরি করুন**: Admin Panel → Categories
3. 🏷️ **ট্যাগ যোগ করুন**: Admin Panel → Tags
4. ⚙️ **সাইট সেটিংস**: Admin Panel → Settings
5. 👥 **নতুন ইউজার**: Admin Panel → Users

---

## 🌟 প্রধান ফিচার

- ✅ Full-featured Blog System
- ✅ Rich Text Editor
- ✅ Image Upload
- ✅ Comment System
- ✅ Search Functionality
- ✅ SEO Optimized
- ✅ Responsive Design
- ✅ Admin Dashboard
- ✅ Role-based Access

---

## 📖 সম্পূর্ণ ডকুমেন্টেশন

**README.md** দেখুন সম্পূর্ণ তথ্যের জন্য।

---

## 💡 টিপস

1. **প্রথমবার**: seed স্ক্রিপ্ট চালান ডেমো ডেটার জন্য
2. **Development**: `npm run dev` ব্যবহার করুন
3. **Production**: `npm run build && npm start`
4. **Debugging**: Console দেখুন error এর জন্য

---

## 🚀 Happy Coding!

**সাপোর্ট দরকার?** 
- 📧 Email: support@nilpori.com
- 🐛 Issues: GitHub Issues

---

**তৈরি করেছেন ❤️ দিয়ে বাংলাদেশ থেকে**
