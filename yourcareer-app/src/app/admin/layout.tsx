'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_NAME } from '@/lib/constants';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: '📊' },
  { label: 'All Posts', href: '/admin/posts', icon: '📝' },
  { label: 'New Post', href: '/admin/posts/new', icon: '➕' },
  { label: 'Review Queue', href: '/admin/review', icon: '🔍' },
  { label: 'Categories', href: '/admin/categories', icon: '📁' },
  { label: 'States', href: '/admin/states', icon: '🗺️' },
  { label: 'Users', href: '/admin/users', icon: '👥' },
  { label: 'Settings', href: '/admin/settings', icon: '⚙️' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-gray-100 shadow-sm flex flex-col shrink-0">
        {/* Logo */}
        <div className="px-5 py-4 border-b border-gray-100">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
              YC
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">{SITE_NAME}</p>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`admin-sidebar-link ${isActive ? 'active' : ''}`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-gray-100">
          <div className="flex items-center gap-2 px-3 py-2">
            <div className="w-7 h-7 bg-brand-accent rounded-full flex items-center justify-center text-white text-xs font-bold">
              A
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700">Admin User</p>
              <p className="text-xs text-gray-400">admin</p>
            </div>
          </div>
          <Link
            href="/"
            className="admin-sidebar-link mt-1 text-gray-400 hover:text-gray-600"
          >
            ← View Site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold text-gray-900">
              {NAV_ITEMS.find((n) =>
                n.href === '/admin' ? pathname === '/admin' : pathname.startsWith(n.href)
              )?.label ?? 'Admin'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/posts/new"
              className="bg-brand-primary hover:bg-brand-primary/90 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              + New Post
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
