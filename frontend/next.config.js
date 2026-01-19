/** @type {import('next').NextConfig} */
// Next.js এর মূল কনফিগারেশন ফাইল
const nextConfig = {
  // ছবি অপ্টিমাইজেশনের জন্য external domain যুক্ত করা
  images: {
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
    ],
  },
  // Environment variables যা client side এ available থাকবে
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
}

module.exports = nextConfig
