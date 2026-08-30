import Link from 'next/link';
import { getAllPublishedPosts } from '@/lib/mock-db';

const STATUS_STYLES: Record<string, string> = {
  published: 'bg-green-100 text-green-700',
  draft: 'bg-yellow-100 text-yellow-700',
  in_review: 'bg-blue-100 text-blue-700',
  archived: 'bg-gray-100 text-gray-500',
};

export default function AdminPostsPage() {
  const posts = getAllPublishedPosts();

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">All Posts</h1>
          <p className="text-sm text-gray-400">{posts.length} total posts</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="bg-brand-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors"
        >
          ➕ New Post
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Filter bar */}
        <div className="px-5 py-3 border-b border-gray-50 flex gap-2 flex-wrap">
          {['All', 'Published', 'Draft', 'In Review', 'Archived'].map((f) => (
            <button
              key={f}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                f === 'All'
                  ? 'bg-brand-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Post rows */}
        <div className="divide-y divide-gray-50">
          {posts.map((post) => (
            <div key={post.id} className="px-5 py-4 flex items-start gap-4 hover:bg-gray-50/50 transition-colors">
              {/* Status dot */}
              <div className="mt-1.5 w-2 h-2 rounded-full bg-green-500 shrink-0" />

              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2 flex-wrap">
                  <p className="text-sm font-semibold text-gray-900 flex-1 min-w-0">{post.title}</p>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                      STATUS_STYLES[post.status] ?? 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {post.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-400">
                  <span>{post.category?.name}</span>
                  <span>•</span>
                  <span>{post.organizationName}</span>
                  <span>•</span>
                  <span>By {post.authorName}</span>
                  <span>•</span>
                  <span>
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })
                      : 'Not published'}
                  </span>
                  <span>•</span>
                  <span>{post.viewCount?.toLocaleString()} views</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0">
                <Link
                  href={`/post/${post.slug}`}
                  target="_blank"
                  className="text-xs text-gray-400 hover:text-brand-primary px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                >
                  View
                </Link>
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="text-xs text-gray-400 hover:text-brand-primary px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                >
                  Edit
                </Link>
                <button className="text-xs text-red-400 hover:text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
