import Link from 'next/link';
import { Post } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import CategoryBadge from '../ui/CategoryBadge';

interface PostCardProps {
  post: Post;
}

function getDaysUntilDeadline(lastDate: string): number {
  const deadline = new Date(lastDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadline.setHours(0, 0, 0, 0);
  return Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function PostCard({ post }: PostCardProps) {
  const category = post.category ?? CATEGORIES.find((c) => c.id === post.categoryId);
  const daysLeft = getDaysUntilDeadline(post.lastDate);
  const isUrgent = daysLeft <= 7 && daysLeft >= 0;
  const isExpired = daysLeft < 0;

  return (
    <article className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
      <div className="flex gap-0">
        {/* Left color accent bar */}
        <div className={`w-1 shrink-0 ${category?.color ?? 'bg-gray-400'}`} />

        <div className="flex-1 p-4">
          {/* Category + badge row */}
          <div className="flex items-center gap-2 mb-2">
            {category && <CategoryBadge category={category} small />}
            {isUrgent && !isExpired && (
              <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">
                {daysLeft === 0 ? 'Today Last Date!' : `${daysLeft}d left`}
              </span>
            )}
            {isExpired && (
              <span className="bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-0.5 rounded-full">
                Closed
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-brand-primary transition-colors line-clamp-2 mb-2 leading-snug">
            <Link href={`/post/${post.slug}`}>{post.title}</Link>
          </h2>

          {/* Key facts strip */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-3">
            <FactItem label="Organization" value={post.organizationName} />
            <FactItem label="Posts" value={post.numberOfPosts} />
            <FactItem label="Qualification" value={post.qualificationRequired.split('\n')[0]} />
            <FactItem
              label="Last Date"
              value={formatDate(post.lastDate)}
              highlight={isUrgent && !isExpired}
            />
          </div>

          {/* CTA */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">
              {post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })
                : ''}
            </span>
            <Link
              href={`/post/${post.slug}`}
              className="bg-brand-primary hover:bg-brand-primary/90 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
            >
              Read More →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function FactItem({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs text-gray-400 leading-none mb-0.5">{label}</p>
      <p
        className={`text-xs font-semibold truncate ${
          highlight ? 'text-red-600' : 'text-gray-700'
        }`}
      >
        {value}
      </p>
    </div>
  );
}
