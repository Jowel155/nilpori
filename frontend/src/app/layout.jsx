// Root Layout - সব পেজের জন্য common layout
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

// Google Font load করা
const inter = Inter({ subsets: ['latin'] });

// Metadata - SEO এর জন্য
export const metadata = {
  title: 'নীলপরী - আপনার প্রিয় বাংলা ব্লগ',
  description: 'প্রযুক্তি, জীবনযাত্রা, সংস্কৃতি এবং আরও অনেক বিষয়ে সেরা মানের বাংলা কন্টেন্ট পড়ুন নীলপরীতে।',
  keywords: 'বাংলা ব্লগ, প্রযুক্তি, জীবনযাত্রা, সংস্কৃতি, ভ্রমণ',
  authors: [{ name: 'নীলপরী টিম' }],
  openGraph: {
    title: 'নীলপরী - আপনার প্রিয় বাংলা ব্লগ',
    description: 'প্রযুক্তি, জীবনযাত্রা, সংস্কৃতি এবং আরও অনেক বিষয়ে সেরা মানের বাংলা কন্টেন্ট',
    type: 'website',
    locale: 'bn_BD',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'নীলপরী - আপনার প্রিয় বাংলা ব্লগ',
    description: 'প্রযুক্তি, জীবনযাত্রা, সংস্কৃতি এবং আরও অনেক বিষয়ে সেরা মানের বাংলা কন্টেন্ট',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Theme Provider - Dark mode এর জন্য */}
        <ThemeProvider attribute="class" defaultTheme="light">
          <div className="flex flex-col min-h-screen">
            {/* Header */}
            <Header />
            
            {/* Main Content */}
            <main className="flex-grow bg-gray-50 dark:bg-gray-900">
              {children}
            </main>
            
            {/* Footer */}
            <Footer />
          </div>

          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
