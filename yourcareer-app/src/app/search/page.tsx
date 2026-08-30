import { Suspense } from 'react';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import PostFeed from '@/components/posts/PostFeed';
import { searchPosts, getTrendingPosts } from '@/lib/mock-db';
import { SITE_NAME } from '@/lib/constants';

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const sp = await searchParams;
  const q = sp.q ?? '';
  return {
    title: q ? `"${q}" Search Results | ${SITE_NAME}` : `Search | ${SITE_NAME}`,
    description: `Search results for "${q}" on ${SITE_NAME}`,
    robots: { index: false },
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const sp = await searchParams;
  const query = sp.q ?? '';
  const page = Number(sp.page ?? 1);

  const { posts, total, totalPages } = searchPosts(query, page);
  const trendingPosts = getTrendingPosts(5);

  return (
    <>
      <Header />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-900">
            {query ? (
              <>
                Search results for{' '}
                <span className="text-brand-primary">&ldquo;{query}&rdquo;</span>
              </>
            ) : (
              'Search'
            )}
          </h1>
          {total > 0 && (
            <p className="text-sm text-gray-400 mt-1">{total} results found</p>
          )}
        </div>

        <div className="flex gap-6">
          <div className="flex-1 min-w-0">
            <Suspense fallback={<div className="text-center py-10 text-gray-400">Searching…</div>}>
              <PostFeed
                posts={posts}
                total={total}
                page={page}
                totalPages={totalPages}
                emptyMessage={
                  query
                    ? `No results found for "${query}". Try a different search term.`
                    : 'Enter a search term to get started.'
                }
              />
            </Suspense>
          </div>
          <div className="hidden lg:block w-72 shrink-0">
            <Sidebar trendingPosts={trendingPosts} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
