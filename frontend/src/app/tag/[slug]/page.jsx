// Tag Page - ট্যাগ অনুযায়ী পোস্ট দেখানোর পেজ
import { notFound } from 'next/navigation';
import PostCard from '@/components/blog/PostCard';
import { FaTag } from 'react-icons/fa';

// ট্যাগ অনুযায়ী পোস্ট ফেচ করা
async function getTagPosts(slug) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const res = await fetch(`${apiUrl}/tags/${slug}/posts`, {
      cache: 'no-store' // সবসময় সর্বশেষ ডেটা পেতে
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching tag posts:', error);
    return null;
  }
}

// মেটাডেটা জেনারেট করা
export async function generateMetadata({ params }) {
  const data = await getTagPosts(params.slug);

  if (!data) {
    return {
      title: 'ট্যাগ পাওয়া যায়নি - Nilpori Blog'
    };
  }

  return {
    title: `${data.tag.name} - Nilpori Blog`,
    description: `${data.tag.name} ট্যাগের সব পোস্ট দেখুন নীলপরি ব্লগে`
  };
}

export default async function TagPage({ params }) {
  const data = await getTagPosts(params.slug);

  // যদি ট্যাগ না পাওয়া যায়
  if (!data || !data.tag) {
    notFound();
  }

  const { tag, posts } = data;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Tag Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-10">
          <div className="flex items-center mb-4">
            <FaTag className="text-4xl text-blue-600 mr-4" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {tag.name}
              </h1>
              <p className="text-gray-600 mt-2">
                {posts.length}টি পোস্ট এই ট্যাগে
              </p>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
              <FaTag className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                কোনো পোস্ট নেই
              </h3>
              <p className="text-gray-600">
                এই ট্যাগে এখনো কোনো পোস্ট যোগ করা হয়নি।
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
