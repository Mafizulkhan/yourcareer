import { ImportantLink } from '@/types';

interface ImportantLinksProps {
  links: ImportantLink[];
}

const linkConfig: Record<string, { bg: string; icon: string }> = {
  'Apply Online': { bg: 'bg-brand-primary hover:bg-brand-primary/90', icon: '🖊️' },
  'Notification PDF': { bg: 'bg-red-600 hover:bg-red-700', icon: '📄' },
  'Official Website': { bg: 'bg-gray-700 hover:bg-gray-800', icon: '🌐' },
  'Result Link': { bg: 'bg-green-600 hover:bg-green-700', icon: '✅' },
  'Admit Card Link': { bg: 'bg-amber-600 hover:bg-amber-700', icon: '🪪' },
};

export default function ImportantLinks({ links }: ImportantLinksProps) {
  if (!links || links.length === 0) return null;

  return (
    <div className="my-6 rounded-xl border border-gray-100 overflow-hidden shadow-sm">
      <div className="bg-gray-800 px-5 py-3">
        <h2 className="text-white font-bold text-sm uppercase tracking-wider">
          🔗 Important Links
        </h2>
      </div>
      <div className="p-4 flex flex-wrap gap-3">
        {links.map((link) => {
          const config = linkConfig[link.label] ?? {
            bg: 'bg-blue-600 hover:bg-blue-700',
            icon: '🔗',
          };
          return link.isActive ? (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 ${config.bg} text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors shadow-sm`}
            >
              <span>{config.icon}</span>
              {link.label}
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          ) : (
            <span
              key={link.id}
              className="inline-flex items-center gap-2 bg-gray-200 text-gray-500 font-semibold text-sm px-5 py-2.5 rounded-lg cursor-not-allowed"
            >
              {link.label} (Coming Soon)
            </span>
          );
        })}
      </div>
    </div>
  );
}
