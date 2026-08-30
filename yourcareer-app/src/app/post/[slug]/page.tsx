import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import FactTable from '@/components/posts/FactTable';
import ImportantLinks from '@/components/posts/ImportantLinks';
import RelatedPosts from '@/components/posts/RelatedPosts';
import ShareButtons from '@/components/posts/ShareButtons';
import CategoryBadge from '../../../components/ui/CategoryBadge';
import { getPostBySlug, getRelatedPosts, getTrendingPosts, getAllPublishedPosts } from '@/lib/mock-db';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPublishedPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.shortDescription,
    openGraph: {
      title: post.title,
      description: post.shortDescription,
      images: [post.featuredImageUrl],
      type: 'article',
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
    },
    other: {
      // JobPosting structured data will be injected via JSON-LD below
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 4);
  const trendingPosts = getTrendingPosts(5);
  const postUrl = `${SITE_URL}/post/${post.slug}`;

  // JSON-LD for JobPosting schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: post.postName,
    description: post.shortDescription,
    hiringOrganization: {
      '@type': 'Organization',
      name: post.organizationName,
    },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    },
    datePosted: post.publishedAt ?? post.updatedAt,
    validThrough: post.lastDate,
    url: postUrl,
  };

  return (
    <>
      <Header />
      <Navbar />

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Main post content */}
          <article className="flex-1 min-w-0">
            {/* Breadcrumb */}
            <nav className="text-xs text-gray-400 mb-4 flex items-center gap-1.5">
              <a href="/" className="hover:text-brand-primary">Home</a>
              <span>›</span>
              {post.category && (
                <>
                  <a href={`/category/${post.category.slug}`} className="hover:text-brand-primary">
                    {post.category.name}
                  </a>
                  <span>›</span>
                </>
              )}
              <span className="text-gray-600 truncate">{post.title}</span>
            </nav>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Featured Image */}
              <div className="relative w-full h-48 sm:h-64 bg-gray-100">
                <img
                  src={post.featuredImageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-7">
                {/* Category badge + meta */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {post.category && <CategoryBadge category={post.category} />}
                  {post.states?.map((s) => (
                    <a
                      key={s.slug}
                      href={`/state/${s.slug}`}
                      className="text-xs bg-gray-100 hover:bg-blue-50 text-gray-600 hover:text-brand-primary px-2 py-1 rounded-full transition-colors"
                    >
                      🗺️ {s.name}
                    </a>
                  ))}
                </div>

                {/* H1 Title */}
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight mb-2">
                  {post.title}
                </h1>

                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mb-5 pb-5 border-b border-gray-100">
                  <span>By {post.authorName}</span>
                  {post.publishedAt && (
                    <span>
                      Published:{' '}
                      {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  )}
                  <span>
                    Updated:{' '}
                    {new Date(post.updatedAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                {/* Fact Table — MOST IMPORTANT */}
                <FactTable post={post} />

                {/* Short description */}
                <p className="text-gray-700 leading-relaxed my-5 text-[0.95rem] bg-blue-50 border-l-4 border-brand-primary px-4 py-3 rounded-r-lg">
                  {post.shortDescription}
                </p>

                {/* Full content */}
                <div
                  className="post-content"
                  dangerouslySetInnerHTML={{ __html: post.fullContent }}
                />

                {/* Important Links */}
                <ImportantLinks links={post.importantLinks} />

                {/* Qualification tags */}
                {post.qualifications && post.qualifications.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 items-center">
                    <span className="text-xs text-gray-400 font-medium">Qualification:</span>
                    {post.qualifications.map((q) => (
                      <a
                        key={q.slug}
                        href={`/qualification/${q.slug}`}
                        className="text-xs bg-purple-50 hover:bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full transition-colors"
                      >
                        🎓 {q.name}
                      </a>
                    ))}
                  </div>
                )}

                {/* Share buttons */}
                <ShareButtons title={post.title} url={postUrl} />
              </div>
            </div>

            {/* Related Posts */}
            <div className="mt-6">
              <RelatedPosts posts={related} />
            </div>
          </article>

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
