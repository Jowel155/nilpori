'use client';
// Search Page - সার্চ পেজ
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { FaSearch, FaSpinner } from 'react-icons/fa';
import PostCard from '@/components/blog/PostCard';
import api from '@/lib/api';
import toast from 'react-hot-toast';

function SearchContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(queryParam);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);

  // সার্চ ফাংশন
  const handleSearch = async (searchQuery) => {
    if (!searchQuery.trim()) {
      toast.error('অনুগ্রহ করে কিছু লিখুন');
      return;
    }

    setLoading(true);
    try {
      const response = await api.get(`/posts/search?q=${encodeURIComponent(searchQuery)}`);
      
      if (response.data.success) {
        setPosts(response.data.data.posts || []);
        setTotalResults(response.data.data.total || 0);
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('সার্চ করতে সমস্যা হয়েছে');
      setPosts([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  // প্রাথমিক লোড
  useEffect(() => {
    if (queryParam) {
      handleSearch(queryParam);
    }
  }, [queryParam]);

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Search Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            সার্চ করুন
          </h1>
          <p className="text-xl text-gray-600">
            আপনার পছন্দের পোস্ট খুঁজে নিন
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-3xl mx-auto mb-10">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="পোস্ট খুঁজুন (শিরোনাম, বিষয়বস্তু, ট্যাগ)..."
              className="w-full px-6 py-4 pr-14 border-2 border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-lg"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            >
              {loading ? (
                <FaSpinner className="animate-spin text-xl" />
              ) : (
                <FaSearch className="text-xl" />
              )}
            </button>
          </form>
        </div>

        {/* Results Count */}
        {!loading && totalResults > 0 && (
          <div className="mb-6">
            <p className="text-gray-700 text-lg">
              <span className="font-semibold">{totalResults}</span>টি ফলাফল পাওয়া গেছে
              {queryParam && (
                <span className="ml-2">
                  "<span className="font-semibold text-blue-600">{queryParam}</span>" এর জন্য
                </span>
              )}
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <FaSpinner className="animate-spin text-5xl text-blue-600" />
          </div>
        )}

        {/* Search Results */}
        {!loading && posts.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && totalResults === 0 && queryParam && (
          <div className="text-center py-20">
            <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
              <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                কোনো ফলাফল পাওয়া যায়নি
              </h3>
              <p className="text-gray-600 mb-6">
                "{queryParam}" এর জন্য কোনো পোস্ট খুঁজে পাওয়া যায়নি।
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setPosts([]);
                  setTotalResults(0);
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                নতুন সার্চ করুন
              </button>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!loading && !queryParam && posts.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
              <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                এখনো কোনো সার্চ করা হয়নি
              </h3>
              <p className="text-gray-600">
                উপরের সার্চ বক্সে আপনার পছন্দের বিষয় লিখুন
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex justify-center items-center">
        <FaSpinner className="animate-spin text-5xl text-blue-600" />
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
