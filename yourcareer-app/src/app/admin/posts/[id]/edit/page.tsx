'use client';
import { useState, useEffect, use } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CATEGORIES, STATES, QUALIFICATION_TAGS } from '@/lib/constants';
import postsData from '@/lib/data/posts.json';
import { Post } from '@/types';

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default function EditPostPage({ params }: EditPostPageProps) {
  const { id } = use(params);
  const router = useRouter();

  // Find post in mock data by id or slug
  const rawPost = postsData.find((p) => p.id === id || p.slug === id);

  const [status, setStatus] = useState<'draft' | 'in_review' | 'published' | 'archived'>('published');
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [selectedQuals, setSelectedQuals] = useState<string[]>([]);
  const [postName, setPostName] = useState('');
  const [numberOfPosts, setNumberOfPosts] = useState('');
  const [qualificationRequired, setQualificationRequired] = useState('');
  const [ageLimit, setAgeLimit] = useState('');
  const [applicationFee, setApplicationFee] = useState('');
  const [startDate, setStartDate] = useState('');
  const [lastDate, setLastDate] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullContent, setFullContent] = useState('');
  const [applyLink, setApplyLink] = useState('');
  const [notifLink, setNotifLink] = useState('');
  const [officialSiteLink, setOfficialSiteLink] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (rawPost) {
      setStatus(rawPost.status as typeof status);
      setTitle(rawPost.title);
      setCategoryId(rawPost.categoryId);
      setOrganizationName(rawPost.organizationName);
      setSelectedStates(rawPost.stateIds || []);
      setSelectedQuals(rawPost.qualificationIds || []);
      setPostName(rawPost.postName);
      setNumberOfPosts(rawPost.numberOfPosts);
      setQualificationRequired(rawPost.qualificationRequired);
      setAgeLimit(rawPost.ageLimit);
      setApplicationFee(rawPost.applicationFee);
      setStartDate(rawPost.startDate || '');
      setLastDate(rawPost.lastDate || '');
      setShortDescription(rawPost.shortDescription);
      setFullContent(rawPost.fullContent);

      const apply = rawPost.importantLinks.find((l) => l.label === 'Apply Online')?.url || '';
      const notif = rawPost.importantLinks.find((l) => l.label === 'Notification PDF')?.url || '';
      const site = rawPost.importantLinks.find((l) => l.label === 'Official Website')?.url || '';

      setApplyLink(apply);
      setNotifLink(notif);
      setOfficialSiteLink(site);
    }
  }, [rawPost]);

  if (!rawPost) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-12 text-center text-gray-400">
        <p className="text-4xl mb-3">🔍</p>
        <h1 className="text-xl font-bold text-gray-800">Post Not Found</h1>
        <p className="text-sm mt-1 mb-4">No post matches ID: &ldquo;{id}&rdquo;</p>
        <Link href="/admin/posts" className="bg-brand-primary text-white text-xs font-semibold px-4 py-2 rounded-lg">
          ← Back to All Posts
        </Link>
      </div>
    );
  }

  function handleStateToggle(stateId: string) {
    setSelectedStates((prev) =>
      prev.includes(stateId) ? prev.filter((s) => s !== stateId) : [...prev, stateId]
    );
  }

  function handleQualToggle(qualId: string) {
    setSelectedQuals((prev) =>
      prev.includes(qualId) ? prev.filter((q) => q !== qualId) : [...prev, qualId]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link href="/admin/posts" className="text-xs text-gray-400 hover:text-brand-primary mb-1 inline-block">
            ← Back to All Posts
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Edit Post</h1>
        </div>

        <div className="flex items-center gap-2">
          {isSaved && (
            <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg animate-fade-in">
              ✓ Changes Saved!
            </span>
          )}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as typeof status)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          >
            <option value="draft">Draft</option>
            <option value="in_review">In Review</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
          <button
            type="submit"
            form="edit-post-form"
            className="bg-brand-primary text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors"
          >
            💾 Save Changes
          </button>
        </div>
      </div>

      {/* Form */}
      <form id="edit-post-form" className="space-y-5" onSubmit={handleSubmit}>
        {/* Title */}
        <FormSection title="Post Title *">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={inputClass}
            required
          />
        </FormSection>

        {/* Category & Org */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormSection title="Category *">
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className={inputClass}
              required
            >
              <option value="">Select category…</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.id}>
                  {c.icon} {c.name}
                </option>
              ))}
            </select>
          </FormSection>

          <FormSection title="Organization Name *">
            <input
              type="text"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              className={inputClass}
              required
            />
          </FormSection>
        </div>

        {/* States multi-select */}
        <FormSection title="States / Scope *">
          <div className="border border-gray-200 rounded-xl p-3 max-h-40 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1 bg-white">
            {STATES.map((s) => (
              <label key={s.slug} className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-50 cursor-pointer text-xs text-gray-700">
                <input
                  type="checkbox"
                  checked={selectedStates.includes(s.id)}
                  onChange={() => handleStateToggle(s.id)}
                  className="rounded text-brand-primary"
                />
                {s.name}
              </label>
            ))}
          </div>
        </FormSection>

        {/* Qualification tags */}
        <FormSection title="Qualification Tags *">
          <div className="flex flex-wrap gap-2">
            {QUALIFICATION_TAGS.map((q) => {
              const isSelected = selectedQuals.includes(q.id);
              return (
                <label
                  key={q.slug}
                  className={`flex items-center gap-1.5 border cursor-pointer rounded-full px-3 py-1.5 text-xs transition-colors ${
                    isSelected
                      ? 'bg-purple-100 border-purple-300 text-purple-800 font-semibold'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleQualToggle(q.id)}
                    className="hidden"
                  />
                  {isSelected ? '✓ ' : ''}{q.name}
                </label>
              );
            })}
          </div>
        </FormSection>

        {/* Fact Table Fields */}
        <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5">
          <h3 className="font-bold text-brand-primary text-sm mb-4 uppercase tracking-wide">
            📋 Fact Table Fields
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Post Name *</label>
              <input
                type="text"
                value={postName}
                onChange={(e) => setPostName(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Number of Posts</label>
              <input
                type="text"
                value={numberOfPosts}
                onChange={(e) => setNumberOfPosts(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Qualification Required *</label>
              <input
                type="text"
                value={qualificationRequired}
                onChange={(e) => setQualificationRequired(e.target.value)}
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Age Limit</label>
              <input
                type="text"
                value={ageLimit}
                onChange={(e) => setAgeLimit(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Application Fee</label>
              <input
                type="text"
                value={applicationFee}
                onChange={(e) => setApplicationFee(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass}>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Last Date *</label>
                <input
                  type="date"
                  value={lastDate}
                  onChange={(e) => setLastDate(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Short description */}
        <FormSection title="Short Description *">
          <textarea
            rows={3}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className={inputClass}
            required
          />
        </FormSection>

        {/* Full content */}
        <FormSection title="Full Content (rich text HTML)">
          <textarea
            rows={12}
            value={fullContent}
            onChange={(e) => setFullContent(e.target.value)}
            className="w-full p-4 text-sm font-mono text-gray-700 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/30 bg-white"
          />
        </FormSection>

        {/* Important Links */}
        <FormSection title="Important Links">
          <div className="space-y-3 bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-600 w-32 shrink-0">Apply Online</span>
              <input
                type="url"
                value={applyLink}
                onChange={(e) => setApplyLink(e.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-600 w-32 shrink-0">Notification PDF</span>
              <input
                type="url"
                value={notifLink}
                onChange={(e) => setNotifLink(e.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-600 w-32 shrink-0">Official Website</span>
              <input
                type="url"
                value={officialSiteLink}
                onChange={(e) => setOfficialSiteLink(e.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
            </div>
          </div>
        </FormSection>

        {/* Submit Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <Link href="/admin/posts" className="text-sm text-gray-500 hover:text-gray-700">
            Cancel
          </Link>
          <button
            type="submit"
            className="bg-brand-primary text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-brand-primary/90 transition-colors shadow-sm"
          >
            💾 Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

const inputClass = 'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/30 bg-white';
const labelClass = 'block text-xs font-semibold text-gray-600 mb-1.5';

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={labelClass}>{title}</label>
      {children}
    </div>
  );
}
