// Blog Post Card Component - হোম পেজে এবং লিস্টে দেখানোর জন্য
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FiClock, FiEye, FiCalendar } from 'react-icons/fi';
import { formatDate, calculateReadingTime, createExcerpt, getImageUrl, formatViewCount } from '@/lib/utils';

export default function PostCard({ post }) {
  if (!post) return null;

  const readingTime = calculateReadingTime(post.content);
  const excerpt = post.excerpt || createExcerpt(post.content, 120);

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Featured Image */}
      {post.featuredImage && (
        <Link href={`/post/${post.slug}`}>
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={getImageUrl(post.featuredImage)}
              alt={post.title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      )}

      {/* Post Content */}
      <div className="p-6">
        {/* Category Badge */}
        {post.category && (
          <Link 
            href={`/category/${post.category.slug}`}
            className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 text-xs font-semibold rounded-full mb-3 hover:bg-primary-200 dark:hover:bg-primary-800 transition"
          >
            {post.category.name}
          </Link>
        )}

        {/* Title */}
        <Link href={`/post/${post.slug}`}>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 hover:text-primary-600 dark:hover:text-primary-400 transition">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {excerpt}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-4">
            {/* Date */}
            <div className="flex items-center space-x-1">
              <FiCalendar size={14} />
              <span>{formatDate(post.createdAt)}</span>
            </div>

            {/* Reading Time */}
            <div className="flex items-center space-x-1">
              <FiClock size={14} />
              <span>{readingTime} মিনিট</span>
            </div>
          </div>

          {/* View Count */}
          {post.views > 0 && (
            <div className="flex items-center space-x-1">
              <FiEye size={14} />
              <span>{formatViewCount(post.views)} বার দেখা হয়েছে</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t dark:border-gray-700">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag._id}
                href={`/tag/${tag.slug}`}
                className="text-xs text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
