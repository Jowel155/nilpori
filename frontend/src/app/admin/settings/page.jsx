// সাইট সেটিংস পেজ (Site Settings Page)
'use client';

import { useState, useEffect } from 'react';
import { 
  FaSave, FaGlobe, FaEnvelope, FaPhone, 
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin,
  FaImage, FaSpinner 
} from 'react-icons/fa';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  
  const [settings, setSettings] = useState({
    siteName: 'নীলপরী',
    siteDescription: 'আপনার প্রিয় বাংলা ব্লগ',
    siteUrl: 'https://nilpori.com',
    contactEmail: 'contact@nilpori.com',
    contactPhone: '+880 1234-567890',
    footerText: '© 2024 নীলপরী। সর্বস্বত্ব সংরক্ষিত।',
    
    // Social Links
    facebookUrl: 'https://facebook.com/nilpori',
    twitterUrl: 'https://twitter.com/nilpori',
    instagramUrl: 'https://instagram.com/nilpori',
    linkedinUrl: 'https://linkedin.com/company/nilpori',
    
    // SEO Defaults
    defaultMetaTitle: 'নীলপরী - আপনার প্রিয় বাংলা ব্লগ',
    defaultMetaDescription: 'প্রযুক্তি, জীবনযাপন, সংস্কৃতি এবং আরও অনেক বিষয়ে পড়ুন সেরা মানের বাংলা কন্টেন্ট',
    defaultMetaKeywords: 'ব্লগ, বাংলা, প্রযুক্তি, জীবনযাপন',
    
    // Other Settings
    postsPerPage: 10,
    allowComments: true,
    moderateComments: true,
    allowNewsletter: false,
  });

  // Settings load করা
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await api.get('/settings');
      
      if (response.data.success && response.data.data.settings) {
        setSettings(prev => ({
          ...prev,
          ...response.data.data.settings,
        }));
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast.error('সেটিংস লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // Settings save করা
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      await api.put('/settings', settings);
      toast.success('সেটিংস সফলভাবে সংরক্ষিত হয়েছে');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('সেটিংস সংরক্ষণ করতে সমস্যা হয়েছে');
    } finally {
      setSaving(false);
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <FaSpinner className="animate-spin text-5xl text-blue-600" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">সাইট সেটিংস</h1>
        <p className="text-gray-600">আপনার ব্লগ সাইটের সাধারণ সেটিংস কনফিগার করুন</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b overflow-x-auto">
          <Tab id="general" label="সাধারণ" icon={FaGlobe} />
          <Tab id="social" label="সোশ্যাল মিডিয়া" icon={FaFacebook} />
          <Tab id="seo" label="SEO" icon={FaGlobe} />
          <Tab id="content" label="কন্টেন্ট" icon={FaImage} />
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSave}>
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* General Settings Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">সাধারণ সেটিংস</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    সাইটের নাম
                  </label>
                  <input
                    type="text"
                    value={settings.siteName}
                    onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    সাইট URL
                  </label>
                  <input
                    type="url"
                    value={settings.siteUrl}
                    onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  সাইটের বিবরণ
                </label>
                <textarea
                  value={settings.siteDescription}
                  onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaEnvelope className="inline mr-2" />
                    যোগাযোগের ইমেইল
                  </label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <FaPhone className="inline mr-2" />
                    যোগাযোগের ফোন
                  </label>
                  <input
                    type="tel"
                    value={settings.contactPhone}
                    onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ফুটার টেক্সট
                </label>
                <input
                  type="text"
                  value={settings.footerText}
                  onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Social Media Tab */}
          {activeTab === 'social' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">সোশ্যাল মিডিয়া লিংক</h2>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaFacebook className="inline mr-2 text-blue-600" />
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={settings.facebookUrl}
                  onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/your-page"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaTwitter className="inline mr-2 text-sky-500" />
                  Twitter URL
                </label>
                <input
                  type="url"
                  value={settings.twitterUrl}
                  onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
                  placeholder="https://twitter.com/your-handle"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaInstagram className="inline mr-2 text-pink-600" />
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={settings.instagramUrl}
                  onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/your-profile"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FaLinkedin className="inline mr-2 text-blue-700" />
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={settings.linkedinUrl}
                  onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/company/your-company"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* SEO Tab */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">ডিফল্ট SEO সেটিংস</h2>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ডিফল্ট Meta শিরোনাম
                </label>
                <input
                  type="text"
                  value={settings.defaultMetaTitle}
                  onChange={(e) => setSettings({ ...settings, defaultMetaTitle: e.target.value })}
                  maxLength="60"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {settings.defaultMetaTitle?.length || 0}/60 অক্ষর
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ডিফল্ট Meta বিবরণ
                </label>
                <textarea
                  value={settings.defaultMetaDescription}
                  onChange={(e) => setSettings({ ...settings, defaultMetaDescription: e.target.value })}
                  maxLength="160"
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {settings.defaultMetaDescription?.length || 0}/160 অক্ষর
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ডিফল্ট Meta Keywords (কমা দিয়ে আলাদা করুন)
                </label>
                <input
                  type="text"
                  value={settings.defaultMetaKeywords}
                  onChange={(e) => setSettings({ ...settings, defaultMetaKeywords: e.target.value })}
                  placeholder="ব্লগ, বাংলা, প্রযুক্তি"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Content Settings Tab */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">কন্টেন্ট সেটিংস</h2>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  প্রতি পেজে পোস্ট সংখ্যা
                </label>
                <input
                  type="number"
                  value={settings.postsPerPage}
                  onChange={(e) => setSettings({ ...settings, postsPerPage: parseInt(e.target.value) })}
                  min="1"
                  max="50"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="space-y-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.allowComments}
                    onChange={(e) => setSettings({ ...settings, allowComments: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">
                    কমেন্ট সক্রিয় রাখুন
                  </span>
                </label>

                {settings.allowComments && (
                  <label className="flex items-center cursor-pointer ml-7">
                    <input
                      type="checkbox"
                      checked={settings.moderateComments}
                      onChange={(e) => setSettings({ ...settings, moderateComments: e.target.checked })}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-3 text-sm font-medium text-gray-700">
                      কমেন্ট অনুমোদনের প্রয়োজন
                    </span>
                  </label>
                )}

                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.allowNewsletter}
                    onChange={(e) => setSettings({ ...settings, allowNewsletter: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">
                    নিউজলেটার সাবস্ক্রিপশন চালু করুন
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 pt-6 border-t">
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center"
            >
              <FaSave className="mr-2" />
              {saving ? 'সংরক্ষণ হচ্ছে...' : 'সেটিংস সংরক্ষণ করুন'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
