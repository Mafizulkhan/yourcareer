export default function AdminSettingsPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Site Settings</h1>
        <p className="text-sm text-gray-400">Configure global SEO defaults, social handles, and ad slots</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-6">
        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
          Global SEO Settings
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Site Title</label>
            <input
              type="text"
              defaultValue="YourCareer — Every Update, One Place."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Default Meta Description</label>
            <textarea
              rows={2}
              defaultValue="India's fastest job & career update portal. Daily updates on Govt Jobs, Admit Cards, Results, Admissions, and Scholarships."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700"
            />
          </div>
        </div>

        <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 pt-4">
          Social Links &amp; Channel Webhooks
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">WhatsApp Channel URL</label>
            <input
              type="text"
              defaultValue="https://whatsapp.com/channel/yourcareer"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button className="bg-brand-primary text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
