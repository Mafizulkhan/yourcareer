import PostCard from './PostCard';
import Pagination from '../ui/Pagination';
import { Post } from '@/types';

interface PostFeedProps {
  posts: Post[];
  total: number;
  page: number;
  totalPages: number;
  emptyMessage?: string;
}

export default function PostFeed({
  posts,
  total,
  page,
  totalPages,
  emptyMessage = 'No posts found.',
}: PostFeedProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-4">📭</div>
        <p className="text-lg font-semibold text-gray-500">{emptyMessage}</p>
        <p className="text-sm mt-1">Check back soon for new updates.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Result count */}
      <p className="text-xs text-gray-400 mb-3">
        Showing {(page - 1) * 12 + 1}–{Math.min(page * 12, total)} of {total} results
      </p>

      {/* Post cards */}
      <div className="space-y-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination currentPage={page} totalPages={totalPages} />
        </div>
      )}
    </div>
  );
}
