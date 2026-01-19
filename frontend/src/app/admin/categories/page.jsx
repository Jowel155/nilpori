'use client';
// Admin Categories Management - ক্যাটাগরি ম্যানেজমেন্ট
import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaFolder, FaSpinner } from 'react-icons/fa';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  // ক্যাটাগরি লোড করা
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await api.get('/categories');
      if (response.data.success) {
        setCategories(response.data.data.categories || []);
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('ক্যাটাগরি লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // মোডাল খোলা
  const openModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        description: category.description || ''
      });
    } else {
      setEditingCategory(null);
      setFormData({ name: '', description: '' });
    }
    setShowModal(true);
  };

  // মোডাল বন্ধ করা
  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
    setFormData({ name: '', description: '' });
  };

  // ফর্ম সাবমিট
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error('ক্যাটাগরির নাম লিখুন');
      return;
    }

    try {
      if (editingCategory) {
        // আপডেট
        await api.put(`/categories/${editingCategory._id}`, formData);
        toast.success('ক্যাটাগরি আপডেট হয়েছে');
      } else {
        // নতুন তৈরি
        await api.post('/categories', formData);
        toast.success('ক্যাটাগরি তৈরি হয়েছে');
      }
      
      closeModal();
      fetchCategories();
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || 'সমস্যা হয়েছে');
    }
  };

  // ডিলিট করা
  const handleDelete = async (categoryId) => {
    if (!confirm('আপনি কি নিশ্চিত এই ক্যাটাগরি মুছে ফেলতে চান?')) {
      return;
    }

    try {
      await api.delete(`/categories/${categoryId}`);
      toast.success('ক্যাটাগরি মুছে ফেলা হয়েছে');
      fetchCategories();
    } catch (error) {
      console.error('Error:', error);
      toast.error('ক্যাটাগরি মুছতে সমস্যা হয়েছে');
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">ক্যাটাগরি ম্যানেজমেন্ট</h1>
        <button
          onClick={() => openModal()}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <FaPlus className="mr-2" />
          নতুন ক্যাটাগরি
        </button>
      </div>

      {/* Categories Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <FaSpinner className="animate-spin text-5xl text-blue-600" />
        </div>
      ) : categories.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <FaFolder className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">কোনো ক্যাটাগরি নেই</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <FaFolder className="text-3xl text-blue-600 mr-3" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.slug}</p>
                  </div>
                </div>
              </div>

              {category.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>
              )}

              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-sm text-gray-500">
                  {category.postCount || 0}টি পোস্ট
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => openModal(category)}
                    className="text-green-600 hover:text-green-800 p-2"
                    title="এডিট"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(category._id)}
                    className="text-red-600 hover:text-red-800 p-2"
                    title="মুছুন"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingCategory ? 'ক্যাটাগরি এডিট করুন' : 'নতুন ক্যাটাগরি'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  ক্যাটাগরির নাম *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="ক্যাটাগরির নাম লিখুন"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  বিবরণ
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="ক্যাটাগরির বিবরণ (ঐচ্ছিক)"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingCategory ? 'আপডেট করুন' : 'তৈরি করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
