'use client';

import createLog from '@/lib/createLog';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

const LogoutButton = ({ className = '' }) => {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      await createLog('logout');
      const res = await fetch('/api/v1/auth', {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Could not log out.');
      }

      toast.success('You have been logged out.');
      router.replace('/login');
    } catch (error) {
      toast.error(error.message || 'There was a problem logging out.');
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <button
      type="button"
      disabled={loggingOut}
      onClick={logout}
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-subtle px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-red-950/30 dark:hover:text-red-300 ${className}`}
    >
      <span aria-hidden="true">↪</span>
      {loggingOut ? 'Logging out…' : 'Log out'}
    </button>
  );
};

export default LogoutButton;
