// ইউজার ম্যানেজমেন্ট পেজ (User Management Page)
'use client';

import { useState, useEffect } from 'react';
import { 
  FaPlus, FaEdit, FaTrash, FaUserShield, 
  FaUserEdit, FaToggleOn, FaToggleOff, FaSpinner 
} from 'react-icons/fa';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'editor',
    bio: '',
    isActive: true,
  });

  // Users load করা
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users');
      
      if (response.data.success) {
        setUsers(response.data.data.users || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('ইউজার লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // Modal খোলা (Create new user)
  const openCreateModal = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'editor',
      bio: '',
      isActive: true,
    });
    setShowModal(true);
  };

  // Modal খোলা (Edit user)
  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      bio: user.bio || '',
      isActive: user.isActive !== false,
    });
    setShowModal(true);
  };

  // Form submit করা
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error('নাম এবং ইমেইল লিখুন');
      return;
    }

    if (!editingUser && !formData.password) {
      toast.error('পাসওয়ার্ড লিখুন');
      return;
    }

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        bio: formData.bio,
        isActive: formData.isActive,
      };

      // নতুন user এর জন্য password যোগ করা
      if (formData.password) {
        userData.password = formData.password;
      }

      if (editingUser) {
        // Update existing user
        await api.put(`/users/${editingUser._id}`, userData);
        toast.success('ইউজার সফলভাবে আপডেট হয়েছে');
      } else {
        // Create new user
        await api.post('/users', userData);
        toast.success('নতুন ইউজার সফলভাবে তৈরি হয়েছে');
      }

      setShowModal(false);
      fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      toast.error(error.response?.data?.message || 'ইউজার সংরক্ষণ করতে সমস্যা হয়েছে');
    }
  };

  // User activate/deactivate toggle করা
  const handleToggleActive = async (userId, currentStatus) => {
    try {
      await api.put(`/users/${userId}`, { isActive: !currentStatus });
      toast.success('ইউজার স্ট্যাটাস আপডেট হয়েছে');
      fetchUsers();
    } catch (error) {
      console.error('Error toggling user status:', error);
      toast.error('স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে');
    }
  };

  // User delete করা
  const handleDelete = async (userId, userName) => {
    if (!confirm(`আপনি কি নিশ্চিত "${userName}" ইউজারকে মুছে ফেলতে চান?`)) {
      return;
    }

    try {
      await api.delete(`/users/${userId}`);
      toast.success('ইউজার সফলভাবে মুছে ফেলা হয়েছে');
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('ইউজার মুছতে সমস্যা হয়েছে');
    }
  };

  // Role badge
  const RoleBadge = ({ role }) => {
    const colors = {
      admin: 'bg-purple-100 text-purple-800',
      editor: 'bg-blue-100 text-blue-800',
    };

    const labels = {
      admin: 'এডমিন',
      editor: 'এডিটর',
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[role]}`}>
        {labels[role]}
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
              ইউজার ম্যানেজমেন্ট
            </h1>
            <p className="text-gray-600">
              ব্লগ সিস্টেমের ইউজার তৈরি এবং ম্যানেজ করুন
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <FaPlus className="mr-2" />
            নতুন ইউজার
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">মোট ইউজার</p>
            <p className="text-3xl font-bold text-gray-900">{users.length}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">এডমিন</p>
            <p className="text-3xl font-bold text-purple-600">
              {users.filter(u => u.role === 'admin').length}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">এডিটর</p>
            <p className="text-3xl font-bold text-blue-600">
              {users.filter(u => u.role === 'editor').length}
            </p>
          </div>
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <FaSpinner className="animate-spin text-5xl text-blue-600" />
        </div>
      ) : users.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">কোনো ইউজার পাওয়া যায়নি</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">নাম</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ইমেইল</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">রোল</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">স্ট্যাটাস</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">যোগদান</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{user.name}</div>
                          {user.bio && (
                            <div className="text-sm text-gray-500 line-clamp-1">{user.bio}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {user.email}
                    </td>
                    <td className="px-6 py-4">
                      <RoleBadge role={user.role} />
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleActive(user._id, user.isActive)}
                        className="flex items-center"
                      >
                        {user.isActive !== false ? (
                          <>
                            <FaToggleOn className="text-2xl text-green-600 mr-2" />
                            <span className="text-sm text-green-600 font-medium">সক্রিয়</span>
                          </>
                        ) : (
                          <>
                            <FaToggleOff className="text-2xl text-gray-400 mr-2" />
                            <span className="text-sm text-gray-500 font-medium">নিষ্ক্রিয়</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(user)}
                          className="text-blue-600 hover:text-blue-800 p-2"
                          title="এডিট করুন"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(user._id, user.name)}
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

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingUser ? 'ইউজার এডিট করুন' : 'নতুন ইউজার তৈরি করুন'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  নাম *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="ইউজারের নাম"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ইমেইল *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="user@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  পাসওয়ার্ড {editingUser && '(খালি রাখলে পরিবর্তন হবে না)'}
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required={!editingUser}
                />
                <p className="text-xs text-gray-500 mt-1">
                  সর্বনিম্ন 6 অক্ষর হতে হবে
                </p>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  রোল *
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="editor">এডিটর</option>
                  <option value="admin">এডমিন</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  এডমিন সব অনুমতি পাবে, এডিটর শুধু কন্টেন্ট ম্যানেজ করতে পারবে
                </p>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  বায়ো
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="ইউজার সম্পর্কে কিছু লিখুন..."
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Active Status */}
              <div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">
                    ইউজার সক্রিয় রাখুন
                  </span>
                </label>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
                >
                  {editingUser ? 'আপডেট করুন' : 'তৈরি করুন'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-4 rounded-lg font-semibold transition-colors"
                >
                  বাতিল করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
