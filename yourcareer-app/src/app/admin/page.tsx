import Link from 'next/link';
import { getAdminStats, getPosts } from '@/lib/mock-db';

// Mock activity feed data
const MOCK_ACTIVITY = [
  { id: '1', user: 'Priya Sharma', action: 'published', post: 'SBI Clerk 2026 – 8773 Junior Associates...', time: '2 hours ago', color: 'bg-green-100 text-green-700' },
  { id: '2', user: 'Rahul Das', action: 'submitted for review', post: 'ISRO Scientist 2026 – 200 Posts', time: '4 hours ago', color: 'bg-blue-100 text-blue-700' },
  { id: '3', user: 'System', action: 'flagged broken link', post: 'XYZ Notification PDF link 404', time: '5 hours ago', color: 'bg-red-100 text-red-700' },
  { id: '4', user: 'Priya Sharma', action: 'published', post: 'UP Police Constable 2026 – 60244 Posts', time: '6 hours ago', color: 'bg-green-100 text-green-700' },
  { id: '5', user: 'Rahul Das', action: 'edited', post: 'IBPS PO 2026 – 3517 Posts', time: '1 day ago', color: 'bg-yellow-100 text-yellow-700' },
];

function StatCard({ label, value, icon, sub, color }: {
  label: string;
  value: number | string;
  icon: string;
  sub?: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{label}</p>
          <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
          {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const stats = getAdminStats();
  const { posts: recentPosts } = getPosts({ page: 1, perPage: 5 });

  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Published Today"
          value={stats.publishedToday}
          icon="✅"
          color="text-green-600"
        />
        <StatCard
          label="Drafts Pending"
          value={stats.drafts}
          icon="📝"
          sub="Awaiting editor"
          color="text-yellow-600"
        />
        <StatCard
          label="In Review"
          value={stats.inReview}
          icon="🔍"
          sub="Needs approval"
          color="text-blue-600"
        />
        <StatCard
          label="Total Published"
          value={stats.publishedTotal}
          icon="📰"
          color="text-brand-primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 text-sm">Recent Activity</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {MOCK_ACTIVITY.map((item) => (
              <div key={item.id} className="px-5 py-3 flex items-start gap-3">
                <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-500 shrink-0 mt-0.5">
                  {item.user[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-700">
                    <span className="font-semibold">{item.user}</span>{' '}
                    <span className={`text-xs px-1.5 py-0.5 rounded ${item.color} font-medium`}>
                      {item.action}
                    </span>
                  </p>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{item.post}</p>
                  <p className="text-xs text-gray-300 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most viewed posts */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-50">
            <h2 className="font-bold text-gray-900 text-sm">Most Viewed Posts</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {recentPosts
              .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
              .map((post, i) => (
                <div key={post.id} className="px-5 py-3 flex items-center gap-3">
                  <span className="text-gray-300 font-bold text-sm w-5">{i + 1}.</span>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/admin/posts`}
                      className="text-xs font-semibold text-gray-700 hover:text-brand-primary truncate block"
                    >
                      {post.title}
                    </Link>
                    <p className="text-xs text-gray-400">{post.viewCount?.toLocaleString()} views</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h2 className="font-bold text-gray-900 text-sm mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/posts/new" className="bg-brand-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors">
            ➕ New Post
          </Link>
          <Link href="/admin/review" className="bg-blue-50 text-blue-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors">
            🔍 Review Queue ({stats.inReview})
          </Link>
          <Link href="/admin/posts" className="bg-gray-50 text-gray-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
            📝 All Posts
          </Link>
        </div>
      </div>
    </div>
  );
}
