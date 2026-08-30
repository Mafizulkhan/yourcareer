import { Suspense } from 'react';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import MarqueeTicker from '@/components/layout/MarqueeTicker';
import PostFeed from '@/components/posts/PostFeed';
import { getPosts, getTrendingPosts, getLatestPostTitles } from '@/lib/mock-db';
import { SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `${SITE_NAME} — India's Job & Career Update Portal`,
  description: SITE_DESCRIPTION,
};

interface HomeProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function HomePage({ searchParams }: HomeProps) {
  const params = await searchParams;
  const page = Number(params.page ?? 1);

  const { posts, total, totalPages } = getPosts({ page });
  const trendingPosts = getTrendingPosts(5);
  const latestTitles = getLatestPostTitles(10);

  return (
    <>
      <Header />
      <Navbar />
      <MarqueeTicker titles={latestTitles} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Hero strip */}
        <div className="mb-6 bg-gradient-to-r from-[#1A3C6E] to-[#1d4ed8] rounded-2xl px-6 py-5 text-white shadow-lg">
          <h1 className="text-xl sm:text-2xl font-bold mb-1 text-white">
            🇮🇳 India&apos;s #1 Job &amp; Career Update Portal
          </h1>
          <p className="text-blue-100 text-sm">
            Daily updates on Government Jobs, Private Jobs, Admit Cards, Results, Admissions &amp;
            Scholarships — all in one place.
          </p>
        </div>

        <div className="flex gap-6">
          {/* Main feed */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Latest Updates</h2>
              <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                {total} posts
              </span>
            </div>
            <Suspense fallback={<div className="text-center py-10 text-gray-400">Loading…</div>}>
              <PostFeed posts={posts} total={total} page={page} totalPages={totalPages} />
            </Suspense>
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block w-72 shrink-0">
            <Sidebar trendingPosts={trendingPosts} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
