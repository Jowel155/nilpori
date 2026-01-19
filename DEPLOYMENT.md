# 🚢 Nilpori - ডিপ্লয়মেন্ট গাইড

এই গাইড আপনাকে Nilpori Blog প্রোডাকশনে ডিপ্লয় করতে সাহায্য করবে।

---

## 📋 সূচিপত্র
1. [MongoDB Atlas সেটআপ](#1-mongodb-atlas-সেটআপ)
2. [Backend ডিপ্লয়মেন্ট (Render)](#2-backend-ডিপ্লয়মেন্ট-render)
3. [Frontend ডিপ্লয়মেন্ট (Vercel)](#3-frontend-ডিপ্লয়মেন্ট-vercel)
4. [ফাইনাল চেকলিস্ট](#4-ফাইনাল-চেকলিস্ট)

---

## 1. MongoDB Atlas সেটআপ

### ধাপ ১.১: একাউন্ট তৈরি
1. যান: https://www.mongodb.com/cloud/atlas
2. "Start Free" ক্লিক করুন
3. সাইন আপ করুন (Google/GitHub দিয়ে দ্রুত)

### ধাপ ১.২: ক্লাস্টার তৈরি
1. "Build a Database" ক্লিক করুন
2. **FREE Tier** সিলেক্ট করুন (M0 Sandbox)
3. **Provider**: AWS
4. **Region**: Singapore বা Mumbai (নিকটতম)
5. **Cluster Name**: Nilpori
6. "Create Cluster" ক্লিক করুন

### ধাপ ১.৩: Database User তৈরি
1. **Security → Database Access** যান
2. "Add New Database User" ক্লিক করুন
3. **Authentication Method**: Password
4. **Username**: nilpori_admin
5. **Password**: একটি শক্তিশালী পাসওয়ার্ড (সেভ করে রাখুন!)
6. **Database User Privileges**: Read and write to any database
7. "Add User" ক্লিক করুন

### ধাপ ১.৪: Network Access সেটআপ
1. **Security → Network Access** যান
2. "Add IP Address" ক্লিক করুন
3. "Allow Access from Anywhere" সিলেক্ট করুন
4. IP Address: `0.0.0.0/0` (সব IP থেকে access)
5. "Confirm" ক্লিক করুন

⚠️ **নোট**: Production এ শুধু আপনার সার্ভার IP ব্যবহার করুন।

### ধাপ ১.৫: Connection String পান
1. **Deployment → Database** এ ফিরে যান
2. "Connect" বাটন ক্লিক করুন
3. "Connect your application" সিলেক্ট করুন
4. **Driver**: Node.js
5. Connection string কপি করুন:

\`\`\`
mongodb+srv://nilpori_admin:<password>@nilpori.xxxxx.mongodb.net/?retryWrites=true&w=majority
\`\`\`

6. `<password>` এর জায়গায় আপনার পাসওয়ার্ড বসান

---

## 2. Backend ডিপ্লয়মেন্ট (Render)

### ধাপ ২.১: Render একাউন্ট
1. যান: https://render.com
2. GitHub দিয়ে সাইন আপ করুন

### ধাপ ২.২: New Web Service তৈরি
1. Dashboard → "New +" → "Web Service"
2. GitHub repository কানেক্ট করুন
3. Repository সিলেক্ট করুন

### ধাপ ২.৩: Configure Settings

**Basic Info:**
- **Name**: nilpori-backend
- **Region**: Singapore (নিকটতম)
- **Branch**: main

**Build & Deploy:**
- **Root Directory**: `backend`
- **Runtime**: Node
- **Build Command**: `npm install`
- **Start Command**: `node server.js`

**Instance Type:**
- **Free** সিলেক্ট করুন

### ধাপ ২.৪: Environment Variables যোগ করুন

"Advanced" সেকশনে Environment Variables যোগ করুন:

\`\`\`env
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://nilpori_admin:your_password@nilpori.xxxxx.mongodb.net/nilpori?retryWrites=true&w=majority
JWT_ACCESS_SECRET=your_very_strong_random_secret_key_here_minimum_32_chars
JWT_REFRESH_SECRET=another_very_strong_random_secret_key_here_minimum_32_chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
FRONTEND_URL=https://your-frontend-url.vercel.app
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
\`\`\`

⚠️ **গুরুত্বপূর্ণ**:
- MongoDB connection string সঠিক হতে হবে
- JWT secrets অবশ্যই পরিবর্তন করুন (minimum 32 characters)
- FRONTEND_URL আপডেট করবেন Vercel deploy এর পর

### ধাপ ২.৫: Deploy করুন
1. "Create Web Service" ক্লিক করুন
2. Build শেষ হওয়া পর্যন্ত অপেক্ষা করুন (5-10 মিনিট)
3. আপনার backend URL পাবেন: `https://nilpori-backend.onrender.com`

### ধাপ ২.৬: Database Seed করুন (Optional)

একবার deploy হলে, Render Shell ব্যবহার করে:
1. Dashboard → Your Service → Shell
2. চালান:
\`\`\`bash
npm run seed
\`\`\`

---

## 3. Frontend ডিপ্লয়মেন্ট (Vercel)

### ধাপ ৩.১: Vercel একাউন্ট
1. যান: https://vercel.com
2. GitHub দিয়ে সাইন আপ করুন

### ধাপ ৩.২: New Project
1. "Add New" → "Project"
2. Import Git Repository
3. আপনার repository সিলেক্ট করুন

### ধাপ ৩.৩: Configure Project

**Build Settings:**
- **Framework Preset**: Next.js
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: (Leave default)
- **Install Command**: `npm install`

### ধাপ ৩.৪: Environment Variables

\`\`\`env
NEXT_PUBLIC_API_URL=https://nilpori-backend.onrender.com/api
NEXT_PUBLIC_SITE_NAME=Nilpori Blog
NEXT_PUBLIC_SITE_URL=https://your-site-name.vercel.app
\`\`\`

⚠️ **নোট**: 
- `NEXT_PUBLIC_API_URL` এ আপনার Render backend URL দিন
- `/api` শেষে যোগ করতে ভুলবেন না

### ধাপ ৩.৫: Deploy করুন
1. "Deploy" বাটন ক্লিক করুন
2. Build শেষ হওয়া পর্যন্ত অপেক্ষা করুন (3-5 মিনিট)
3. আপনার site live হয়ে যাবে!

### ধাপ ৩.৬: Custom Domain (Optional)
1. Settings → Domains
2. আপনার domain যোগ করুন
3. DNS settings কনফিগার করুন

---

## 4. ফাইনাল চেকলিস্ট

### ✅ MongoDB Atlas
- [ ] Cluster তৈরি হয়েছে
- [ ] Database user তৈরি হয়েছে
- [ ] Network access সেটআপ হয়েছে
- [ ] Connection string কপি করা হয়েছে

### ✅ Backend (Render)
- [ ] Web service তৈরি হয়েছে
- [ ] সব environment variables সেট করা হয়েছে
- [ ] JWT secrets পরিবর্তন করা হয়েছে
- [ ] MongoDB connection string সঠিক
- [ ] Deploy সফল হয়েছে
- [ ] API endpoint কাজ করছে

### ✅ Frontend (Vercel)
- [ ] Project deploy হয়েছে
- [ ] Backend URL সঠিক
- [ ] Environment variables সেট করা হয়েছে
- [ ] Site live এবং accessible

### ✅ CORS & URLs
- [ ] Backend FRONTEND_URL আপডেট করা হয়েছে
- [ ] Frontend API URL আপডেট করা হয়েছে
- [ ] CORS কনফিগারেশন সঠিক

---

## 🧪 টেস্টিং

### Backend API Test:
\`\`\`bash
curl https://nilpori-backend.onrender.com/
\`\`\`

Expected Response:
\`\`\`json
{
  "message": "Nilpori Blog API সক্রিয় আছে 🚀",
  "version": "1.0.0"
}
\`\`\`

### Frontend Test:
1. ব্রাউজারে আপনার Vercel URL খুলুন
2. হোম পেজ লোড হচ্ছে কিনা দেখুন
3. Admin login পেজ চেক করুন
4. API calls কাজ করছে কিনা দেখুন (Network tab)

---

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Connection string চেক করুন
- Password এ special characters থাকলে URL encode করুন
- Network access settings দেখুন

### "CORS Error"
- Backend এর FRONTEND_URL সঠিক আছে কিনা দেখুন
- Redeploy করুন উভয় সার্ভিস

### "500 Internal Server Error"
- Render logs দেখুন
- Environment variables চেক করুন
- MongoDB connection চেক করুন

### Render Free Tier Sleep Issue
⚠️ Free tier 15 মিনিট inactive থাকলে sleep mode এ যায়। প্রথম request এ 30-60 সেকেন্ড সময় নিতে পারে।

**Solution**: 
- Paid plan এ upgrade করুন
- বা Cron job ব্যবহার করুন service alive রাখতে

---

## 💰 খরচ অনুমান

### ফ্রি টায়ার
- MongoDB Atlas M0: **Free**
- Render Free: **Free** (sleep after 15 min inactivity)
- Vercel Hobby: **Free**

**Total: $0/month** ✅

### Recommended Paid (Low Traffic)
- MongoDB Atlas M2: **$9/month**
- Render Starter: **$7/month**
- Vercel Pro: **$20/month**

**Total: ~$36/month**

---

## 🔒 সিকিউরিটি Tips

1. ✅ JWT secrets কখনো শেয়ার করবেন না
2. ✅ MongoDB Atlas এ proper IP whitelist ব্যবহার করুন
3. ✅ Environment variables কখনো commit করবেন না
4. ✅ Admin পাসওয়ার্ড পরিবর্তন করুন
5. ✅ HTTPS সবসময় ব্যবহার করুন

---

## 📊 Monitoring

### Render
- Dashboard → Your Service → Logs
- Real-time logs দেখুন

### Vercel
- Dashboard → Your Project → Analytics
- Traffic, errors দেখুন

### MongoDB Atlas
- Dashboard → Metrics
- Database performance monitor করুন

---

## 🚀 Next Steps

1. ✅ Custom domain কনফিগার করুন
2. ✅ SSL certificate সেটআপ করুন (automatic)
3. ✅ Backup strategy প্ল্যান করুন
4. ✅ Monitoring সেটআপ করুন
5. ✅ CI/CD pipeline সেটআপ করুন (optional)

---

## 📧 সাপোর্ট

সমস্যা হলে:
- 📖 Render Docs: https://render.com/docs
- 📖 Vercel Docs: https://vercel.com/docs
- 📖 MongoDB Docs: https://docs.mongodb.com/

---

**শুভকামনা! 🎉 আপনার Nilpori Blog এখন live!**
