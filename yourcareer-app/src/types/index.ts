export type CategorySlug =
  | 'government-jobs'
  | 'private-jobs'
  | 'admit-card'
  | 'result'
  | 'admission'
  | 'scholarship';

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description: string;
  color: string; // tailwind bg color class
  icon: string; // emoji or icon name
  postCount?: number;
}

export interface State {
  id: string;
  slug: string;
  name: string;
  abbreviation: string;
  postCount?: number;
}

export interface QualificationTag {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  postCount?: number;
}

export interface ImportantLink {
  id: string;
  label: 'Apply Online' | 'Notification PDF' | 'Official Website' | 'Result Link' | 'Admit Card Link' | string;
  url: string;
  isActive: boolean;
}

export type PostStatus = 'draft' | 'in_review' | 'published' | 'archived';

export interface Post {
  id: string;
  slug: string;
  title: string;
  status: PostStatus;
  categoryId: string;
  category?: Category;

  // State tagging (many-to-many)
  stateIds: string[];
  states?: State[];

  // Qualification tagging (many-to-many)
  qualificationIds: string[];
  qualifications?: QualificationTag[];

  // Fact table fields
  organizationName: string;
  postName: string;
  numberOfPosts: string; // "150", "Various", "250+"
  qualificationRequired: string;
  ageLimit: string; // e.g. "18-27 years"
  applicationFee: string; // e.g. "Gen: ₹500 | SC/ST: ₹250 | PWD: Free"
  startDate: string | null; // ISO date string
  lastDate: string; // ISO date string

  // Content
  shortDescription: string;
  fullContent: string; // HTML/markdown rich text
  featuredImageUrl: string;

  // Important links
  importantLinks: ImportantLink[];

  // Meta
  authorId: string;
  authorName: string;
  publishedAt: string | null; // ISO datetime
  updatedAt: string; // ISO datetime
  viewCount?: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'writer' | 'editor' | 'admin';
  lastLogin?: string;
  isActive: boolean;
}

export interface ActivityLogEntry {
  id: string;
  adminUserId: string;
  adminUserName: string;
  action: 'created' | 'edited' | 'published' | 'deleted' | 'submitted_review' | 'approved' | 'rejected';
  postId: string;
  postTitle: string;
  timestamp: string;
}

export interface SearchResult {
  posts: Post[];
  total: number;
  query: string;
}

export interface PaginatedPosts {
  posts: Post[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

// Filter options for querying posts
export interface PostFilters {
  categorySlug?: string;
  stateSlug?: string;
  qualificationSlug?: string;
  status?: PostStatus;
  query?: string;
  page?: number;
  perPage?: number;
}
