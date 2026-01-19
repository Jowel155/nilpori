'use client';
// Admin Posts Management - পোস্ট ম্যানেজমেন্ট পেজ
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  FaPlus, FaEdit, FaTrash, FaEye, FaSearch, 
  FaCheckCircle, FaClock, FaSpinner 
} from 'react-icons/fa';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminPostsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // পোস্ট লোড করা
  useEffect(() => {
    fetchPosts();
  }, [filterStatus]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const query = filterStatus !== 'all' ? `?status=${filterStatus}` : '';
      const response = await api.get(`/posts${query}`);
      
      if (response.data.success) {
        setPosts(response.data.data.posts || []);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      toast.error('পোস্ট লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // পোস্ট ডিলিট করা
  const handleDelete = async (postId) => {
    if (!confirm('আপনি কি নিশ্চিত এই পোস্ট মুছে ফেলতে চান?')) {
      return;
    }

    try {
      await api.delete(`/posts/${postId}`);
      toast.success('পোস্ট সফলভাবে মুছে ফেলা হয়েছে');
      fetchPosts();
    } catch (error) {
      console.error('Error deleting post:', error);
      toast.error('পোস্ট মুছতে সমস্যা হয়েছে');
    }
  };

  // ফিল্টারড পোস্ট
  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // স্ট্যাটাস ব্যাজ
  const StatusBadge = ({ status }) => {
    const colors = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      scheduled: 'bg-blue-100 text-blue-800'
    };

    const icons = {
      published: <FaCheckCircle className="inline mr-1" />,
      draft: <FaClock className="inline mr-1" />,
      scheduled: <FaClock className="inline mr-1" />
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colors[status]}`}>
        {icons[status]}
        {status === 'published' ? 'প্রকাশিত' : status === 'draft' ? 'ড্রাফট' : 'নির্ধারিত'}
      </span>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">
            পোস্ট ম্যানেজমেন্ট
          </h1>
          <Link
            href="/admin/posts/create"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <FaPlus className="mr-2" />
            নতুন পোস্ট
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="পোস্ট খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">সব স্ট্যাটাস</option>
            <option value="published">প্রকাশিত</option>
            <option value="draft">ড্রাফট</option>
            <option value="scheduled">নির্ধারিত</option>
          </select>
        </div>
      </div>

      {/* Posts Table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <FaSpinner className="animate-spin text-5xl text-blue-600" />
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">কোনো পোস্ট পাওয়া যায়নি</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">শিরোনাম</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ক্যাটাগরি</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">স্ট্যাটাস</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ভিউ</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">তারিখ</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPosts.map((post) => (
                  <tr key={post._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{post.title}</div>
                      {post.excerpt && (
                        <div className="text-sm text-gray-600 mt-1 line-clamp-1">
                          {post.excerpt}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">
                        {post.category?.name || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={post.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-gray-600">
                        <FaEye className="mr-2" />
                        {post.views || 0}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(post.createdAt).toLocaleDateString('bn-BD')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/post/${post.slug}`}
                          target="_blank"
                          className="text-blue-600 hover:text-blue-800 p-2"
                          title="দেখুন"
                        >
                          <FaEye />
                        </Link>
                        <Link
                          href={`/admin/posts/edit/${post._id}`}
                          className="text-green-600 hover:text-green-800 p-2"
                          title="এডিট করুন"
                        >
                          <FaEdit />
                        </Link>
                        <button
                          onClick={() => handleDelete(post._id)}
                          className="text-red-600 hover:text-red-800 p-2"
                          title="মুছে ফেলুন"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Stats Footer */}
      <div className="mt-6 bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-gray-600 text-sm">মোট পোস্ট</p>
            <p className="text-2xl font-bold text-gray-900">{posts.length}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">প্রকাশিত</p>
            <p className="text-2xl font-bold text-green-600">
              {posts.filter(p => p.status === 'published').length}
            </p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">ড্রাফট</p>
            <p className="text-2xl font-bold text-yellow-600">
              {posts.filter(p => p.status === 'draft').length}
            </p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">মোট ভিউ</p>
            <p className="text-2xl font-bold text-blue-600">
              {posts.reduce((sum, post) => sum + (post.views || 0), 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
