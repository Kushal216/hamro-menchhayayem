import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import validateJWT from '@/lib/middlewares/validateJWT';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import {
  MdCelebration,
  MdArrowForward,
  MdGroups,
  MdMenuBook,
  MdNotifications,
  MdPlace,
  MdSchool,
  MdSettings,
} from 'react-icons/md';

const sections = [
  {
    title: 'Tourist Sites',
    description: 'Destinations, photos, and location details',
    route: 'places',
    icon: MdPlace,
    tone: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  {
    title: 'Culture',
    description: 'Traditions, customs, and heritage',
    route: 'cultures',
    icon: MdCelebration,
    tone: 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
  },
  {
    title: 'Schools',
    description: 'Schools and contact details',
    route: 'schools',
    icon: MdSchool,
    tone: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  {
    title: 'Representatives',
    description: 'Profiles and public contact details',
    route: 'people',
    icon: MdGroups,
    tone: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  {
    title: 'Literature',
    description: 'Stories, poems, and articles',
    route: 'literature',
    icon: MdMenuBook,
    tone: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
  {
    title: 'Notices',
    description: 'Public notices synced from Facebook or added manually',
    route: 'notices',
    icon: MdNotifications,
    tone: 'bg-orange-500/10 text-orange-700 dark:text-orange-300',
  },
  {
    title: 'Site content',
    description: 'Homepage, About, municipality, and contact information',
    route: 'site-content',
    icon: MdSettings,
    tone: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  },
];

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  const tokenPayload = token ? validateJWT(token) : null;

  if (!tokenPayload || tokenPayload.role !== 'admin') {
    redirect('/login');
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="ADMINISTRATOR WORKSPACE"
        title={`Welcome, ${tokenPayload.name || 'Administrator'}`}
        description="Manage Hamro Menchhayayem website content from here."
      />

      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
            CONTENT
          </p>
          <h2 className="mt-1 text-xl font-bold text-text-primary">
            Management areas
          </h2>
        </div>
        <span className="hidden text-sm text-text-meta sm:block">
          {sections.length} areas
        </span>
      </div>

      <section
        aria-label="Content management areas"
        className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 2xl:grid-cols-3"
      >
        {sections.map(({ title, description, route, icon: Icon, tone }) => (
          <Link
            href={`/admin/${route}`}
            key={route}
            className="group flex h-fit items-start gap-4 rounded-xl border border-border-subtle bg-surface p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
          >
            <span
              className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${tone}`}
            >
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
