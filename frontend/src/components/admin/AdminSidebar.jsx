// Admin Sidebar Component - Admin panel এর navigation
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  FiHome, 
  FiFileText, 
  FiFolder, 
  FiTag, 
  FiMessageSquare, 
  FiUsers, 
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX
} from 'react-icons/fi';
import { useState } from 'react';
import useAuthStore from '@/store/authStore';
import toast from 'react-hot-toast';

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Logout handle করা
  const handleLogout = async () => {
    await logout();
    toast.success('সফলভাবে লগআউট হয়েছে');
    router.push('/admin/login');
  };

  // Navigation items
  const navItems = [
    { href: '/admin/dashboard', icon: FiHome, label: 'ড্যাশবোর্ড' },
    { href: '/admin/posts', icon: FiFileText, label: 'পোস্ট' },
    { href: '/admin/categories', icon: FiFolder, label: 'ক্যাটাগরি' },
    { href: '/admin/tags', icon: FiTag, label: 'ট্যাগ' },
    { href: '/admin/comments', icon: FiMessageSquare, label: 'মন্তব্য' },
    { href: '/admin/users', icon: FiUsers, label: 'ইউজার' },
    { href: '/admin/settings', icon: FiSettings, label: 'সেটিংস' },
  ];

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary-600 text-white rounded-lg"
      >
        {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen w-64 bg-gray-900 text-white
        transform transition-transform duration-300 z-40
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo/Brand */}
          <div className="p-6 border-b border-gray-800">
            <Link href="/admin/dashboard" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary-400">নীলপরী</span>
            </Link>
            <p className="text-sm text-gray-400 mt-1">অ্যাডমিন প্যানেল</p>
          </div>

          {/* User Info */}
          {user && (
            <div className="p-4 border-b border-gray-800">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-lg font-semibold">
                  {user.name?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{user.name}</p>
                  <p className="text-xs text-gray-400 truncate">{user.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin">
            <ul className="space-y-1 px-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`
                        flex items-center space-x-3 px-4 py-3 rounded-lg transition
                        ${isActive 
                          ? 'bg-primary-600 text-white' 
                          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        }
                      `}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer Actions */}
          <div className="p-4 border-t border-gray-800 space-y-2">
            <Link
              href="/"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FiHome size={20} />
              <span>ওয়েবসাইট দেখুন</span>
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition"
            >
              <FiLogOut size={20} />
              <span>লগআউট</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
}
