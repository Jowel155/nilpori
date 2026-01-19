// Protected Route Wrapper - শুধু authenticated users দের জন্য
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/authStore';

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { isAuthenticated, isLoading, initialize } = useAuthStore();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Auth state initialize করা
    initialize();
    
    // একটু wait করা state update হওয়ার জন্য
    setTimeout(() => {
      setChecking(false);
    }, 100);
  }, [initialize]);

  useEffect(() => {
    // যদি authenticated না হয় তাহলে login page এ redirect
    if (!checking && !isLoading && !isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, isLoading, checking, router]);

  // Loading state
  if (checking || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  // যদি authenticated না হয় তাহলে কিছু render না করা
  if (!isAuthenticated) {
    return null;
  }

  // Authenticated হলে children render করা
  return <>{children}</>;
}
