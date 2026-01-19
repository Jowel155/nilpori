'use client';
// Contact Page - যোগাযোগ পেজ
import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ইনপুট চেঞ্জ হ্যান্ডলার
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // ভ্যালিডেশন
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('সব ফিল্ড পূরণ করুন');
      setIsSubmitting(false);
      return;
    }

    try {
      // এখানে API কল যোগ করতে হবে যখন backend এ contact endpoint তৈরি হবে
      // const response = await api.post('/contact', formData);
      
      // ডেমো সাকসেস মেসেজ (আপাতত)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('আপনার বার্তা সফলভাবে পাঠানো হয়েছে!');
      
      // ফর্ম রিসেট
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('বার্তা পাঠাতে ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            যোগাযোগ করুন
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            আমরা আপনার মতামত শুনতে আগ্রহী। যেকোনো প্রশ্ন বা পরামর্শের জন্য নিচের ফর্ম ব্যবহার করুন।
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                যোগাযোগের তথ্য
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <FaEnvelope className="text-2xl text-blue-600 mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">ইমেইল</h3>
                    <p className="text-gray-600">contact@nilpori.com</p>
                    <p className="text-gray-600">support@nilpori.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <FaPhone className="text-2xl text-green-600 mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">ফোন</h3>
                    <p className="text-gray-600">+880 1XXX-XXXXXX</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <FaMapMarkerAlt className="text-2xl text-red-600 mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">ঠিকানা</h3>
                    <p className="text-gray-600">
                      ঢাকা, বাংলাদেশ
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-md p-8 text-white">
              <h3 className="text-xl font-bold mb-3">
                কার্যসময়
              </h3>
              <p className="opacity-90 mb-4">
                আমরা সপ্তাহের ৭ দিনই আপনার সেবায় নিয়োজিত আছি।
              </p>
              <ul className="space-y-2 opacity-90">
                <li>• রবিবার - বৃহস্পতিবার: ৯:০০ AM - ৬:০০ PM</li>
                <li>• শুক্রবার - শনিবার: ১০:০০ AM - ৪:০০ PM</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              বার্তা পাঠান
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                  নাম *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="আপনার নাম লিখুন"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  ইমেইল *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                  বিষয়
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="বার্তার বিষয় লিখুন"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                  বার্তা *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                  placeholder="আপনার বার্তা লিখুন..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSubmitting ? (
                  'পাঠানো হচ্ছে...'
                ) : (
                  <>
                    <FaPaperPlane className="mr-2" />
                    বার্তা পাঠান
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
