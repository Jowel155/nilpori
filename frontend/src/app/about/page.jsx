// About Page - সাইট সম্পর্কে পেজ
import { FaHeart, FaUsers, FaPenFancy, FaRocket } from 'react-icons/fa';

export const metadata = {
  title: 'আমাদের সম্পর্কে - Nilpori Blog',
  description: 'নীলপরি - একটি আধুনিক বাংলা ব্লগ প্ল্যাটফর্ম যেখানে আপনি পাবেন প্রযুক্তি, জীবনযাত্রা, এবং আরও অনেক কিছু।'
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            স্বাগতম 🌸 নীলপরিতে
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            আমরা একটি আধুনিক বাংলা ব্লগ প্ল্যাটফর্ম যেখানে লেখক এবং পাঠকরা একসাথে 
            জ্ঞান ভাগাভাগি করেন এবং নতুন কিছু শেখেন।
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            আমাদের লক্ষ্য
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            নীলপরি একটি মুক্ত এবং স্বাধীন ব্লগ প্ল্যাটফর্ম যেখানে যে কেউ তাদের চিন্তা, 
            অভিজ্ঞতা এবং জ্ঞান শেয়ার করতে পারেন। আমরা বিশ্বাস করি যে প্রতিটি কণ্ঠস্বর 
            গুরুত্বপূর্ণ এবং প্রতিটি গল্প শোনার যোগ্য।
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            আমাদের প্ল্যাটফর্মে আপনি পাবেন প্রযুক্তি, জীবনযাত্রা, শিক্ষা, সংস্কৃতি, 
            এবং আরও অনেক বিষয়ে মানসম্মত কন্টেন্ট।
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <FaPenFancy className="text-3xl text-blue-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">মানসম্মত কন্টেন্ট</h3>
            </div>
            <p className="text-gray-700">
              আমরা নিশ্চিত করি যে প্রতিটি পোস্ট সযত্নে লেখা এবং পাঠকদের জন্য মূল্যবান।
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <FaUsers className="text-3xl text-green-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">সক্রিয় কমিউনিটি</h3>
            </div>
            <p className="text-gray-700">
              আমাদের লেখক এবং পাঠকদের একটি সক্রিয় কমিউনিটি যারা নিয়মিত তথ্য এবং মতামত শেয়ার করেন।
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <FaRocket className="text-3xl text-purple-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">আধুনিক প্রযুক্তি</h3>
            </div>
            <p className="text-gray-700">
              Next.js এবং অত্যাধুনিক প্রযুক্তি দিয়ে তৈরি দ্রুত এবং নির্ভরযোগ্য প্ল্যাটফর্ম।
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <FaHeart className="text-3xl text-red-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">ভালোবাসা দিয়ে তৈরি</h3>
            </div>
            <p className="text-gray-700">
              প্রতিটি ফিচার এবং ডিজাইন পাঠক এবং লেখকদের অভিজ্ঞতা মাথায় রেখে তৈরি করা হয়েছে।
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-md p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            আমাদের সাথে যুক্ত হন
          </h2>
          <p className="text-lg mb-6 opacity-90">
            আপনিও যদি লিখতে ভালোবাসেন এবং আপনার চিন্তা শেয়ার করতে চান, 
            তাহলে আমাদের সাথে যোগ দিন। একসাথে আমরা একটি সুন্দর কমিউনিটি তৈরি করব।
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            যোগাযোগ করুন
          </a>
        </div>
      </div>
    </div>
  );
}
