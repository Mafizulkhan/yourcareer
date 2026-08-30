import { Category, State, QualificationTag } from '@/types';

// ─── Site Meta ────────────────────────────────────────────────────────────────
export const SITE_NAME = 'YourCareer';
export const SITE_TAGLINE = 'Every Update, One Place.';
export const SITE_DESCRIPTION =
  "India's fastest job & career update portal. Daily updates on Government Jobs, Admit Cards, Results, Admissions, and Scholarships.";
export const SITE_URL = 'https://yourcareer.in';
export const SITE_EMAIL = 'contact@yourcareer.in';

// ─── Social Links ─────────────────────────────────────────────────────────────
export const SOCIAL_LINKS = {
  whatsapp: 'https://whatsapp.com/channel/yourcareer',
  facebook: 'https://facebook.com/yourcareer.in',
  youtube: 'https://youtube.com/@yourcareer',
  twitter: 'https://x.com/yourcareer_in',
};

// ─── Categories ───────────────────────────────────────────────────────────────
export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    slug: 'government-jobs',
    name: 'Government Jobs',
    description: 'Latest Central & State Government recruitment notifications',
    color: 'bg-blue-600',
    icon: '🏛️',
  },
  {
    id: 'cat-2',
    slug: 'private-jobs',
    name: 'Private Jobs',
    description: 'Private sector job openings across India',
    color: 'bg-purple-600',
    icon: '🏢',
  },
  {
    id: 'cat-3',
    slug: 'admit-card',
    name: 'Admit Card',
    description: 'Download admit cards for upcoming examinations',
    color: 'bg-amber-600',
    icon: '🪪',
  },
  {
    id: 'cat-4',
    slug: 'result',
    name: 'Result',
    description: 'Check latest exam results and merit lists',
    color: 'bg-green-600',
    icon: '📋',
  },
  {
    id: 'cat-5',
    slug: 'admission',
    name: 'Admission',
    description: 'University and college admission notifications',
    color: 'bg-rose-600',
    icon: '🎓',
  },
  {
    id: 'cat-6',
    slug: 'scholarship',
    name: 'Scholarship',
    description: 'Government and private scholarship opportunities',
    color: 'bg-teal-600',
    icon: '💰',
  },
];

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
);

// ─── States & UTs ─────────────────────────────────────────────────────────────
export const STATES: State[] = [
  { id: 'state-0', slug: 'all-india', name: 'All India / Central Govt', abbreviation: 'ALL' },
  { id: 'state-1', slug: 'andhra-pradesh', name: 'Andhra Pradesh', abbreviation: 'AP' },
  { id: 'state-2', slug: 'arunachal-pradesh', name: 'Arunachal Pradesh', abbreviation: 'AR' },
  { id: 'state-3', slug: 'assam', name: 'Assam', abbreviation: 'AS' },
  { id: 'state-4', slug: 'bihar', name: 'Bihar', abbreviation: 'BR' },
  { id: 'state-5', slug: 'chhattisgarh', name: 'Chhattisgarh', abbreviation: 'CG' },
  { id: 'state-6', slug: 'goa', name: 'Goa', abbreviation: 'GA' },
  { id: 'state-7', slug: 'gujarat', name: 'Gujarat', abbreviation: 'GJ' },
  { id: 'state-8', slug: 'haryana', name: 'Haryana', abbreviation: 'HR' },
  { id: 'state-9', slug: 'himachal-pradesh', name: 'Himachal Pradesh', abbreviation: 'HP' },
  { id: 'state-10', slug: 'jharkhand', name: 'Jharkhand', abbreviation: 'JH' },
  { id: 'state-11', slug: 'karnataka', name: 'Karnataka', abbreviation: 'KA' },
  { id: 'state-12', slug: 'kerala', name: 'Kerala', abbreviation: 'KL' },
  { id: 'state-13', slug: 'madhya-pradesh', name: 'Madhya Pradesh', abbreviation: 'MP' },
  { id: 'state-14', slug: 'maharashtra', name: 'Maharashtra', abbreviation: 'MH' },
  { id: 'state-15', slug: 'manipur', name: 'Manipur', abbreviation: 'MN' },
  { id: 'state-16', slug: 'meghalaya', name: 'Meghalaya', abbreviation: 'ML' },
  { id: 'state-17', slug: 'mizoram', name: 'Mizoram', abbreviation: 'MZ' },
  { id: 'state-18', slug: 'nagaland', name: 'Nagaland', abbreviation: 'NL' },
  { id: 'state-19', slug: 'odisha', name: 'Odisha', abbreviation: 'OD' },
  { id: 'state-20', slug: 'punjab', name: 'Punjab', abbreviation: 'PB' },
  { id: 'state-21', slug: 'rajasthan', name: 'Rajasthan', abbreviation: 'RJ' },
  { id: 'state-22', slug: 'sikkim', name: 'Sikkim', abbreviation: 'SK' },
  { id: 'state-23', slug: 'tamil-nadu', name: 'Tamil Nadu', abbreviation: 'TN' },
  { id: 'state-24', slug: 'telangana', name: 'Telangana', abbreviation: 'TS' },
  { id: 'state-25', slug: 'tripura', name: 'Tripura', abbreviation: 'TR' },
  { id: 'state-26', slug: 'uttar-pradesh', name: 'Uttar Pradesh', abbreviation: 'UP' },
  { id: 'state-27', slug: 'uttarakhand', name: 'Uttarakhand', abbreviation: 'UK' },
  { id: 'state-28', slug: 'west-bengal', name: 'West Bengal', abbreviation: 'WB' },
  // Union Territories
  { id: 'ut-1', slug: 'andaman-nicobar', name: 'Andaman & Nicobar Islands', abbreviation: 'AN' },
  { id: 'ut-2', slug: 'chandigarh', name: 'Chandigarh', abbreviation: 'CH' },
  { id: 'ut-3', slug: 'dadra-nagar-haveli', name: 'Dadra & Nagar Haveli and Daman & Diu', abbreviation: 'DN' },
  { id: 'ut-4', slug: 'delhi', name: 'Delhi', abbreviation: 'DL' },
  { id: 'ut-5', slug: 'jammu-kashmir', name: 'Jammu & Kashmir', abbreviation: 'JK' },
  { id: 'ut-6', slug: 'ladakh', name: 'Ladakh', abbreviation: 'LA' },
  { id: 'ut-7', slug: 'lakshadweep', name: 'Lakshadweep', abbreviation: 'LD' },
  { id: 'ut-8', slug: 'puducherry', name: 'Puducherry', abbreviation: 'PY' },
];

export const STATE_MAP: Record<string, State> = Object.fromEntries(
  STATES.map((s) => [s.slug, s])
);

// ─── Qualification Tags ────────────────────────────────────────────────────────
export const QUALIFICATION_TAGS: QualificationTag[] = [
  { id: 'qual-1', slug: '10th', name: '10th Pass', shortName: '10th' },
  { id: 'qual-2', slug: '12th', name: '12th Pass / Intermediate', shortName: '12th' },
  { id: 'qual-3', slug: 'diploma', name: 'Diploma / ITI', shortName: 'Diploma' },
  { id: 'qual-4', slug: 'graduate', name: 'Graduate / Any Degree', shortName: 'Graduate' },
  { id: 'qual-5', slug: 'post-graduate', name: 'Post Graduate / Masters', shortName: 'PG' },
  { id: 'qual-6', slug: 'engineering', name: 'B.Tech / Engineering', shortName: 'B.Tech' },
  { id: 'qual-7', slug: 'mbbs', name: 'MBBS / Medical', shortName: 'MBBS' },
  { id: 'qual-8', slug: 'law', name: 'LLB / Law', shortName: 'LLB' },
];

export const QUALIFICATION_MAP: Record<string, QualificationTag> = Object.fromEntries(
  QUALIFICATION_TAGS.map((q) => [q.slug, q])
);

// ─── Nav Links ────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Govt Jobs', href: '/category/government-jobs' },
  { label: 'Private Jobs', href: '/category/private-jobs' },
  { label: 'Admit Card', href: '/category/admit-card' },
  { label: 'Result', href: '/category/result' },
  { label: 'Admission', href: '/category/admission' },
  { label: 'Scholarship', href: '/category/scholarship' },
];

// ─── Pagination ───────────────────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 12;
export const ADMIN_PAGE_SIZE = 20;
