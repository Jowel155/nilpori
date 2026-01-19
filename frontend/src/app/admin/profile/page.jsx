// প্রোফাইল এবং পাসওয়ার্ড পরিবর্তন পেজ (Profile & Change Password Page)
'use client';

import { useState, useEffect } from 'react';
import { FaSave, FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  // Profile form data
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    bio: '',
  });

  // Password form data
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // User data load করা
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
      });
    }
  }, [user]);

  // Profile update করা
  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    if (!profileData.name.trim()) {
      toast.error('নাম লিখুন');
      return;
    }

    try {
      setLoading(true);
      const response = await api.put('/auth/profile', {
        name: profileData.name,
        bio: profileData.bio,
      });

      if (response.data.success) {
        setUser(response.data.data.user);
        toast.success('প্রোফাইল সফলভাবে আপডেট হয়েছে');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      toast.error('প্রোফাইল আপডেট করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // Password change করা
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    // Validation
    if (!passwordData.currentPassword) {
      toast.error('বর্তমান পাসওয়ার্ড লিখুন');
      return;
    }

    if (!passwordData.newPassword) {
      toast.error('নতুন পাসওয়ার্ড লিখুন');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('পাসওয়ার্ড সর্বনিম্ন ৬ অক্ষর হতে হবে');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('নতুন পাসওয়ার্ড মিলছে না');
      return;
    }

    try {
      setLoading(true);
      await api.put('/auth/change-password', {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      toast.success('পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে');
      
      // Form reset করা
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      console.error('Password change error:', error);
      toast.error(
        error.response?.data?.message || 'পাসওয়ার্ড পরিবর্তন করতে সমস্যা হয়েছে'
      );
    } finally {
      setLoading(false);
    }
  };

  // Tab component
  const Tab = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center px-6 py-3 font-medium transition-colors ${
        activeTab === id
          ? 'text-blue-600 border-b-2 border-blue-600'
          : 'text-gray-600 hover:text-gray-900'
      }`}
    >
      <Icon className="mr-2" />
      {label}
    </button>
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">আমার প্রোফাইল</h1>
        <p className="text-gray-600">আপনার প্রোফাইল এবং পাসওয়ার্ড ম্যানেজ করুন</p>
      </div>

      {/* User Info Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 text-white mb-6">
        <div className="flex items-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold mr-4">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user?.name}</h2>
            <p className="text-blue-100">{user?.email}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
              {user?.role === 'admin' ? 'এডমিন' : 'এডিটর'}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b">
          <Tab id="profile" label="প্রোফাইল" icon={FaUser} />
          <Tab id="password" label="পাসওয়ার্ড পরিবর্তন" icon={FaLock} />
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <form onSubmit={handleProfileUpdate} className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              প্রোফাইল তথ্য আপডেট করুন
            </h2>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaUser className="inline mr-2" />
                নাম *
              </label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) =>
                  setProfileData({ ...profileData, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaEnvelope className="inline mr-2" />
                ইমেইল
              </label>
              <input
                type="email"
                value={profileData.email}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                disabled
              />
              <p className="text-xs text-gray-500 mt-1">
                ইমেইল পরিবর্তন করা যাবে না
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                বায়ো
              </label>
              <textarea
                value={profileData.bio}
                onChange={(e) =>
                  setProfileData({ ...profileData, bio: e.target.value })
                }
                rows="4"
                placeholder="নিজের সম্পর্কে কিছু লিখুন..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center"
            >
              <FaSave className="mr-2" />
              {loading ? 'সংরক্ষণ হচ্ছে...' : 'প্রোফাইল আপডেট করুন'}
            </button>
          </form>
        )}

        {/* Password Tab */}
        {activeTab === 'password' && (
          <form onSubmit={handlePasswordChange} className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              পাসওয়ার্ড পরিবর্তন করুন
            </h2>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                <strong>মনে রাখবেন:</strong> নতুন পাসওয়ার্ড সর্বনিম্ন ৬ অক্ষরের হতে হবে এবং
                শক্তিশালী পাসওয়ার্ড ব্যবহার করুন।
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaLock className="inline mr-2" />
                বর্তমান পাসওয়ার্ড *
              </label>
              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    currentPassword: e.target.value,
                  })
                }
                placeholder="বর্তমান পাসওয়ার্ড লিখুন"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaLock className="inline mr-2" />
                নতুন পাসওয়ার্ড *
              </label>
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
                placeholder="নতুন পাসওয়ার্ড লিখুন (সর্বনিম্ন ৬ অক্ষর)"
                minLength="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FaLock className="inline mr-2" />
                নতুন পাসওয়ার্ড নিশ্চিত করুন *
              </label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="নতুন পাসওয়ার্ড পুনরায় লিখুন"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {passwordData.newPassword &&
              passwordData.confirmPassword &&
              passwordData.newPassword !== passwordData.confirmPassword && (
                <p className="text-red-600 text-sm">পাসওয়ার্ড মিলছে না</p>
              )}

            <button
              type="submit"
              disabled={
                loading ||
                !passwordData.currentPassword ||
                !passwordData.newPassword ||
                !passwordData.confirmPassword ||
                passwordData.newPassword !== passwordData.confirmPassword
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <FaSave className="mr-2" />
              {loading ? 'পরিবর্তন হচ্ছে...' : 'পাসওয়ার্ড পরিবর্তন করুন'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
