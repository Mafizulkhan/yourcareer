# YourCareer — Complete Website Plan & Strategy

**Website name:** YourCareer
**Reference model:** AssamCareer.com
**Scope:** National/All-India job update portal
**Build approach:** Custom-built (full control, not no-code)
**Goal:** A fast, simple, mobile-first portal for Government Jobs, Private Jobs, Admit Cards, Results, Admissions, and Scholarships.

---

## 1. Purpose & Target Audience

| Item | Detail |
|---|---|
| Core purpose | Publish daily, verified updates on jobs, admit cards, results, admissions, scholarships |
| Primary audience | Students, graduates, job seekers across India |
| Visit pattern | High-frequency, short visits — users check daily/multiple times a day for new posts |
| Key user need | Speed to find relevant post + all key facts (dates, eligibility, fee) at a glance |
| Geographic scope | National — covers Central Govt + all states/UTs, with state-level filtering |

Since national portals are a crowded space (Sarkari Result, FreeJobAlert, etc.), YourCareer needs an early wedge — e.g. best-in-class state-level filtering, faster updates in a specific vertical (banking + SSC + railways), or Telegram/WhatsApp-first alerts — rather than trying to be everything to everyone from day one.

---

## 2. Site Structure (Sitemap)

```
Home
├── Government Jobs
├── Private Jobs
├── Admit Card
├── Result
├── Admission
├── Scholarship
├── Syllabus / Exam Info (optional, adds SEO value)
├── State-wise pages (28 states + 8 UTs + "All India / Central Govt")
├── Qualification pages (10th, 12th, Diploma, Graduate, Post Graduate)
├── Single Post Page (individual job/update)
├── Submit a Job (private employers can submit vacancies)
├── Advertise With Us
├── About Us
├── Contact Us
├── Privacy Policy
└── Disclaimer
```

### URL Structure

```
/                                  → Homepage feed
/category/government-jobs         → All govt job posts
/category/private-jobs
/category/admit-card
/category/result
/category/admission
/category/scholarship
/state/assam                      → All posts tagged Assam
/state/maharashtra
/qualification/graduate
/post/[slug]                      → Single post page
/search?q=                        → Search results
```

*(Assumes domain `yourcareer.com` or `.in` — confirm registration before finalizing.)*

---

## 3. Homepage Layout (UI Plan)

```
┌─────────────────────────────────────────┐
│  YourCareer     [ Search Bar ]           │
├─────────────────────────────────────────┤
│  NAV: Govt Jobs | Private Jobs | Admit   │
│  Card | Result | Admission | Scholarship │
├─────────────────────────────────────────┤
│  [ Marquee/ticker: "Latest Updates" ]    │
├───────────────────────┬───────────────── ┤
│                       │  SIDEBAR:        │
│  MAIN FEED             │  - State filter  │
│  (Card list, newest    │  - Trending Jobs │
│  first)                │  - Follow Us     │
│  Each card:             │    (social)      │
│   - Title               │  - Qualification │
│   - Thumbnail           │    wise filter   │
│   - Key facts strip:    │  - Ad banner     │
│     Org | Posts |       │                  │
│     Qualification |     │                  │
│     Last Date           │                  │
│   - "Read More" btn     │                  │
│                        │                  │
├───────────────────────┴───────────────── ┤
│  FOOTER: About | Contact | Privacy |     │
│  Disclaimer | Copyright                  │
└─────────────────────────────────────────┘
```

**UI Principles:**
- Clear hierarchy: Title → Key Facts → CTA. Users scan, they don't read paragraphs.
- Use a **fact table** (Organization, Post Name, No. of Posts, Qualification, Age Limit, Fee, Start Date, Last Date) at the top of every post — the single most important UI convention in this niche.
- Mobile-first: design the mobile layout first, desktop second (80%+ of traffic in this niche is mobile).
- Minimal colors: 1 primary brand color, 1 accent (for CTAs/deadlines), white/light background.
- Fast load — no heavy animations, compressed images, lazy-load below the fold.

**Branding notes:**
- Domain to secure: yourcareer.com / .in, plus matching social handles (Telegram, X, Facebook, YouTube).
- Tagline options: "YourCareer — India's Job & Career Update Portal", "YourCareer — Every Update, One Place."
- Logo: simple wordmark, one strong brand color + one accent — keep it as minimal as the homepage itself.

---

## 4. Single Post Page Template

Every job/update post follows this exact structure (consistency builds trust and helps SEO):

1. **Title** (H1) — e.g. "XYZ Recruitment 2026 – 50 Clerk Posts, Online Apply"
2. **Featured image** (org logo or relevant banner)
3. **Key Facts Table** — Organization, Post Name, No. of Posts, Qualification, Age Limit, Application Fee, Start Date, Last Date
4. **Short intro paragraph** — 2–3 lines summarizing the opportunity
5. **Detailed sections** (H2 headings): Vacancy Details, Eligibility Criteria, Age Limit & Relaxation, Application Fee, Selection Process, How to Apply, Important Dates, Important Links (Apply Online / Notification PDF / Official Website)
6. **Category + State + Qualification tags** at bottom
7. **Last updated date/time**
8. **Share buttons** (WhatsApp, Telegram, Facebook)
9. **Related posts** widget

---

## 5. Content Taxonomy

Three tagging systems, all first-class (used for both filtering and SEO landing pages):
- **Type-based:** Government Job, Private Job, Admit Card, Result, Admission, Scholarship
- **State-based:** Each of the 28 states + 8 UTs, plus "All India / Central Govt" — critical for a national site so users can filter to "jobs in my state"
- **Qualification-based:** 10th, 10+2, Diploma, Graduate, Post Graduate

---

## 6. Core Features

**Phase 1 (launch essentials):**
- Homepage feed with pagination/infinite scroll
- Category, state, and qualification archive pages
- Single post pages with fact-table template
- Search bar (title + tag search)
- Mobile-responsive design
- Social share buttons
- Full admin panel (see Section 9)
- Contact / About / Privacy / Disclaimer static pages

**Phase 2 (growth):**
- "Submit a Job" form for private employers
- Email/Telegram alert subscriptions for new posts
- PDF download of notifications
- Trending/Popular posts widget
- Related posts (by tag)
- Analytics dashboard

**Phase 3 (advanced):**
- User accounts with saved/bookmarked jobs
- Deadline countdown/reminders
- Web push notifications
- Syllabus/exam-pattern content hub
- PWA / native app

---

## 7. Technology Stack

```
Frontend:       Next.js (React, App Router) — SSR/ISR for SEO + speed
Styling:        Tailwind CSS
CMS/Backend:    Headless CMS — Sanity or Strapi (writers publish without code)
Database:       PostgreSQL
Search:         Meilisearch or Algolia (instant search-as-you-type)
Hosting:        Vercel (frontend) + Railway/Render/Supabase (backend + DB)
Media:          Cloudinary or Vercel Blob (image optimization/CDN)
Alerts:         Telegram Bot API + WhatsApp Business API (or Interakt) for push updates
Analytics:      Google Analytics 4 + Google Search Console
```

Next.js gives server-rendered pages (critical for SEO), a headless CMS keeps non-technical writers independent from developers, and this stack scales from launch to millions of monthly visits without a rebuild.

---

## 8. Database Schema

```
posts
 ├─ id, slug, title, category_id, status, published_at, updated_at
 ├─ organization_name, post_name, number_of_posts
 ├─ qualification_required, age_limit, application_fee
 ├─ start_date, last_date
 ├─ short_description, full_content (rich text)
 ├─ featured_image_url
 ├─ author_id, editor_id (who wrote / who approved)

categories         (Government Job, Private Job, Admit Card, Result, Admission, Scholarship)

qualification_tags (10th, 12th, Diploma, Graduate, Post Graduate)

states              (28 states + 8 UTs, plus "All India / Central Govt")

post_states         (many-to-many: a post can apply to multiple states, or "All India")

post_qualifications (many-to-many)

important_links
 ├─ id, post_id, label ("Apply Online" / "Notification PDF" / "Official Website"), url

subscribers
 ├─ id, channel (email/telegram/whatsapp), contact, subscribed_categories[], created_at

admin_users
 ├─ id, name, email, role (writer/editor/admin), password_hash, last_login

activity_log
 ├─ id, admin_user_id, action (created/edited/published/deleted), post_id, timestamp
```

---

## 9. Admin Panel — Full Design

This is the internal tool your team uses every day to publish content — for a national site with multiple writers, it needs a real editorial workflow, not just a single blank text box.

### 9.1 Roles & Permissions

| Role | Can do |
|---|---|
| **Writer** | Create/edit their own drafts only; cannot publish |
| **Editor** | Review writer drafts, edit any post, publish/unpublish, schedule posts |
| **Admin** | Everything Editor can do + manage users/roles, site settings, categories/states/tags, view analytics |

### 9.2 Admin Panel Layout

```
┌───────────────────────────────────────────────┐
│  YourCareer Admin       [Search]   [Profile ▾] │
├───────────┬─────────────────────────────────── ┤
│           │  DASHBOARD                          │
│ SIDEBAR   │  ┌───────────┬───────────┬────────┐│
│ - Dashboard│  │ Posted    │ Drafts    │ Views  ││
│ - Posts    │  │ Today: 6  │ Pending: 3│ 24h    ││
│ - New Post │  └───────────┴───────────┴────────┘│
│ - Categories│                                    │
│ - States    │  Recent Activity Feed              │
│ - Tags      │  - Priya published "SBI PO..."      │
│ - Subscribers│ - Rahul submitted draft "ISRO..."   │
│ - Users     │  - Broken link flagged: "XYZ Notif" │
│ - Settings  │                                     │
└───────────┴─────────────────────────────────────┘
```

### 9.3 Key Admin Screens

**Dashboard (home screen)**
- Posts published today/this week
- Pending drafts awaiting review (queue for Editors)
- Most-viewed posts (24h/7d)
- Broken "Important Link" alerts (auto-checked periodically)

**Post Editor (the most-used screen)**
A structured form, not a blank text box — mirrors the fact-table fields exactly so every writer's post comes out consistent:
```
Title *
Category * (dropdown: Govt Job / Private Job / Admit Card / Result / Admission / Scholarship)
States * (multi-select: specific states or "All India")
Qualification tags * (multi-select)
Organization Name *
Post Name *
Number of Posts
Qualification Required *
Age Limit
Application Fee
Start Date | Last Date *
Featured Image (upload, auto-optimized)
Short Description (2–3 lines, used in feed cards + meta description)
Full Content (rich text editor — H2 sections: Vacancy Details, Eligibility,
              Selection Process, How to Apply, Important Dates)
Important Links (repeatable: label + URL — Apply Online / Notification PDF / Official Site)
Status: Draft | In Review | Published | Archived
[Save Draft]  [Submit for Review]  [Publish Now]  [Schedule for...]
```

**Review Queue (Editor/Admin only)**
- List of posts in "In Review" status
- Side-by-side: draft content + fact-table preview (exactly as it will render on the live post page)
- Approve & Publish / Send back with comments

**Categories / States / Tags manager**
- Add/edit/reorder categories, states, qualification tags without touching code
- See post-count per tag (helps spot thin/empty tag pages)

**Subscribers**
- List of Telegram/email subscribers, filterable by subscribed category
- Trigger/preview the alert message that goes out when a post is published

**Users & Roles (Admin only)**
- Invite writers/editors, assign roles, deactivate accounts
- Activity log per user (accountability for a multi-writer team)

**Settings (Admin only)**
- Site-wide SEO defaults, social links, ad-slot placements, homepage feed settings

### 9.4 Admin Panel Build Notes

- If using **Sanity** or **Strapi** as the headless CMS, most of this (roles, drafts, scheduling, rich text) comes built-in — the main work is customizing the post schema to match the fact-table fields above and adding the Review Queue workflow.
- Keep the **Post Editor form fields in the exact same order as the live fact-table** — reduces writer errors and speeds up training new team members.
- Add a **broken-link checker** early — "Important Links" go dead often (official sites restructure), and this is a top source of user complaints on sites like this.

---

## 10. Content Operations Plan

This type of site succeeds or fails based on how consistently and quickly content is posted.

1. **Sources to monitor daily:** Official government department websites, employment news, PSU career pages, university notice boards, PIB (Press Information Bureau), state-level recruitment boards.
2. **Posting cadence:** 3–8+ fresh posts/day once running nationally — published as soon as official notifications drop (speed is a major traffic driver in this niche).
3. **Editorial template:** Always use the fixed Single Post Page structure (Section 4).
4. **Team roles:**
   - Writers (research + draft posts, submit for review)
   - Editors (review, fix fact-table accuracy, publish)
   - Admin/you (oversee users, site settings, strategy)
   - (Later) Social/community manager for Telegram/WhatsApp channel

---

## 11. SEO Strategy

- Consistent post title pattern: `[Organization] Recruitment [Year] – [X] [Post Name] Posts, Online Apply`
- Descriptive meta title/description per post
- Fast page load — Google penalizes slow mobile sites
- Internal linking between related posts, category/state/qualification archive pages
- Structured data (JobPosting schema) for enhanced Google job search visibility
- Indexable state and qualification archive pages, not just filters
- Sitemap.xml submitted to Google Search Console from day one

---

## 12. Monetization Options

- Display ads (Google AdSense or direct banner sales — in-feed + sidebar slots)
- "Submit Job" paid listings for private employers
- Affiliate links (study material/books)
- Sponsored/featured posts
- Telegram/WhatsApp channel sponsorships once subscriber base is large

---

## 13. Build Timeline

| Phase | What gets built | Est. duration* |
|---|---|---|
| 1. Setup | Repo, Next.js + Tailwind scaffold, CMS instance, DB schema, hosting pipeline | 1–2 weeks |
| 2. Core templates | Homepage feed, single post template, category/state/qualification archive pages | 2–3 weeks |
| 3. Admin panel | Post editor form, roles, review queue, categories/states/tags manager | 1–2 weeks |
| 4. Search & filters | Search bar (Meilisearch/Algolia), combined category+state+qualification filtering | 1 week |
| 5. Alerts | Telegram bot + email subscription (WhatsApp API approval takes longer — can follow later) | 1 week |
| 6. Content seeding | Populate 100+ posts across states/categories so launch isn't empty | 1–2 weeks (parallel) |
| 7. SEO hardening | Sitemap.xml, JobPosting structured data, meta tags, Search Console setup | 3–5 days |
| 8. Launch & iterate | Soft launch, monitor Core Web Vitals/analytics, refine based on real traffic | Ongoing |

*Assumes one developer part-to-full-time; compress with more dev help.

---

## 14. Immediate Next Decisions

1. **Wedge/differentiator** — what makes YourCareer worth choosing over existing large national portals?
2. **Who writes content day 1** — you, or hire writers before/after launch?
3. **Sanity vs Strapi vs fully custom backend** — Sanity is fastest to set up (great free tier); Strapi gives more self-hosted control; fully custom gives max flexibility but more dev time.
4. **Domain/social handles** — confirm `yourcareer.com`/`.in` availability and secure matching social handles before locking in branding.

---

## 15. Automation Pipeline — Auto-Discovery & AI-Assisted Publishing

To reduce manual research work, YourCareer can automatically discover new job/exam notifications and draft posts using AI — with a human review step as the quality/accuracy safeguard, since wrong dates or eligibility details have real consequences for job seekers.

### 15.1 Why not 100% fully automatic
- AI extraction from messy source pages can misread dates, fees, or eligibility — a human check before publish catches this.
- Copying government notification text verbatim is a copyright/plagiarism risk — content must be rewritten in your own words, not scraped as-is.
- Trust is the core asset of a site like this; one wrong "last date" that costs a user their application chance can permanently damage credibility.

**Design principle:** Automate *discovery and drafting*, keep a lightweight *human approval* step before publish (at least at launch), and only allow full auto-publish later for your most reliable, structured sources.

### 15.2 Pipeline Architecture

```
[Data Sources] → [Fetcher Service (cron)] → [raw_leads table]
      ↓
[AI Extraction (Claude API)] → structured JSON matching post schema
      ↓
[Deduplication check] → new? → [Auto-create Draft: status="In Review"]
      ↓
[Admin Review Queue] → editor checks fact table vs source → edits if needed
      ↓
[Publish] → [Subscriber Alerts fire (Telegram/Email)]
```

### 15.3 Data Sources to Automate

| Source type | Examples | Method |
|---|---|---|
| Official RSS/sitemaps | PIB, UPSC, SSC, Railways, State PSCs | RSS parser / sitemap crawler |
| Search discovery | New pages matching "recruitment," "admit card," "result" | Google Programmable Search API / Custom Search JSON API, restricted to trusted government/PSU domains |
| Social | Recruitment boards' X/Twitter accounts | Twitter API or RSS bridge |
| E-papers/gazettes | Employment News, State Gazette | Scheduled fetch + parse |

### 15.4 Fetcher Service

- A scheduled backend worker (Node.js or Python), cron-triggered every 30–60 minutes
- Pulls new items since last run from each source, filters by keywords (recruitment, vacancy, admit card, result, scholarship, admission)
- Stores raw candidate URL + page text in a `raw_leads` table, deduped by URL hash

### 15.5 AI Extraction Step

Send each raw lead's text to Claude via API with a prompt instructing it to:
- Extract structured fields matching the exact `posts` schema (Section 8): organization_name, post_name, number_of_posts, qualification_required, age_limit, application_fee, start_date, last_date, important_links
- Write `short_description` and `full_content` **in its own words** — never copy source text verbatim (copyright + house-style consistency)
- Return strict JSON so it can be inserted directly into the CMS via API

### 15.6 Deduplication

Before creating a draft, fuzzy-match `organization_name + post_name` (and date range) against existing posts to prevent duplicate entries when the same notification appears across multiple sources.

### 15.7 Review Queue (safeguard step)

New AI-drafted posts land in the CMS with status **"In Review"** — this reuses the Review Queue already defined in the Admin Panel (Section 9.3). The editor sees the AI-filled fact table side-by-side with the source link, fixes anything wrong, and publishes.

### 15.8 Graduating to Auto-Publish

Once the pipeline has run reliably for a period and a source has proven consistently accurate (e.g. a clean official RSS feed with predictable formatting), that specific source can be whitelisted for **direct auto-publish**, skipping the review queue. Keep general web-search-discovered leads and less-structured sources in manual review permanently.

### 15.9 New `raw_leads` Table

```
raw_leads
 ├─ id, source_type, source_url, fetched_at
 ├─ raw_text
 ├─ extraction_status (pending / extracted / duplicate / rejected)
 ├─ matched_post_id (nullable — set if converted to a post)
```

### 15.10 Automation Build Phase (add to Section 13 timeline)

| Phase | What gets built | Est. duration |
|---|---|---|
| 9. Fetcher service | Cron worker, source connectors (RSS/search API), `raw_leads` table | 1–2 weeks |
| 10. AI extraction | Claude API integration, structured JSON prompt, schema validation | 1 week |
| 11. Dedup + auto-draft | Fuzzy-match logic, auto-create "In Review" posts via CMS API | 3–5 days |
| 12. Review queue UI | Source-vs-draft side-by-side view (extends Admin Panel Section 9) | 3–5 days |
| 13. Monitoring | Dashboard: leads/day, drafted/day, published/day, source error rates | 3–5 days |

---

## 16. Summary

The reference site (and this plan) succeeds not through complex technology, but through:
1. A **rigid, predictable post format** (fact-table first)
2. A **simple navigation** (6 core categories + state/qualification filters)
3. **Fast, frequent publishing**
4. **Clean, mobile-first, low-clutter UI**
5. An **admin panel built around the editorial workflow**, not a generic blog editor

*Next steps I can help with: a working homepage/post-page UI mockup, an admin panel UI mockup, the CMS post schema config, or scaffolding the Next.js project structure.*
