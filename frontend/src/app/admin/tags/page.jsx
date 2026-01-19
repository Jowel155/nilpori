'use client';
// Admin Tags Management - ট্যাগ ম্যানেজমেন্ট
import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaTag, FaSpinner } from 'react-icons/fa';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminTagsPage() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTag, setEditingTag] = useState(null);
  const [formData, setFormData] = useState({ name: '' });

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      setLoading(true);
      const response = await api.get('/tags');
      if (response.data.success) {
        setTags(response.data.data.tags || []);
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('ট্যাগ লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (tag = null) => {
    if (tag) {
      setEditingTag(tag);
      setFormData({ name: tag.name });
    } else {
      setEditingTag(null);
      setFormData({ name: '' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTag(null);
    setFormData({ name: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error('ট্যাগের নাম লিখুন');
      return;
    }

    try {
      if (editingTag) {
        await api.put(`/tags/${editingTag._id}`, formData);
        toast.success('ট্যাগ আপডেট হয়েছে');
      } else {
        await api.post('/tags', formData);
        toast.success('ট্যাগ তৈরি হয়েছে');
      }
      
      closeModal();
      fetchTags();
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || 'সমস্যা হয়েছে');
    }
  };

  const handleDelete = async (tagId) => {
    if (!confirm('আপনি কি নিশ্চিত এই ট্যাগ মুছে ফেলতে চান?')) {
      return;
    }

    try {
      await api.delete(`/tags/${tagId}`);
      toast.success('ট্যাগ মুছে ফেলা হয়েছে');
      fetchTags();
    } catch (error) {
      console.error('Error:', error);
      toast.error('ট্যাগ মুছতে সমস্যা হয়েছে');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">ট্যাগ ম্যানেজমেন্ট</h1>
        <button
          onClick={() => openModal()}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <FaPlus className="mr-2" />
          নতুন ট্যাগ
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <FaSpinner className="animate-spin text-5xl text-blue-600" />
        </div>
      ) : tags.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <FaTag className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">কোনো ট্যাগ নেই</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => (
              <div
                key={tag._id}
                className="group bg-gray-100 hover:bg-blue-50 px-4 py-3 rounded-full flex items-center gap-2 transition-colors"
              >
                <FaTag className="text-blue-600" />
                <span className="font-medium text-gray-800">{tag.name}</span>
                <span className="text-gray-500 text-sm">({tag.postCount || 0})</span>
                <div className="flex gap-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openModal(tag)}
                    className="text-green-600 hover:text-green-800 p-1"
                  >
                    <FaEdit size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(tag._id)}
                    className="text-red-600 hover:text-red-800 p-1"
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingTag ? 'ট্যাগ এডিট করুন' : 'নতুন ট্যাগ'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  ট্যাগের নাম *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="ট্যাগের নাম লিখুন"
                  required
                />
              </div>

              <div className="flex gap-3">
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
                  {editingTag ? 'আপডেট করুন' : 'তৈরি করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
