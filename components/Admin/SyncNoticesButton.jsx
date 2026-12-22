'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { MdSync } from 'react-icons/md';
import { invalidateItemQueries } from '@/lib/queries';

export default function SyncNoticesButton() {
  const [syncing, setSyncing] = useState(false);
  const queryClient = useQueryClient();
  const router = useRouter();

  const handleSync = async () => {
    setSyncing(true);
    try {
      const response = await fetch('/api/v1/cron/notices', { method: 'POST' });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Notice sync failed.');
      }
      toast.success(`Sync complete. Added ${result.data?.created ?? 0} new notice(s).`);
      await invalidateItemQueries(queryClient, 'notices');
      router.refresh();
    } catch (error) {
      toast.error(error.message || 'Notice sync failed.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-border-subtle bg-surface p-4 shadow-sm">
      <div className="min-w-0 flex-1">
        <p className="font-medium text-text-primary">Facebook notice sync</p>
        <p className="mt-1 text-sm text-text-secondary">
          Fetches recent Facebook posts and stores only new notices. Existing notices are not overwritten.
        </p>
      </div>
      <button
        type="button"
        onClick={handleSync}
        disabled={syncing}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60"
      >
        <MdSync aria-hidden="true" className={syncing ? 'animate-spin' : ''} />
        {syncing ? 'Syncing…' : 'Sync now'}
      </button>
    </div>
  );
}
