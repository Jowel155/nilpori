// Single Post Page - individual post দেখানোর জন্য
'use client';

import { useState, useEffect } from 'react';
import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiClock, FiEye, FiCalendar, FiShare2, FiUser } from 'react-icons/fi';
import { FiFacebook, FiTwitter, FiLinkedin } from 'react-icons/fi';
import PostCard from '@/components/blog/PostCard';
import { postsAPI, commentsAPI } from '@/lib/api';
import { formatDate, calculateReadingTime, getImageUrl, formatViewCount, getShareUrls } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function PostPage({ params }) {
  const resolvedParams = use(params);
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentForm, setCommentForm] = useState({
    name: '',
    email: '',
    content: '',
  });
  const [submittingComment, setSubmittingComment] = useState(false);

  // Post load করা
  useEffect(() => {
    if (resolvedParams.slug) {
      loadPost();
    }
  }, [resolvedParams.slug]);

  const loadPost = async () => {
    try {
      setLoading(true);
      
      // Post data load করা
      const response = await postsAPI.getBySlug(resolvedParams.slug);
      const postData = response.data.post;
      setPost(postData);

      // View count increment করা
      if (postData._id) {
        await postsAPI.incrementViews(postData._id);
      }

      // Related posts load করা
      if (postData._id) {
        const relatedResponse = await postsAPI.getRelated(postData._id);
        setRelatedPosts(relatedResponse.data.posts || []);
      }

      // Comments load করা
      if (postData._id) {
        const commentsResponse = await commentsAPI.getByPost(postData._id);
        setComments(commentsResponse.data.comments || []);
      }
    } catch (error) {
      console.error('Post load error:', error);
      toast.error('পোস্ট লোড করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  // Comment submit করা
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    
    if (!commentForm.name || !commentForm.email || !commentForm.content) {
      toast.error('সব ফিল্ড পূরণ করুন');
      return;
    }

    try {
      setSubmittingComment(true);
      await commentsAPI.create({
        post: post._id,
        ...commentForm,
      });

      toast.success('আপনার মন্তব্য সফলভাবে জমা দেওয়া হয়েছে। অনুমোদনের পর প্রকাশিত হবে।');
      
      // Form reset করা
      setCommentForm({
        name: '',
        email: '',
        content: '',
      });
    } catch (error) {
      toast.error('মন্তব্য জমা দিতে সমস্যা হয়েছে');
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          পোস্ট পাওয়া যায়নি
        </h1>
        <Link href="/" className="text-primary-600 hover:underline">
          হোম পেজে ফিরে যান
        </Link>
      </div>
    );
  }

  const readingTime = calculateReadingTime(post.content);
  const shareUrls = getShareUrls(
    typeof window !== 'undefined' ? window.location.href : '',
    post.title
  );

  return (
    <article className="min-h-screen">
      {/* Post Header */}
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          {/* Category */}
          {post.category && (
            <Link
              href={`/category/${post.category.slug}`}
              className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 text-sm font-semibold rounded-full mb-4"
            >
              {post.category.name}
            </Link>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <FiUser size={16} />
              <span>
                {post.author?.name || 'নীলপরী টিম'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <FiCalendar size={16} />
              <span>{formatDate(post.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiClock size={16} />
              <span>{readingTime} মিনিট পড়ার সময়</span>
            </div>
            {post.views > 0 && (
              <div className="flex items-center space-x-2">
                <FiEye size={16} />
                <span>{formatViewCount(post.views)} বার দেখা হয়েছে</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Featured Image */}
      {post.featuredImage && (
        <div className="relative w-full h-96 md:h-[500px]">
          <Image
            src={getImageUrl(post.featuredImage)}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Post Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="prose prose-lg dark:prose-invert max-w-none prose-content">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-8 pt-8 border-t dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              ট্যাগসমূহ:
            </h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag._id}
                  href={`/tag/${tag.slug}`}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Share Buttons */}
        <div className="mt-8 pt-8 border-t dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            শেয়ার করুন:
          </h3>
          <div className="flex gap-4">
            <a
              href={shareUrls.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <FiFacebook />
              <span>Facebook</span>
            </a>
            <a
              href={shareUrls.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition"
            >
              <FiTwitter />
              <span>Twitter</span>
            </a>
            <a
              href={shareUrls.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition"
            >
              <FiLinkedin />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-12 pt-12 border-t dark:border-gray-700">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            মন্তব্য ({comments.length})
          </h3>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="mb-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              মন্তব্য করুন
            </h4>
            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="আপনার নাম"
                  value={commentForm.name}
                  onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="আপনার ইমেইল"
                  value={commentForm.email}
                  onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <textarea
                  placeholder="আপনার মন্তব্য লিখুন..."
                  value={commentForm.content}
                  onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={submittingComment}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition disabled:opacity-50"
              >
                {submittingComment ? 'জমা হচ্ছে...' : 'মন্তব্য জমা দিন'}
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div key={comment._id} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-semibold text-gray-900 dark:text-white">
                      {comment.name}
                    </h5>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {comment.content}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                এখনও কোনো মন্তব্য নেই। প্রথম মন্তব্য করুন!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="bg-gray-100 dark:bg-gray-800 py-12">
          <div className="container mx-auto px-4">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              সম্পর্কিত পোস্ট
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.slice(0, 3).map((relatedPost) => (
                <PostCard key={relatedPost._id} post={relatedPost} />
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
