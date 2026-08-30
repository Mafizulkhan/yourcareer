import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import PostFeed from '@/components/posts/PostFeed';
import { getPosts, getTrendingPosts } from '@/lib/mock-db';
import { CATEGORIES, SITE_NAME } from '@/lib/constants';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: `${category.name} 2026 – Latest Notifications | ${SITE_NAME}`,
    description: `${category.description}. Get daily updates on ${category.name.toLowerCase()} from central and state governments across India.`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp.page ?? 1);

  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const { posts, total, totalPages } = getPosts({ categorySlug: slug, page });
  const trendingPosts = getTrendingPosts(5);

  return (
    <>
      <Header />
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Page header */}
        <div className={`mb-6 ${category.color} rounded-2xl px-6 py-5 text-white shadow-lg`}>
          <p className="text-3xl mb-1">{category.icon}</p>
          <h1 className="text-xl sm:text-2xl font-bold">{category.name} 2026</h1>
          <p className="text-white/80 text-sm mt-1">{category.description}</p>
        </div>

        <div className="flex gap-6">
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">All {category.name}</h2>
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
                emptyMessage={`No ${category.name} posts found yet.`}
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
