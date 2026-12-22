import Link from 'next/link';
import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import { MdArrowForward, MdContacts, MdHome, MdInfo, MdLocationCity } from 'react-icons/md';

const contentPages = [
  {
    key: 'home',
    title: 'Homepage',
    description: 'Edit hero slides and homepage feature cards.',
    icon: MdHome,
  },
  {
    key: 'about',
    title: 'About us',
    description: 'Edit the introduction and creator profiles.',
    icon: MdInfo,
  },
  {
    key: 'municipality',
    title: 'Municipality',
    description: 'Edit municipality information and ward details.',
    icon: MdLocationCity,
  },
  {
    key: 'contacts',
    title: 'Contact directory',
    description: 'Edit contact groups, representatives, and institutions.',
    icon: MdContacts,
  },
];

export default function SiteContentAdminPage() {
  return (
    <div>
      <AdminPageHeader
        eyebrow="SITE CONFIGURATION"
        title="Site content"
        description="Manage the public-facing content stored in the site database."
      />

      <section
        aria-label="Site content sections"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3"
      >
        {contentPages.map(({ key, title, description, icon: Icon }) => (
          <Link
            key={key}
            href={`/admin/site-content/${key}`}
            className="group flex items-start gap-4 rounded-xl border border-border-subtle bg-surface p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-teal-tint text-brand-accent">
              <Icon aria-hidden="true" className="text-2xl" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-3">
                <span className="font-semibold text-text-primary">{title}</span>
                <MdArrowForward
                  aria-hidden="true"
                  className="shrink-0 text-xl text-text-meta transition-transform group-hover:translate-x-1 group-hover:text-brand-accent"
                />
              </span>
              <span className="mt-1 block text-sm leading-5 text-text-secondary">
                {description}
              </span>
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}

export const dynamic = 'force-dynamic';
