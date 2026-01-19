// Author Page - লেখকের পোস্ট দেখানোর পেজ
import { notFound } from 'next/navigation';
import PostCard from '@/components/blog/PostCard';
import { FaUser, FaEnvelope, FaCalendar } from 'react-icons/fa';

// লেখকের তথ্য এবং পোস্ট ফেচ করা
async function getAuthorPosts(authorId) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const res = await fetch(`${apiUrl}/users/${authorId}/posts`, {
      cache: 'no-store'
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching author posts:', error);
    return null;
  }
}

// মেটাডেটা
export async function generateMetadata({ params }) {
  const data = await getAuthorPosts(params.id);

  if (!data) {
    return {
      title: 'লেখক পাওয়া যায়নি - Nilpori Blog'
    };
  }

  return {
    title: `${data.author.name} - Nilpori Blog`,
    description: `${data.author.name} এর সব পোস্ট দেখুন নীলপরি ব্লগে`
  };
}

export default async function AuthorPage({ params }) {
  const data = await getAuthorPosts(params.id);

  if (!data || !data.author) {
    notFound();
  }

  const { author, posts } = data;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Author Profile */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-10">
          <div className="flex flex-col md:flex-row items-center md:items-start">
            {/* Avatar */}
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-5xl font-bold mb-6 md:mb-0 md:mr-8">
              {author.name.charAt(0).toUpperCase()}
            </div>

            {/* Author Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {author.name}
              </h1>
              
              {author.bio && (
                <p className="text-gray-600 text-lg mb-4">
                  {author.bio}
                </p>
              )}

              <div className="flex flex-col md:flex-row md:items-center gap-4 text-gray-600">
                <div className="flex items-center justify-center md:justify-start">
                  <FaEnvelope className="mr-2" />
                  <span>{author.email}</span>
                </div>
                
                <div className="flex items-center justify-center md:justify-start">
                  <FaCalendar className="mr-2" />
                  <span>
                    যোগদান: {new Date(author.createdAt).toLocaleDateString('bn-BD', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                  {posts.length}টি পোস্ট
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Author Posts */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {author.name} এর পোস্ট
          </h2>

          {posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
                <FaUser className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  কোনো পোস্ট নেই
                </h3>
                <p className="text-gray-600">
                  এই লেখক এখনো কোনো পোস্ট প্রকাশ করেননি।
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
