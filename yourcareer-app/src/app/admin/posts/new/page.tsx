'use client';
import { useState } from 'react';
import { CATEGORIES, STATES, QUALIFICATION_TAGS } from '@/lib/constants';

export default function NewPostPage() {
  const [status, setStatus] = useState<'draft' | 'in_review' | 'published'>('draft');

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">New Post</h1>
        <div className="flex items-center gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as typeof status)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          >
            <option value="draft">Save as Draft</option>
            <option value="in_review">Submit for Review</option>
            <option value="published">Publish Now</option>
          </select>
          <button
            type="submit"
            form="post-form"
            className="bg-brand-primary text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors"
          >
            {status === 'published' ? '🚀 Publish' : status === 'in_review' ? '📤 Submit for Review' : '💾 Save Draft'}
          </button>
        </div>
      </div>

      <form id="post-form" className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        {/* Title */}
        <FormSection title="Post Title">
          <input
            id="post-title"
            type="text"
            placeholder="e.g. UPSC Civil Services 2026 – 980 Posts, Online Apply"
            className={inputClass}
            required
          />
          <p className="text-xs text-gray-400 mt-1">
            Follow pattern: [Organization] [Post Type] [Year] – [X] [Post Name] Posts, Online Apply
          </p>
        </FormSection>

        {/* Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormSection title="Category *">
            <select id="post-category" className={inputClass} required>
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
              id="post-org"
              type="text"
              placeholder="e.g. State Bank of India (SBI)"
              className={inputClass}
              required
            />
          </FormSection>
        </div>

        {/* States multi-select */}
        <FormSection title="States / Scope *">
          <div className="border border-gray-200 rounded-xl p-3 max-h-40 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1">
            {STATES.map((s) => (
              <label key={s.slug} className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-50 cursor-pointer text-xs text-gray-700">
                <input type="checkbox" value={s.id} className="rounded text-brand-primary" />
                {s.name}
              </label>
            ))}
          </div>
        </FormSection>

        {/* Qualification tags */}
        <FormSection title="Qualification Tags *">
          <div className="flex flex-wrap gap-2">
            {QUALIFICATION_TAGS.map((q) => (
              <label key={q.slug} className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 hover:bg-blue-50 hover:border-brand-primary cursor-pointer rounded-full px-3 py-1.5 text-xs text-gray-700 transition-colors">
                <input type="checkbox" value={q.id} className="rounded text-brand-primary" />
                {q.name}
              </label>
            ))}
          </div>
        </FormSection>

        {/* Fact Table Fields */}
        <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5">
          <h3 className="font-bold text-brand-primary text-sm mb-4 uppercase tracking-wide">
            📋 Fact Table Fields (appear on the post page)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField id="post-name" label="Post Name *" placeholder="e.g. Junior Associates (Customer Support)" />
            <FormField id="num-posts" label="Number of Posts" placeholder="e.g. 8773 or Various" />
            <FormField id="qualification" label="Qualification Required *" placeholder="e.g. Graduation in any discipline" />
            <FormField id="age-limit" label="Age Limit" placeholder="e.g. 20-28 years" />
            <FormField id="app-fee" label="Application Fee" placeholder="e.g. Gen: ₹750 | SC/ST: ₹0" />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass}>Start Date</label>
                <input id="start-date" type="date" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Last Date *</label>
                <input id="last-date" type="date" className={inputClass} required />
              </div>
            </div>
          </div>
        </div>

        {/* Short description */}
        <FormSection title="Short Description (2–3 lines) *">
          <textarea
            id="short-desc"
            rows={3}
            placeholder="Shown in feed cards and used as meta description. Keep under 160 chars."
            className={inputClass}
            required
          />
        </FormSection>

        {/* Featured Image */}
        <FormSection title="Featured Image">
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-brand-primary/50 transition-colors cursor-pointer">
            <p className="text-2xl mb-2">🖼️</p>
            <p className="text-sm text-gray-500 font-medium">Click to upload image</p>
            <p className="text-xs text-gray-400 mt-1">Recommended: 800×400px, JPG or PNG</p>
            <input type="file" accept="image/*" className="hidden" />
          </div>
        </FormSection>

        {/* Full content */}
        <FormSection title="Full Content (rich text)">
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            {/* Minimal toolbar */}
            <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex gap-2">
              {['H2', 'B', 'UL', 'OL'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className="text-xs font-bold bg-white border border-gray-200 px-2 py-1 rounded hover:bg-gray-100 text-gray-600"
                >
                  {t}
                </button>
              ))}
            </div>
            <textarea
              id="full-content"
              rows={12}
              placeholder="Write the full post content here using HTML or markdown. Use H2 headings for sections: Vacancy Details, Eligibility Criteria, Age Limit & Relaxation, Application Fee, Selection Process, How to Apply, Important Dates"
              className="w-full p-4 text-sm font-mono text-gray-700 focus:outline-none resize-none"
            />
          </div>
        </FormSection>

        {/* Important Links */}
        <FormSection title="Important Links">
          <div className="space-y-2">
            {['Apply Online', 'Notification PDF', 'Official Website'].map((label) => (
              <div key={label} className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-600 w-32 shrink-0">{label}</span>
                <input
                  type="url"
                  placeholder={`https://...`}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
                />
              </div>
            ))}
          </div>
        </FormSection>

        {/* Submit bar */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <button type="button" className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2">
            Cancel
          </button>
          <button
            type="submit"
            className="bg-brand-primary text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-brand-primary/90 transition-colors"
          >
            {status === 'published' ? '🚀 Publish Now' : status === 'in_review' ? '📤 Submit for Review' : '💾 Save Draft'}
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────────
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

function FormField({ id, label, placeholder }: { id: string; label: string; placeholder: string }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <input id={id} type="text" placeholder={placeholder} className={inputClass} />
    </div>
  );
}
