// Sitemap Generator - SEO এর জন্য (Sitemap for SEO)
import { postsAPI, categoriesAPI, tagsAPI } from '@/lib/api';

export default async function sitemap() {
  // Base URL
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  try {
    // সব পোস্ট fetch করা (Fetch all published posts)
    const postsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts?status=published&limit=1000`);
    const postsData = await postsResponse.json();
    const posts = postsData.data?.posts || [];

    // সব ক্যাটাগরি fetch করা (Fetch all categories)
    const categoriesResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`);
    const categoriesData = await categoriesResponse.json();
    const categories = categoriesData.data?.categories || [];

    // সব ট্যাগ fetch করা (Fetch all tags)
    const tagsResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tags`);
    const tagsData = await tagsResponse.json();
    const tags = tagsData.data?.tags || [];

    // স্ট্যাটিক পেজ (Static pages)
    const staticPages = [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1.0,
      },
      {
        url: `${baseUrl}/about`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      },
      {
        url: `${baseUrl}/contact`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      },
      {
        url: `${baseUrl}/search`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      },
    ];

    // পোস্ট URLs (Post URLs)
    const postUrls = posts.map((post) => ({
      url: `${baseUrl}/post/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.createdAt),
      changeFrequency: 'weekly',
      priority: 0.9,
    }));

    // ক্যাটাগরি URLs (Category URLs)
    const categoryUrls = categories.map((category) => ({
      url: `${baseUrl}/category/${category.slug}`,
      lastModified: new Date(category.updatedAt || category.createdAt),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    // ট্যাগ URLs (Tag URLs)
    const tagUrls = tags.map((tag) => ({
      url: `${baseUrl}/tag/${tag.slug}`,
      lastModified: new Date(tag.updatedAt || tag.createdAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

    // সব URLs একসাথে করা (Combine all URLs)
    return [...staticPages, ...postUrls, ...categoryUrls, ...tagUrls];
  } catch (error) {
    console.error('Sitemap generation error:', error);
    
    // Error হলে শুধু static pages return করা (Return only static pages on error)
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1.0,
      },
    ];
  }
}
