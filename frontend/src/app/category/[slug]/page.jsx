// Category Page - নির্দিষ্ট category এর সব posts দেখানোর জন্য
'use client';

import { useState, useEffect } from 'react';
import { use } from 'react';
import Link from 'next/link';
import PostCard from '@/components/blog/PostCard';
import { categoriesAPI, postsAPI } from '@/lib/api';
import toast from 'react-hot-toast';

export default function CategoryPage({ params }) {
  const resolvedParams = use(params);
  const [category, setCategory] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Category এবং posts load করা
  useEffect(() => {
    if (resolvedParams.slug) {
      loadCategory();
      loadPosts();
    }
  }, [resolvedParams.slug]);

  const loadCategory = async () => {
    try {
      const response = await categoriesAPI.getBySlug(resolvedParams.slug);
      setCategory(response.data.category);
    } catch (error) {
      console.error('Category load error:', error);
      toast.error('ক্যাটাগরি লোড করতে সমস্যা হয়েছে');
    }
  };

  const loadPosts = async (pageNum = 1) => {
    try {
      setLoading(true);
      const response = await postsAPI.getAll({
        category: resolvedParams.slug,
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

  const loadMore = () => {
    if (!loading && hasMore) {
      loadPosts(page + 1);
    }
  };

  if (loading && !category && posts.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {category?.name || 'ক্যাটাগরি'}
          </h1>
          {category?.description && (
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {category.description}
            </p>
          )}
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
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
                  className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition disabled:opacity-50"
                >
                  {loading ? 'লোড হচ্ছে...' : 'আরও পোস্ট দেখুন'}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
              এই ক্যাটাগরিতে কোনো পোস্ট পাওয়া যায়নি
            </p>
            <Link href="/" className="text-primary-600 hover:underline">
              হোম পেজে ফিরে যান
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
