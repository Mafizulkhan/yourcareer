import postsData from './data/posts.json';
import { Post, PaginatedPosts, PostFilters } from '@/types';
import {
  CATEGORIES,
  STATES,
  QUALIFICATION_TAGS,
  DEFAULT_PAGE_SIZE,
} from '@/lib/constants';

// Hydrate raw posts with category/state/qualification objects
function hydratePost(raw: (typeof postsData)[0]): Post {
  const category = CATEGORIES.find((c) => c.id === raw.categoryId);
  const states = STATES.filter((s) => raw.stateIds.includes(s.id));
  const qualifications = QUALIFICATION_TAGS.filter((q) =>
    raw.qualificationIds.includes(q.id)
  );
  return {
    ...(raw as unknown as Post),
    category,
    states,
    qualifications,
  };
}

const ALL_POSTS: Post[] = (postsData as (typeof postsData)[0][]).map(hydratePost);

// ─── Public helpers ────────────────────────────────────────────────────────────

export function getPosts(filters: PostFilters = {}): PaginatedPosts {
  const {
    categorySlug,
    stateSlug,
    qualificationSlug,
    status = 'published',
    query,
    page = 1,
    perPage = DEFAULT_PAGE_SIZE,
  } = filters;

  let results = ALL_POSTS.filter((p) => p.status === status);

  if (categorySlug) {
    const cat = CATEGORIES.find((c) => c.slug === categorySlug);
    if (cat) results = results.filter((p) => p.categoryId === cat.id);
  }

  if (stateSlug) {
    const state = STATES.find((s) => s.slug === stateSlug);
    if (state) results = results.filter((p) => p.stateIds.includes(state.id));
  }

  if (qualificationSlug) {
    const qual = QUALIFICATION_TAGS.find((q) => q.slug === qualificationSlug);
    if (qual) results = results.filter((p) => p.qualificationIds.includes(qual.id));
  }

  if (query) {
    const q = query.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.organizationName.toLowerCase().includes(q) ||
        p.postName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }

  // Sort newest first
  results.sort(
    (a, b) =>
      new Date(b.publishedAt ?? b.updatedAt).getTime() -
      new Date(a.publishedAt ?? a.updatedAt).getTime()
  );

  const total = results.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const paginated = results.slice(start, start + perPage);

  return { posts: paginated, total, page, perPage, totalPages };
}

export function getPostBySlug(slug: string): Post | null {
  return ALL_POSTS.find((p) => p.slug === slug && p.status === 'published') ?? null;
}

export function getAllPublishedPosts(): Post[] {
  return ALL_POSTS.filter((p) => p.status === 'published').sort(
    (a, b) =>
      new Date(b.publishedAt ?? b.updatedAt).getTime() -
      new Date(a.publishedAt ?? a.updatedAt).getTime()
  );
}

export function getRelatedPosts(post: Post, limit = 4): Post[] {
  return ALL_POSTS.filter(
    (p) =>
      p.id !== post.id &&
      p.status === 'published' &&
      (p.categoryId === post.categoryId ||
        p.stateIds.some((s) => post.stateIds.includes(s)))
  ).slice(0, limit);
}

export function getTrendingPosts(limit = 5): Post[] {
  return [...ALL_POSTS]
    .filter((p) => p.status === 'published')
    .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
    .slice(0, limit);
}

export function getLatestPostTitles(limit = 10): string[] {
  return getAllPublishedPosts()
    .slice(0, limit)
    .map((p) => p.title);
}

export function searchPosts(query: string, page = 1): PaginatedPosts {
  return getPosts({ query, page });
}

// ─── Admin helpers (all statuses) ─────────────────────────────────────────────

export function getAllPostsAdmin(filters: PostFilters = {}): PaginatedPosts {
  return getPosts({ ...filters, status: filters.status ?? 'published' });
}

export function getAdminStats() {
  const published = ALL_POSTS.filter((p) => p.status === 'published');
  const drafts = ALL_POSTS.filter((p) => p.status === 'draft');
  const inReview = ALL_POSTS.filter((p) => p.status === 'in_review');

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const publishedToday = published.filter(
    (p) => p.publishedAt && new Date(p.publishedAt) >= today
  );

  const totalViews = published.reduce((sum, p) => sum + (p.viewCount ?? 0), 0);

  return {
    publishedToday: publishedToday.length,
    publishedTotal: published.length,
    drafts: drafts.length,
    inReview: inReview.length,
    totalViews,
  };
}
