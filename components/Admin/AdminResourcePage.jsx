import Link from 'next/link';
import AdminPageHeader from './AdminPageHeader';
import ManageData from './ManageData';
import ToggleForm from './ToggleForm';
import SyncNoticesButton from './SyncNoticesButton';

const resourcePages = {
  places: {
    title: 'Tourist sites',
    description:
      'Manage details for the municipality’s natural, religious, and cultural destinations.',
    addLabel: 'Add a tourist site',
    singular: 'Tourist site',
  },
  cultures: {
    title: 'Cultural identity',
    description:
      'Manage local traditions, customs, art, and cultural heritage.',
    addLabel: 'Add a culture item',
    singular: 'Culture item',
  },
  schools: {
    title: 'Schools',
    description:
      'Manage profiles and contact details for community and educational institutions.',
    addLabel: 'Add a school',
    singular: 'School',
  },
  people: {
    title: 'Representatives',
    description:
      'Manage representative profiles and their public contact details.',
    addLabel: 'Add a representative',
    singular: 'Representative',
  },
  literature: {
    title: 'Literature',
    description:
      'Manage stories, poems, and creative work by local writers and artists.',
    addLabel: 'Add a literary work',
    singular: 'Literary work',
  },
  notices: {
    title: 'Notices',
    description:
      'Manage public notices. Facebook sync adds only new posts and does not overwrite existing notices.',
    addLabel: 'Add a notice',
    singular: 'Notice',
  },
  users: {
    title: 'Users',
    description:
      'Manage accounts and roles for users with administrative access.',
    addLabel: 'Add a user',
    singular: 'User',
  },
};

export default function AdminResourcePage({ route }) {
  const config = resourcePages[route];

  return (
    <div>
      <div className="mb-5">
        <Link
          href="/admin"
          className="inline-flex min-h-9 items-center gap-2 rounded-md text-sm font-medium text-text-secondary transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
        >
          <span aria-hidden="true">←</span>
          Back to dashboard
        </Link>
      </div>

      <AdminPageHeader
        eyebrow="Content management"
        title={config.title}
        description={config.description}
      />

      {route === 'notices' && <SyncNoticesButton />}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0 space-y-6">
          <ToggleForm key={route} title={config.addLabel} route={route} />
          <ManageData route={route} singular={config.singular} />
        </div>

        <aside className="rounded-xl border border-border-subtle bg-surface p-5 shadow-sm xl:sticky xl:top-24">
          <h2 className="font-semibold text-text-primary">Management tips</h2>
          <p className="mt-2 text-sm leading-6 text-text-secondary">
            Select “Edit” on an item to update it. Deleted items cannot be
            recovered.
          </p>
          <div className="mt-5 rounded-lg bg-brand-teal-tint p-4 text-sm leading-6 text-text-secondary">
            Review titles, descriptions, and images before saving because they
            appear on the public site.
          </div>
        </aside>
      </div>
    </div>
  );
}
