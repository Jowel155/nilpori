// পোস্ট তৈরি করার পেজ (Post Create Page)
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';
import { FiSave, FiEye, FiUpload, FiX } from 'react-icons/fi';

// React Quill dynamically import করা (SSR issue এড়ানোর জন্য)
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css';

export default function CreatePostPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [imagePreview, setImagePreview] = useState('');
  
  // Post form data
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: [],
    status: 'draft',
    isFeatured: false,
    featuredImage: null,
    metaTitle: '',
    metaDescription: '',
  });

  // Component mount হলে categories এবং tags load করা
  useEffect(() => {
    loadCategoriesAndTags();
  }, []);

  // Categories এবং Tags load করা
  const loadCategoriesAndTags = async () => {
    try {
      const [categoriesRes, tagsRes] = await Promise.all([
        api.get('/categories'),
        api.get('/tags'),
      ]);

      setCategories(categoriesRes.data.data?.categories || []);
      setTags(tagsRes.data.data?.tags || []);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('ডেটা লোড করতে সমস্যা হয়েছে');
    }
  };

  // Image upload handler
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // File size check (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('ফাইল সাইজ সর্বোচ্চ 5MB হতে পারে');
      return;
    }

    try {
      // Preview তৈরি করা
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);

      // Upload করা
      const formData = new FormData();
      formData.append('image', file);

      const response = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setFormData((prev) => ({
        ...prev,
        featuredImage: response.data.data.path,
      }));

      toast.success('ছবি আপলোড সফল হয়েছে');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('ছবি আপলোড করতে সমস্যা হয়েছে');
    }
  };

  // Image remove handler
  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, featuredImage: null }));
    setImagePreview('');
  };

  // Tag selection handler
  const handleTagToggle = (tagId) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tagId)
        ? prev.tags.filter((id) => id !== tagId)
        : [...prev.tags, tagId],
    }));
  };

  // Form submit handler
  const handleSubmit = async (status) => {
    // Validation
    if (!formData.title.trim()) {
      toast.error('শিরোনাম লিখুন');
      return;
    }

    if (!formData.content.trim()) {
      toast.error('কন্টেন্ট লিখুন');
      return;
    }

    if (!formData.category) {
      toast.error('ক্যাটাগরি নির্বাচন করুন');
      return;
    }

    try {
      setLoading(true);

      const postData = {
        ...formData,
        status,
        publishedAt: status === 'published' ? new Date() : null,
      };

      await api.post('/posts', postData);

      toast.success(
        status === 'published'
          ? 'পোস্ট সফলভাবে প্রকাশিত হয়েছে'
          : 'পোস্ট ড্রাফট হিসেবে সংরক্ষিত হয়েছে'
      );

      router.push('/admin/posts');
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('পোস্ট সংরক্ষণ করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // Quill modules
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ align: [] }],
      ['link', 'image'],
      ['clean'],
    ],
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">নতুন পোস্ট লিখুন</h1>
        <p className="text-gray-600">আপনার চমৎকার কন্টেন্ট তৈরি করুন</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              শিরোনাম *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="আকর্ষণীয় শিরোনাম লিখুন..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>

          {/* Excerpt */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              সংক্ষিপ্ত বিবরণ
            </label>
            <textarea
              value={formData.excerpt}
              onChange={(e) =>
                setFormData({ ...formData, excerpt: e.target.value })
              }
              placeholder="পোস্টের একটি সংক্ষিপ্ত বিবরণ (২-৩ লাইন)..."
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Content Editor */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              কন্টেন্ট *
            </label>
            <div className="prose-editor">
              <ReactQuill
                theme="snow"
                value={formData.content}
                onChange={(content) =>
                  setFormData({ ...formData, content })
                }
                modules={quillModules}
                placeholder="আপনার পোস্ট লিখুন..."
                className="h-96"
              />
            </div>
          </div>

          {/* SEO Settings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              SEO সেটিংস
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Meta শিরোনাম
                </label>
                <input
                  type="text"
                  value={formData.metaTitle}
                  onChange={(e) =>
                    setFormData({ ...formData, metaTitle: e.target.value })
                  }
                  placeholder="SEO এর জন্য শিরোনাম (60 অক্ষরের মধ্যে)"
                  maxLength="60"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.metaTitle.length}/60 অক্ষর
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Meta বিবরণ
                </label>
                <textarea
                  value={formData.metaDescription}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      metaDescription: e.target.value,
                    })
                  }
                  placeholder="SEO এর জন্য বিবরণ (160 অক্ষরের মধ্যে)"
                  maxLength="160"
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.metaDescription.length}/160 অক্ষর
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publish Box */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">প্রকাশ করুন</h3>
            
            <div className="space-y-4">
              <button
                onClick={() => handleSubmit('published')}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                <FiSave className="mr-2" />
                {loading ? 'প্রকাশ হচ্ছে...' : 'প্রকাশ করুন'}
              </button>

              <button
                onClick={() => handleSubmit('draft')}
                disabled={loading}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-4 rounded-lg font-semibold transition-colors disabled:opacity-50"
              >
                ড্রাফট সংরক্ষণ করুন
              </button>

              <button
                onClick={() => router.push('/admin/posts')}
                className="w-full bg-white border-2 border-gray-300 hover:bg-gray-50 text-gray-700 py-3 px-4 rounded-lg font-semibold transition-colors"
              >
                বাতিল করুন
              </button>
            </div>

            {/* Featured Post Toggle */}
            <div className="mt-6 pt-6 border-t">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) =>
                    setFormData({ ...formData, isFeatured: e.target.checked })
                  }
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-3 text-sm font-medium text-gray-700">
                  ফিচার্ড পোস্ট
                </span>
              </label>
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              ফিচার্ড ছবি
            </h3>

            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                >
                  <FiX />
                </button>
              </div>
            ) : (
              <div>
                <label className="block w-full cursor-pointer">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                    <FiUpload className="mx-auto text-4xl text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">ক্লিক করে ছবি আপলোড করুন</p>
                    <p className="text-xs text-gray-500 mt-1">
                      সর্বোচ্চ 5MB (JPG, PNG)
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Category */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              ক্যাটাগরি *
            </h3>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">ক্যাটাগরি নির্বাচন করুন</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">ট্যাগ</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <label
                  key={tag._id}
                  className="inline-flex items-center cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={formData.tags.includes(tag._id)}
                    onChange={() => handleTagToggle(tag._id)}
                    className="hidden"
                  />
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      formData.tags.includes(tag._id)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {tag.name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
