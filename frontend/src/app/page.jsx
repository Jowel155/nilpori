// Home Page - মূল হোম পেজ যেখানে latest posts দেখানো হবে
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PostCard from '@/components/blog/PostCard';
import { postsAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import { FiArrowRight } from 'react-icons/fi';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Component mount হলে posts load করা
  useEffect(() => {
    loadPosts();
    loadFeaturedPosts();
  }, []);

  // Featured posts load করা
  const loadFeaturedPosts = async () => {
    try {
      const response = await postsAPI.getFeatured();
      setFeaturedPosts(response.data.posts || []);
    } catch (error) {
      console.error('Featured posts load error:', error);
    }
  };

  // Latest posts load করা
  const loadPosts = async (pageNum = 1) => {
    try {
      setLoading(true);
      const response = await postsAPI.getAll({
        page: pageNum,
        limit: 9,
        status: 'published',
      });

      const newPosts = response.data.posts || [];
      
      if (pageNum === 1) {
        setPosts(newPosts);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
      }

      setHasMore(response.data.hasMore || false);
      setPage(pageNum);
    } catch (error) {
      console.error('Posts load error:', error);
      toast.error('পোস্ট লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // Load more posts
  const loadMore = () => {
    if (!loading && hasMore) {
      loadPosts(page + 1);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                স্বাগতম নীলপরীতে
              </h1>
              <p className="text-lg md:text-xl mb-8 text-primary-100">
                প্রযুক্তি, জীবনযাত্রা, সংস্কৃতি এবং আরও অনেক বিষয়ে পড়ুন সেরা মানের বাংলা কন্টেন্ট
              </p>

              {/* Featured Post Card */}
              {featuredPosts[0] && (
                <Link 
                  href={`/post/${featuredPosts[0].slug}`}
                  className="block bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
                >
                  <div className="p-6 text-left">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 text-xs font-semibold rounded-full mb-3">
                      ফিচার্ড পোস্ট
                    </span>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {featuredPosts[0].title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {featuredPosts[0].excerpt}
                    </p>
                    <span className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold">
                      আরও পড়ুন <FiArrowRight className="ml-2" />
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Latest Posts Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              সর্বশেষ পোস্ট
            </h2>
          </div>

          {/* Posts Grid */}
          {loading && posts.length === 0 ? (
            <div className="flex justify-center items-center py-20">
              <div className="spinner"></div>
            </div>
          ) : posts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <div className="text-center mt-10">
                  <button
                    onClick={loadMore}
                    disabled={loading}
                    className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'লোড হচ্ছে...' : 'আরও পোস্ট দেখুন'}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                কোনো পোস্ট পাওয়া যায়নি
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            জনপ্রিয় ক্যাটাগরি
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['প্রযুক্তি', 'জীবনযাত্রা', 'সংস্কৃতি', 'ভ্রমণ'].map((category) => (
              <Link
                key={category}
                href={`/category/${category}`}
                className="bg-white dark:bg-gray-700 p-6 rounded-lg text-center hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {category}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
