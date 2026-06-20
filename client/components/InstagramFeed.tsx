"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Instagram } from 'lucide-react';

// Define the type for an Instagram post
interface InstagramPost {
  id: string;
  media_url: string;
  permalink: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  thumbnail_url?: string;
}

// A skeleton loader component for the grid items
const PostSkeleton = () => (
  <div className="aspect-square bg-gray-200 rounded-lg animate-pulse"></div>
);

export default function InstagramFeed() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInstagramFeed = async () => {
      try {
        // The backend API route that proxies the Instagram API call
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || ''; // Use NEXT_PUBLIC_API_URL for production
        const response = await fetch(`${baseUrl}/api/instagram`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // The Instagram Graph API returns a `data` property (an array of posts) on success.
        if (data && Array.isArray(data.data)) {
          setPosts(data.data.slice(0, 6));
        } else {
          // If the structure is unexpected, it's likely an error response from the Graph API.
          throw new Error(data.error?.message || 'Invalid API response from Instagram');
        }
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('An unknown error occurred.');
        }
        console.error('Failed to fetch Instagram feed:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchInstagramFeed();
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-black/80">Follow Our Journey</h2>
          <p className="mt-2 text-lg text-black/60">
            Join <a href="https://www.instagram.com/amsjulora.jewels/" target="_blank" rel="noopener noreferrer" className="text-[#C8A2C8] hover:underline font-semibold">@amsjulora.jewels</a> on Instagram
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <PostSkeleton key={index} />
            ))}
          </div>
        )}

        {error && (
          <div className="text-center text-red-500">
            <p>Could not load Instagram feed.</p>
            <p className="text-sm text-gray-500">Error: {error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-2 md:gap-4">
            {posts.map((post) => (
              <Link href={post.permalink} key={post.id} target="_blank" rel="noopener noreferrer" className="group">
                <div className="aspect-square overflow-hidden rounded-lg relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url}
                    alt={post.caption || 'Instagram post by amsjulora.jewels'}
                    className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Instagram className="w-8 h-8 text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
