import { Post } from '@/types';

interface FactTableProps {
  post: Post;
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function getDaysUntilDeadline(lastDate: string): { days: number; label: string; color: string } {
  const deadline = new Date(lastDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadline.setHours(0, 0, 0, 0);
  const days = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (days < 0) return { days, label: 'Closed', color: 'text-gray-500' };
  if (days === 0) return { days, label: 'Today is Last Date!', color: 'text-red-600 font-bold animate-pulse' };
  if (days <= 3) return { days, label: `Only ${days} day(s) left!`, color: 'text-red-600 font-bold' };
  if (days <= 7) return { days, label: `${days} days left`, color: 'text-orange-600 font-semibold' };
  return { days, label: `${days} days remaining`, color: 'text-green-600' };
}

export default function FactTable({ post }: FactTableProps) {
  const deadline = getDaysUntilDeadline(post.lastDate);

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: 'Organization Name', value: post.organizationName },
    { label: 'Post Name', value: post.postName },
    { label: 'Number of Posts', value: post.numberOfPosts },
    { label: 'Qualification Required', value: post.qualificationRequired },
    { label: 'Age Limit', value: post.ageLimit },
    { label: 'Application Fee', value: post.applicationFee },
    {
      label: 'Application Start Date',
      value: post.startDate ? formatDate(post.startDate) : 'To be announced',
    },
    {
      label: 'Last Date to Apply',
      value: (
        <span>
          <span className="font-bold">{formatDate(post.lastDate)}</span>
          {post.lastDate && (
            <span className={`ml-2 text-sm ${deadline.color}`}>({deadline.label})</span>
          )}
        </span>
      ),
    },
  ];

  return (
    <div className="my-6 rounded-xl border border-blue-100 overflow-hidden shadow-sm">
      {/* Table header */}
      <div className="bg-brand-primary px-5 py-3">
        <h2 className="text-white font-bold text-sm uppercase tracking-wider">
          📋 Key Information at a Glance
        </h2>
      </div>

      {/* Table rows */}
      <div className="divide-y divide-gray-50">
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`flex flex-col sm:flex-row ${i % 2 === 0 ? 'bg-blue-50/40' : 'bg-white'}`}
          >
            <div className="sm:w-48 shrink-0 px-5 py-3 font-semibold text-gray-700 text-sm border-b sm:border-b-0 sm:border-r border-gray-100">
              {row.label}
            </div>
            <div className="flex-1 px-5 py-3 text-gray-800 text-sm">{row.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
