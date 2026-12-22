'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  MdCelebration,
  MdClose,
  MdDashboard,
  MdGroups,
  MdHistory,
  MdHome,
  MdMenu,
  MdMenuBook,
  MdNotifications,
  MdPlace,
  MdSchool,
  MdPeopleAlt,
  MdSettings,
} from 'react-icons/md';
import AdminThemeToggle from './AdminThemeToggle';
import LogoutButton from './LogoutButton';

const navigationGroups = [
  {
    label: 'Overview',
    links: [{ label: 'Dashboard', href: '/admin', icon: MdDashboard }],
  },
  {
    label: 'Content management',
    links: [
      { label: 'Homepage content', href: '/admin/homepage', icon: MdHome },
      { label: 'Tourist sites', href: '/admin/places', icon: MdPlace },
      { label: 'Culture', href: '/admin/cultures', icon: MdCelebration },
      { label: 'Schools', href: '/admin/schools', icon: MdSchool },
      { label: 'Representatives', href: '/admin/people', icon: MdGroups },
      { label: 'Literature', href: '/admin/literature', icon: MdMenuBook },
      { label: 'Notices', href: '/admin/notices', icon: MdNotifications },
      { label: 'Site content', href: '/admin/site-content', icon: MdSettings },
    ],
  },
  {
    label: 'Administration',
    links: [
      { label: 'Users', href: '/admin/users', icon: MdPeopleAlt },
      { label: 'Activity logs', href: '/admin/logs', icon: MdHistory },
    ],
  },
];

export default function AdminShell({ children, userName }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-app-bg">
      <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between bg-brand-teal px-4 text-white shadow-sm md:left-64 md:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={sidebarOpen}
            aria-controls="admin-sidebar"
            onClick={() => setSidebarOpen((open) => !open)}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:hidden"
          >
            {sidebarOpen ? (
              <MdClose aria-hidden="true" className="text-2xl" />
            ) : (
              <MdMenu aria-hidden="true" className="text-2xl" />
            )}
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold sm:text-base">
              Admin dashboard
            </p>
            <p className="hidden text-xs text-white/75 sm:block">
              Hamro Menchhayayem
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <AdminThemeToggle inverse />
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium">{userName}</p>
            <p className="text-xs text-white/75">Administrator</p>
          </div>
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-white/15 text-sm font-semibold"
          >
            {userName.slice(0, 1)}
          </span>
          <Link
            href="/"
            className="hidden rounded-lg border border-white/30 px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange sm:inline-flex"
          >
            View site
          </Link>
        </div>
      </header>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeSidebar}
          className="fixed inset-x-0 bottom-0 top-16 z-20 bg-text-primary/40 md:hidden"
        />
      )}

      <aside
        id="admin-sidebar"
        className={`fixed bottom-0 left-0 top-16 z-20 flex w-64 flex-col border-r border-border-subtle bg-sidebar-bg transition-transform duration-200 ease-out md:top-0 md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Link
          href="/admin"
          onClick={closeSidebar}
          className="hidden h-16 items-center gap-3 border-b border-border-subtle px-5 md:flex"
        >
          <Image
            src="/images/logo.webp"
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full object-cover"
            priority
          />
          <span className="font-semibold leading-tight text-text-primary">
            Hamro Menchhayayem
            <span className="mt-0.5 block text-xs font-normal text-text-meta">
              Admin workspace
            </span>
          </span>
        </Link>

        <nav
          aria-label="Admin navigation"
          className="scrollbar-hidden flex-1 space-y-6 overflow-y-auto px-3 py-5"
        >
          {navigationGroups.map((group) => (
            <section key={group.label}>
              <h2 className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-text-meta">
                {group.label}
              </h2>
              <ul className="space-y-1">
                {group.links.map(({ label, href, icon: Icon }) => {
                  const active =
                    href === '/admin'
                      ? pathname === href
                      : pathname === href || pathname.startsWith(`${href}/`);

                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? 'page' : undefined}
                        onClick={closeSidebar}
                        className={`flex min-h-11 items-center gap-3 rounded-md border-l-4 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange ${
                          active
                            ? 'border-alert-orange bg-brand-teal-tint text-brand-accent'
                            : 'border-transparent text-text-secondary hover:bg-surface hover:text-text-primary'
                        }`}
                      >
                        <Icon aria-hidden="true" className="shrink-0 text-xl" />
                        <span>{label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>

        <div className="border-t border-border-subtle p-3">
          <div className="mb-3 flex items-center gap-3 rounded-lg bg-surface px-3 py-3 md:hidden">
            <Image
              src="/images/logo.webp"
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-text-primary">
                {userName}
              </p>
              <p className="text-xs text-text-meta">Administrator</p>
            </div>
          </div>
          <LogoutButton className="w-full justify-center" />
        </div>
      </aside>

      <main
        id="main-content"
        className="min-h-screen pt-16 md:pl-64"
      >
        <div className="mx-auto min-h-[calc(100vh-4rem)] w-full max-w-screen-2xl p-4 sm:p-6 lg:p-8">
          {children}
        </div>
        <footer className="border-t border-border-subtle px-4 py-4 text-center text-xs text-text-meta sm:px-6 md:ml-0 lg:px-8">
          Hamro Menchhayayem · Admin workspace
        </footer>
      </main>
    </div>
  );
}
