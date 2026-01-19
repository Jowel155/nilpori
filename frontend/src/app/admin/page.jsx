// অ্যাডমিন ড্যাশবোর্ড পেজ (Admin Dashboard Page)
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import { 
  FiFileText, 
  FiEye, 
  FiMessageSquare, 
  FiEdit, 
  FiCheckCircle, 
  FiClock,
  FiTrendingUp,
  FiUsers
} from 'react-icons/fi';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentPosts, setRecentPosts] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // ড্যাশবোর্ড স্ট্যাট fetch করা (Fetch dashboard stats)
      const statsResponse = await api.get('/dashboard/stats');
      setStats(statsResponse.data.data);

      // সাম্প্রতিক পোস্ট fetch করা (Fetch recent posts)
      const postsResponse = await api.get('/posts?limit=5&sort=-createdAt');
      setRecentPosts(postsResponse.data.data.posts);

    } catch (error) {
      console.error('ড্যাশবোর্ড ডেটা লোড এরর:', error);
      toast.error('ড্যাশবোর্ড ডেটা লোড করতে ব্যর্থ');
    } finally {
      setLoading(false);
    }
  };

  // স্ট্যাট কার্ড কম্পোনেন্ট (Stat Card Component)
  const StatCard = ({ title, value, icon: Icon, color, subtext }) => (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
          {subtext && <p className="text-gray-400 text-xs mt-1">{subtext}</p>}
        </div>
        <div className={`p-4 rounded-full ${color}`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* হেডার (Header) */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">স্বাগতম, অ্যাডমিন! 👋</h1>
        <p className="text-indigo-100">নীলপরী ব্লগ ম্যানেজমেন্ট সিস্টেম</p>
      </div>

      {/* স্ট্যাট কার্ড গ্রিড (Stats Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="মোট পোস্ট"
          value={stats?.totalPosts || 0}
          icon={FiFileText}
          color="bg-blue-500"
          subtext={`${stats?.publishedPosts || 0} প্রকাশিত`}
        />
        <StatCard
          title="মোট ভিউ"
          value={stats?.totalViews || 0}
          icon={FiEye}
          color="bg-green-500"
        />
        <StatCard
          title="মোট কমেন্ট"
          value={stats?.totalComments || 0}
          icon={FiMessageSquare}
          color="bg-purple-500"
          subtext={`${stats?.pendingComments || 0} অপেক্ষমাণ`}
        />
        <StatCard
          title="ড্রাফট পোস্ট"
          value={stats?.draftPosts || 0}
          icon={FiEdit}
          color="bg-orange-500"
        />
      </div>

      {/* দুটি কলাম লেআউট (Two Column Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* সাম্প্রতিক পোস্ট (Recent Posts) */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">সাম্প্রতিক পোস্ট</h2>
            <button
              onClick={() => router.push('/admin/posts')}
              className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            >
              সব দেখুন →
            </button>
          </div>
          
          <div className="space-y-3">
            {recentPosts.length === 0 ? (
              <p className="text-gray-500 text-center py-8">কোনো পোস্ট নেই</p>
            ) : (
              recentPosts.map((post) => (
                <div
                  key={post._id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => router.push(`/admin/posts/edit/${post._id}`)}
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800 mb-1">{post.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <FiEye className="w-4 h-4" />
                        {post.views || 0}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiMessageSquare className="w-4 h-4" />
                        {post.commentsCount || 0}
                      </span>
                      <span>{new Date(post.createdAt).toLocaleDateString('bn-BD')}</span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      post.status === 'published'
                        ? 'bg-green-100 text-green-800'
                        : post.status === 'draft'
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {post.status === 'published' ? 'প্রকাশিত' : post.status === 'draft' ? 'ড্রাফট' : 'সময়সূচী'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* দ্রুত অ্যাকশন (Quick Actions) */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">দ্রুত অ্যাকশন</h2>
          
          <div className="space-y-3">
            <button
              onClick={() => router.push('/admin/posts/create')}
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              <FiEdit className="w-5 h-5" />
              নতুন পোস্ট লিখুন
            </button>

            <button
              onClick={() => router.push('/admin/posts?status=draft')}
              className="w-full bg-white border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <FiClock className="w-5 h-5" />
              ড্রাফট পোস্ট ({stats?.draftPosts || 0})
            </button>

            <button
              onClick={() => router.push('/admin/comments?status=pending')}
              className="w-full bg-white border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <FiMessageSquare className="w-5 h-5" />
              অপেক্ষমাণ কমেন্ট ({stats?.pendingComments || 0})
            </button>

            <button
              onClick={() => router.push('/admin/categories')}
              className="w-full bg-white border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <FiFileText className="w-5 h-5" />
              ক্যাটাগরি ম্যানেজ করুন
            </button>
          </div>

          {/* অতিরিক্ত তথ্য (Additional Info) */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">সিস্টেম তথ্য</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>মোট ক্যাটাগরি:</span>
                <span className="font-medium">{stats?.totalCategories || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>মোট ট্যাগ:</span>
                <span className="font-medium">{stats?.totalTags || 0}</span>
              </div>
              <div className="flex justify-between">
                <span>মোট ইউজার:</span>
                <span className="font-medium">{stats?.totalUsers || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
