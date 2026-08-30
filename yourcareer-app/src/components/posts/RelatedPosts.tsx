import Link from 'next/link';
import { Post } from '@/types';

interface RelatedPostsProps {
  posts: Post[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
        📌 Related Posts
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/post/${post.slug}`}
            className="block bg-blue-50 hover:bg-blue-100 transition-colors rounded-lg p-4 group"
          >
            <span className="text-xs font-semibold text-brand-accent uppercase tracking-wide">
              {post.category?.name ?? 'Update'}
            </span>
            <p className="text-sm font-semibold text-gray-800 group-hover:text-brand-primary mt-1 line-clamp-2 leading-snug">
              {post.title}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Last Date: {new Date(post.lastDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
