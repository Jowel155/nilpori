// Website এর Footer component
'use client';

import Link from 'next/link';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-800 border-t dark:border-gray-700">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              নীলপরী
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              আমরা আপনাদের জন্য নিয়ে আসি সেরা মানের কন্টেন্ট। প্রযুক্তি, জীবনযাত্রা, 
              সংস্কৃতি এবং আরও অনেক বিষয়ে আমাদের সাথে থাকুন।
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              দ্রুত লিংক
            </h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  হোম
                </Link>
              </li>
              <li>
                <Link 
                  href="/categories" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  ক্যাটাগরি
                </Link>
              </li>
              <li>
                <Link 
                  href="/tags" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  ট্যাগ
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  আমাদের সম্পর্কে
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              জনপ্রিয় ক্যাটাগরি
            </h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/category/technology" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  প্রযুক্তি
                </Link>
              </li>
              <li>
                <Link 
                  href="/category/lifestyle" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  জীবনযাত্রা
                </Link>
              </li>
              <li>
                <Link 
                  href="/category/culture" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  সংস্কৃতি
                </Link>
              </li>
              <li>
                <Link 
                  href="/category/travel" 
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
                >
                  ভ্রমণ
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              যোগাযোগ করুন
            </h3>
            <div className="space-y-4">
              <Link 
                href="/contact" 
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
              >
                <FiMail />
                <span>যোগাযোগ ফর্ম</span>
              </Link>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4 pt-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition"
                  aria-label="Facebook"
                >
                  <FiFacebook size={20} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition"
                  aria-label="Twitter"
                >
                  <FiTwitter size={20} />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition"
                  aria-label="Instagram"
                >
                  <FiInstagram size={20} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition"
                  aria-label="YouTube"
                >
                  <FiYoutube size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t dark:border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} নীলপরী। সর্বস্বত্ব সংরক্ষিত।
            </p>
            <div className="flex space-x-6">
              <Link 
                href="/privacy" 
                className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
              >
                গোপনীয়তা নীতি
              </Link>
              <Link 
                href="/terms" 
                className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition text-sm"
              >
                শর্তাবলী
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
