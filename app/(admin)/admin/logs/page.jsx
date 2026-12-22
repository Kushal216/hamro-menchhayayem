import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import fetchData from '@/lib/fetchItem';
import { cookies } from 'next/headers';
import { MdAddCircleOutline, MdHistory, MdLogin, MdLogout, MdModeEdit, MdRemoveCircleOutline } from 'react-icons/md';

const activityDetails = {
  create: {
    label: 'a content item',
    description: 'created',
    icon: MdAddCircleOutline,
    tone: 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  update: {
    label: 'a content item',
    description: 'updated',
    icon: MdModeEdit,
    tone: 'border-sky-500 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  delete: {
    label: 'a content item',
    description: 'deleted',
    icon: MdRemoveCircleOutline,
    tone: 'border-red-500 bg-red-500/10 text-red-700 dark:text-red-300',
  },
  login: {
    label: '',
    description: 'logged in',
    icon: MdLogin,
    tone: 'border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  },
  logout: {
    label: '',
    description: 'logged out',
    icon: MdLogout,
    tone: 'border-amber-500 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
};

export default async function AdminLogsPage() {
  const token = (await cookies()).get('token')?.value;
  if (!token) {
    throw new Error('Authentication is required to fetch activity logs.');
  }

  const response = await fetchData('logs', {
    headers: { cookie: `token=${token}` },
    revalidate: false,
  });
  const logs = Array.isArray(response?.data) ? [...response.data].reverse() : [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="Administration"
        title="Activity logs"
        description="Recent administrative changes and sign-in activity."
      />

      <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-sm">
        <header className="flex items-center justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-brand-teal-tint text-brand-accent">
              <MdHistory aria-hidden="true" className="text-xl" />
            </span>
            <div>
              <h2 className="font-semibold text-text-primary">Recent activity</h2>
              <p className="text-sm text-text-secondary">
                {logs.length} records
              </p>
            </div>
          </div>
          <span className="hidden rounded-full bg-brand-teal-tint px-3 py-1 text-xs font-medium text-brand-accent sm:inline-flex">
            Administration history
          </span>
        </header>

        {logs.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <MdHistory aria-hidden="true" className="mx-auto text-4xl text-text-meta" />
            <p className="mt-3 font-medium text-text-primary">
              No activity found
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              New administrative activity will appear here.
            </p>
          </div>
        ) : (
          <ol className="divide-y divide-border-subtle">
            {logs.map((log) => {
              const activity = activityDetails[log.activity] || {
                label: log.activity || 'activity',
                description: 'performed an action:',
                icon: MdHistory,
                tone: 'border-border-subtle bg-sidebar-bg text-text-secondary',
              };
              const Icon = activity.icon;
              const createdAt = new Date(log.createdAt);

              return (
                <li
                  key={log._id}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6"
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full border-l-4 ${activity.tone}`}
                  >
                    <Icon aria-hidden="true" className="text-xl" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-6 text-text-primary">
                      <span className="font-semibold">
                        {log.user?.name || 'Unknown user'}
                      </span>{' '}
                      {activity.description}{' '}
                      {activity.label && (
                        <span className="font-medium">{activity.label}</span>
                      )}
                      {log.item && (
                        <>
                          {' '}
                          · {log.item.type || 'item'}{' '}
                          <span className="break-all font-medium text-brand-accent">
                            {log.item.id}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                  <time
                    dateTime={createdAt.toISOString()}
                    className="shrink-0 text-xs text-text-meta sm:text-right"
                  >
                    {createdAt.toLocaleString('en-US', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </time>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}
