import Link from 'next/link';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/constants';
import SearchBar from '../ui/SearchBar';

export default function Header() {
  return (
    <header className="bg-brand-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-brand-accent rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-inner">
              YC
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl tracking-tight">{SITE_NAME}</span>
              <p className="text-xs text-blue-200 leading-none">{SITE_TAGLINE}</p>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <SearchBar />
          </div>

        </div>
      </div>
    </header>
  );
}
