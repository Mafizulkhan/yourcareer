-- =============================================================================
-- YourCareer — Full PostgreSQL Schema
-- Reference: YourCareer Master Plan Section 8
-- =============================================================================

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------------------------------
-- 1. Categories
-- -----------------------------------------------------------------------------
CREATE TABLE categories (
  id VARCHAR(50) PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  color VARCHAR(50) NOT NULL DEFAULT 'bg-blue-600',
  icon VARCHAR(10) NOT NULL DEFAULT '🏛️',
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Initial Categories
INSERT INTO categories (id, slug, name, description, color, icon, display_order) VALUES
('cat-1', 'government-jobs', 'Government Jobs', 'Latest Central & State Government recruitment notifications', 'bg-blue-600', '🏛️', 1),
('cat-2', 'private-jobs', 'Private Jobs', 'Private sector job openings across India', 'bg-purple-600', '🏢', 2),
('cat-3', 'admit-card', 'Admit Card', 'Download admit cards for upcoming examinations', 'bg-amber-600', '🪪', 3),
('cat-4', 'result', 'Result', 'Check latest exam results and merit lists', 'bg-green-600', '📋', 4),
('cat-5', 'admission', 'Admission', 'University and college admission notifications', 'bg-rose-600', '🎓', 5),
('cat-6', 'scholarship', 'Scholarship', 'Government and private scholarship opportunities', 'bg-teal-600', '💰', 6);

-- -----------------------------------------------------------------------------
-- 2. States & UTs
-- -----------------------------------------------------------------------------
CREATE TABLE states (
  id VARCHAR(50) PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  abbreviation VARCHAR(10) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 3. Qualification Tags
-- -----------------------------------------------------------------------------
CREATE TABLE qualification_tags (
  id VARCHAR(50) PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  short_name VARCHAR(50) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 4. Admin Users & Roles
-- -----------------------------------------------------------------------------
CREATE TYPE admin_role AS ENUM ('writer', 'editor', 'admin');

CREATE TABLE admin_users (
  id VARCHAR(50) PRIMARY KEY DEFAULT uuid_generate_v4()::text,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role admin_role NOT NULL DEFAULT 'writer',
  is_active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 5. Posts (Core Table)
-- -----------------------------------------------------------------------------
CREATE TYPE post_status AS ENUM ('draft', 'in_review', 'published', 'archived');

CREATE TABLE posts (
  id VARCHAR(50) PRIMARY KEY DEFAULT uuid_generate_v4()::text,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(500) NOT NULL,
  status post_status NOT NULL DEFAULT 'draft',
  category_id VARCHAR(50) NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  
  -- Fact Table attributes
  organization_name VARCHAR(255) NOT NULL,
  post_name VARCHAR(255) NOT NULL,
  number_of_posts VARCHAR(100) NOT NULL DEFAULT 'Various',
  qualification_required TEXT NOT NULL,
  age_limit VARCHAR(255) NOT NULL,
  application_fee TEXT NOT NULL,
  start_date DATE,
  last_date DATE NOT NULL,

  -- Content
  short_description TEXT NOT NULL,
  full_content TEXT NOT NULL,
  featured_image_url TEXT,

  -- Meta & Tracking
  author_id VARCHAR(50) NOT NULL REFERENCES admin_users(id),
  editor_id VARCHAR(50) REFERENCES admin_users(id),
  view_count INT DEFAULT 0,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Indexing for speed
CREATE INDEX idx_posts_slug ON posts(slug);
CREATE INDEX idx_posts_category ON posts(category_id);
CREATE INDEX idx_posts_status_published ON posts(status, published_at DESC);
CREATE INDEX idx_posts_last_date ON posts(last_date);

-- -----------------------------------------------------------------------------
-- 6. Post-State Many-to-Many
-- -----------------------------------------------------------------------------
CREATE TABLE post_states (
  post_id VARCHAR(50) REFERENCES posts(id) ON DELETE CASCADE,
  state_id VARCHAR(50) REFERENCES states(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, state_id)
);

CREATE INDEX idx_post_states_state ON post_states(state_id);

-- -----------------------------------------------------------------------------
-- 7. Post-Qualification Many-to-Many
-- -----------------------------------------------------------------------------
CREATE TABLE post_qualifications (
  post_id VARCHAR(50) REFERENCES posts(id) ON DELETE CASCADE,
  qualification_id VARCHAR(50) REFERENCES qualification_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, qualification_id)
);

CREATE INDEX idx_post_qualifications_qual ON post_qualifications(qualification_id);

-- -----------------------------------------------------------------------------
-- 8. Important Links
-- -----------------------------------------------------------------------------
CREATE TABLE important_links (
  id VARCHAR(50) PRIMARY KEY DEFAULT uuid_generate_v4()::text,
  post_id VARCHAR(50) NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  label VARCHAR(100) NOT NULL,
  url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0
);

CREATE INDEX idx_important_links_post ON important_links(post_id);

-- -----------------------------------------------------------------------------
-- 9. Subscribers
-- -----------------------------------------------------------------------------
CREATE TYPE subscriber_channel AS ENUM ('email', 'whatsapp');

CREATE TABLE subscribers (
  id VARCHAR(50) PRIMARY KEY DEFAULT uuid_generate_v4()::text,
  channel subscriber_channel NOT NULL,
  contact VARCHAR(255) NOT NULL,
  subscribed_categories VARCHAR(50)[] DEFAULT ARRAY[]::VARCHAR(50)[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT unq_channel_contact UNIQUE(channel, contact)
);

-- -----------------------------------------------------------------------------
-- 10. Audit Activity Log
-- -----------------------------------------------------------------------------
CREATE TABLE activity_log (
  id VARCHAR(50) PRIMARY KEY DEFAULT uuid_generate_v4()::text,
  admin_user_id VARCHAR(50) REFERENCES admin_users(id) ON DELETE SET NULL,
  action VARCHAR(50) NOT NULL, -- e.g. 'created', 'published', 'edited'
  post_id VARCHAR(50) REFERENCES posts(id) ON DELETE SET NULL,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------------------------------------------------------
-- 11. Raw Leads (AI Auto-Discovery & Extraction Pipeline)
-- -----------------------------------------------------------------------------
CREATE TYPE lead_status AS ENUM ('pending', 'extracted', 'duplicate', 'rejected');

CREATE TABLE raw_leads (
  id VARCHAR(50) PRIMARY KEY DEFAULT uuid_generate_v4()::text,
  source_type VARCHAR(50) NOT NULL, -- e.g. 'rss', 'google_search', 'twitter', 'gazette'
  source_url TEXT UNIQUE NOT NULL,
  raw_text TEXT NOT NULL,
  extraction_status lead_status NOT NULL DEFAULT 'pending',
  matched_post_id VARCHAR(50) REFERENCES posts(id) ON DELETE SET NULL,
  fetched_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  extracted_at TIMESTAMPTZ
);

CREATE INDEX idx_raw_leads_status ON raw_leads(extraction_status);

