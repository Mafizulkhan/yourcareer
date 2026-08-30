import Link from 'next/link';

const MOCK_REVIEWS = [
  {
    id: 'rev-1',
    title: 'ISRO Scientist / Engineer 2026 – 200 Vacancies, Online Apply',
    organizationName: 'Indian Space Research Organisation (ISRO)',
    authorName: 'Rahul Das',
    categoryName: 'Government Jobs',
    submittedAt: '2026-08-29T14:30:00Z',
    numberOfPosts: '200',
    qualificationRequired: 'BE/B.Tech in relevant branch with 65%+ marks',
    lastDate: '2026-09-25',
  },
  {
    id: 'rev-2',
    title: 'LIC AAO Recruitment 2026 – 300 Posts, Application Form',
    organizationName: 'Life Insurance Corporation of India (LIC)',
    authorName: 'Rahul Das',
    categoryName: 'Government Jobs',
    submittedAt: '2026-08-29T16:00:00Z',
    numberOfPosts: '300',
    qualificationRequired: 'Graduation in any discipline',
    lastDate: '2026-09-30',
  },
];

export default function ReviewQueuePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Review Queue</h1>
        <p className="text-sm text-gray-400">
          Drafts submitted by writers awaiting editor approval before publishing
        </p>
      </div>

      {MOCK_REVIEWS.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center text-gray-400">
          <p className="text-3xl mb-2">🎉</p>
          <p className="font-semibold text-gray-600">Review queue is clear!</p>
          <p className="text-xs mt-1">No drafts pending review.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {MOCK_REVIEWS.map((draft) => (
            <div
              key={draft.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div>
                  <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full">
                    {draft.categoryName}
                  </span>
                  <h2 className="font-bold text-gray-900 text-base mt-1">{draft.title}</h2>
                  <p className="text-xs text-gray-400">
                    Submitted by <span className="font-semibold text-gray-600">{draft.authorName}</span> on{' '}
                    {new Date(draft.submittedAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button className="bg-red-50 text-red-600 text-xs font-semibold px-3 py-2 rounded-lg hover:bg-red-100 transition-colors">
                    Reject / Send Back
                  </button>
                  <button className="bg-green-600 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Approve &amp; Publish
                  </button>
                </div>
              </div>

              {/* Fact Table Preview */}
              <div className="bg-blue-50/50 rounded-lg p-3 text-xs grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <p className="text-gray-400">Organization</p>
                  <p className="font-semibold text-gray-700 truncate">{draft.organizationName}</p>
                </div>
                <div>
                  <p className="text-gray-400">Posts</p>
                  <p className="font-semibold text-gray-700">{draft.numberOfPosts}</p>
                </div>
                <div>
                  <p className="text-gray-400">Qualification</p>
                  <p className="font-semibold text-gray-700 truncate">{draft.qualificationRequired}</p>
                </div>
                <div>
                  <p className="text-gray-400">Last Date</p>
                  <p className="font-semibold text-gray-700">{draft.lastDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
