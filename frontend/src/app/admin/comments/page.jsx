// কমেন্ট মডারেশন পেজ (Comment Moderation Page)
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  FaCheck, FaTimes, FaTrash, FaEye, 
  FaFilter, FaSpinner, FaClock 
} from 'react-icons/fa';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

export default function CommentsPage() {
  const router = useRouter();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');

  // Comments load করা
  useEffect(() => {
    fetchComments();
  }, [filterStatus]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const query = filterStatus !== 'all' ? `?status=${filterStatus}` : '';
      const response = await api.get(`/comments${query}`);
      
      if (response.data.success) {
        setComments(response.data.data.comments || []);
      }
    } catch (error) {
      console.error('Error fetching comments:', error);
      toast.error('কমেন্ট লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // কমেন্ট অনুমোদন করা (Approve comment)
  const handleApprove = async (commentId) => {
    try {
      await api.put(`/comments/${commentId}`, { status: 'approved' });
      toast.success('কমেন্ট অনুমোদিত হয়েছে');
      fetchComments();
    } catch (error) {
      console.error('Error approving comment:', error);
      toast.error('কমেন্ট অনুমোদন করতে সমস্যা হয়েছে');
    }
  };

  // কমেন্ট প্রত্যাখ্যান করা (Reject comment)
  const handleReject = async (commentId) => {
    try {
      await api.put(`/comments/${commentId}`, { status: 'rejected' });
      toast.success('কমেন্ট প্রত্যাখ্যান করা হয়েছে');
      fetchComments();
    } catch (error) {
      console.error('Error rejecting comment:', error);
      toast.error('কমেন্ট প্রত্যাখ্যান করতে সমস্যা হয়েছে');
    }
  };

  // কমেন্ট ডিলিট করা (Delete comment)
  const handleDelete = async (commentId) => {
    if (!confirm('আপনি কি নিশ্চিত এই কমেন্ট মুছে ফেলতে চান?')) {
      return;
    }

    try {
      await api.delete(`/comments/${commentId}`);
      toast.success('কমেন্ট সফলভাবে মুছে ফেলা হয়েছে');
      fetchComments();
    } catch (error) {
      console.error('Error deleting comment:', error);
      toast.error('কমেন্ট মুছতে সমস্যা হয়েছে');
    }
  };

  // স্ট্যাটাস ব্যাজ কম্পোনেন্ট
  const StatusBadge = ({ status }) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };

    const labels = {
      pending: 'অপেক্ষমাণ',
      approved: 'অনুমোদিত',
      rejected: 'প্রত্যাখ্যাত',
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              কমেন্ট মডারেশন
            </h1>
            <p className="text-gray-600">
              ইউজার কমেন্ট পর্যালোচনা এবং ম্যানেজ করুন
            </p>
          </div>

          {/* Filter */}
          <div className="mt-4 md:mt-0">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">সব কমেন্ট</option>
              <option value="pending">অপেক্ষমাণ</option>
              <option value="approved">অনুমোদিত</option>
              <option value="rejected">প্রত্যাখ্যাত</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-800 text-sm font-medium">অপেক্ষমাণ</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {comments.filter(c => c.status === 'pending').length}
                </p>
              </div>
              <FaClock className="text-3xl text-yellow-500" />
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-800 text-sm font-medium">অনুমোদিত</p>
                <p className="text-2xl font-bold text-green-900">
                  {comments.filter(c => c.status === 'approved').length}
                </p>
              </div>
              <FaCheck className="text-3xl text-green-500" />
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-800 text-sm font-medium">প্রত্যাখ্যাত</p>
                <p className="text-2xl font-bold text-red-900">
                  {comments.filter(c => c.status === 'rejected').length}
                </p>
              </div>
              <FaTimes className="text-3xl text-red-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Comments List */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <FaSpinner className="animate-spin text-5xl text-blue-600" />
        </div>
      ) : comments.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">কোনো কমেন্ট পাওয়া যায়নি</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                {/* Comment Content */}
                <div className="flex-1 mb-4 lg:mb-0">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        {comment.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {comment.name}
                        </h4>
                        <p className="text-sm text-gray-500">{comment.email}</p>
                      </div>
                    </div>
                    <StatusBadge status={comment.status} />
                  </div>

                  {/* Comment Text */}
                  <p className="text-gray-700 mb-3 pl-13">
                    {comment.content}
                  </p>

                  {/* Post Info */}
                  <div className="flex items-center space-x-4 text-sm text-gray-500 pl-13">
                    <span className="flex items-center">
                      <FaEye className="mr-1" />
                      পোস্ট: {comment.post?.title || 'N/A'}
                    </span>
                    <span>তারিখ: {formatDate(comment.createdAt)}</span>
                    {comment.post?.slug && (
                      <Link
                        href={`/post/${comment.post.slug}`}
                        target="_blank"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        পোস্ট দেখুন
                      </Link>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex lg:flex-col gap-2 lg:ml-4">
                  {comment.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(comment._id)}
                        className="flex-1 lg:flex-none bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                        title="অনুমোদন করুন"
                      >
                        <FaCheck className="mr-2" />
                        অনুমোদন
                      </button>
                      <button
                        onClick={() => handleReject(comment._id)}
                        className="flex-1 lg:flex-none bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                        title="প্রত্যাখ্যান করুন"
                      >
                        <FaTimes className="mr-2" />
                        প্রত্যাখ্যান
                      </button>
                    </>
                  )}
                  
                  {comment.status === 'approved' && (
                    <button
                      onClick={() => handleReject(comment._id)}
                      className="flex-1 lg:flex-none bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                      title="প্রত্যাখ্যান করুন"
                    >
                      <FaTimes className="mr-2" />
                      প্রত্যাখ্যান
                    </button>
                  )}
                  
                  {comment.status === 'rejected' && (
                    <button
                      onClick={() => handleApprove(comment._id)}
                      className="flex-1 lg:flex-none bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                      title="অনুমোদন করুন"
                    >
                      <FaCheck className="mr-2" />
                      অনুমোদন
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(comment._id)}
                    className="flex-1 lg:flex-none bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                    title="মুছে ফেলুন"
                  >
                    <FaTrash className="mr-2" />
                    ডিলিট
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
