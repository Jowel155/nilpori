// 404 পেজ - যখন পেজ পাওয়া যায় না (404 Not Found Page)
import Link from 'next/link';
import { FiHome, FiSearch, FiArrowLeft } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-2xl mx-auto px-4 text-center">
        {/* 404 বড় টেক্সট */}
        <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4">
          404
        </h1>

        {/* মূল মেসেজ */}
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          পেজ পাওয়া যায়নি
        </h2>

        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          দুঃখিত! আপনি যে পেজটি খুঁজছেন সেটি আর বিদ্যমান নেই বা সরানো হয়েছে।
        </p>

        {/* ইলাস্ট্রেশন */}
        <div className="mb-8">
          <svg
            className="w-64 h-64 mx-auto text-gray-400 dark:text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* অ্যাকশন বাটন */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            <FiHome className="mr-2" />
            হোম পেজে ফিরে যান
          </Link>

          <Link
            href="/search"
            className="inline-flex items-center justify-center px-6 py-3 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700"
          >
            <FiSearch className="mr-2" />
            সার্চ করুন
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
          >
            <FiArrowLeft className="mr-2" />
            পেছনে যান
          </button>
        </div>

        {/* জনপ্রিয় লিংক */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            অথবা এই পেজগুলো দেখতে পারেন:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/about"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
            >
              আমাদের সম্পর্কে
            </Link>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <Link
              href="/contact"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
            >
              যোগাযোগ
            </Link>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <Link
              href="/category/technology"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
            >
              প্রযুক্তি
            </Link>
            <span className="text-gray-300 dark:text-gray-600">•</span>
            <Link
              href="/category/lifestyle"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
            >
              জীবনযাপন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
