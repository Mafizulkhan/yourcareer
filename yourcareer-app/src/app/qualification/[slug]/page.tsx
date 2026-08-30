import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import PostFeed from '@/components/posts/PostFeed';
import { getPosts, getTrendingPosts } from '@/lib/mock-db';
import { QUALIFICATION_TAGS, SITE_NAME } from '@/lib/constants';

interface QualificationPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return QUALIFICATION_TAGS.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: QualificationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const qual = QUALIFICATION_TAGS.find((q) => q.slug === slug);
  if (!qual) return {};
  return {
    title: `${qual.name} Government Jobs 2026 – Latest Notifications | ${SITE_NAME}`,
    description: `Latest job notifications for ${qual.name} candidates. Government and private sector recruitment for ${qual.shortName} pass students across India.`,
  };
}

export default async function QualificationPage({ params, searchParams }: QualificationPageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp.page ?? 1);

  const qual = QUALIFICATION_TAGS.find((q) => q.slug === slug);
  if (!qual) notFound();

  const { posts, total, totalPages } = getPosts({ qualificationSlug: slug, page });
  const trendingPosts = getTrendingPosts(5);

  return (
    <>
      <Header />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6 bg-gradient-to-r from-purple-700 to-purple-900 rounded-2xl px-6 py-5 text-white shadow-lg">
          <p className="text-2xl mb-1">🎓</p>
          <h1 className="text-xl sm:text-2xl font-bold">{qual.name} Jobs 2026</h1>
          <p className="text-purple-100 text-sm mt-1">
            Recruitment notifications for {qual.name} candidates across India
          </p>
        </div>

        <div className="flex gap-6">
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">{qual.name} Notifications</h2>
              <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                {total} posts
              </span>
            </div>
            <Suspense fallback={<div className="text-center py-10 text-gray-400">Loading…</div>}>
              <PostFeed
                posts={posts}
                total={total}
                page={page}
                totalPages={totalPages}
                emptyMessage={`No ${qual.name} posts found yet.`}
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
