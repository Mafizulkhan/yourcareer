import Link from 'next/link';
import { STATES, QUALIFICATION_TAGS, SOCIAL_LINKS } from '@/lib/constants';
import { Post } from '@/types';

interface SidebarProps {
  trendingPosts?: Post[];
}

export default function Sidebar({ trendingPosts = [] }: SidebarProps) {
  return (
    <aside className="space-y-6">
      {/* State Filter */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-brand-primary px-4 py-3">
          <h2 className="text-white font-bold text-sm uppercase tracking-wider">
            🗺️ State-wise Jobs
          </h2>
        </div>
        <div className="p-3 max-h-64 overflow-y-auto">
          <div className="grid grid-cols-2 gap-1">
            {STATES.map((state) => (
              <Link
                key={state.slug}
                href={`/state/${state.slug}`}
                className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-xs text-gray-600 hover:bg-blue-50 hover:text-brand-primary transition-colors"
              >
                <span className="w-6 text-center text-gray-400 text-xs font-mono">
                  {state.abbreviation}
                </span>
                <span className="truncate">{state.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Qualification Filter */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-brand-primary px-4 py-3">
          <h2 className="text-white font-bold text-sm uppercase tracking-wider">
            🎓 Qualification Wise
          </h2>
        </div>
        <div className="p-3 space-y-1">
          {QUALIFICATION_TAGS.map((qual) => (
            <Link
              key={qual.slug}
              href={`/qualification/${qual.slug}`}
              className="flex items-center justify-between px-3 py-2 rounded-md text-sm text-gray-600 hover:bg-blue-50 hover:text-brand-primary transition-colors group"
            >
              <span>{qual.name}</span>
              <svg
                className="w-3.5 h-3.5 text-gray-300 group-hover:text-brand-accent"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending Posts */}
      {trendingPosts.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="bg-brand-accent px-4 py-3">
            <h2 className="text-white font-bold text-sm uppercase tracking-wider">
              🔥 Trending Today
            </h2>
          </div>
          <div className="p-3 space-y-2">
            {trendingPosts.map((post, i) => (
              <Link
                key={post.id}
                href={`/post/${post.slug}`}
                className="flex items-start gap-2 p-2 rounded-md hover:bg-orange-50 transition-colors group"
              >
                <span className="text-brand-accent font-bold text-sm w-5 shrink-0 mt-0.5">
                  {i + 1}.
                </span>
                <span className="text-xs text-gray-700 group-hover:text-brand-primary line-clamp-2 leading-relaxed">
                  {post.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Ad Placeholder */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
        <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Advertisement</p>
        <p className="text-gray-300 text-xs mt-1">300×250</p>
      </div>

      {/* Follow Us */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-brand-primary px-4 py-3">
          <h2 className="text-white font-bold text-sm uppercase tracking-wider">📱 Follow Us</h2>
        </div>
        <div className="p-4 space-y-3">
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors"
          >
            💬 Join WhatsApp Channel
          </a>
        </div>
      </div>
    </aside>
  );
}
