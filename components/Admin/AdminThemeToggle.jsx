'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { MdDarkMode, MdLightMode } from 'react-icons/md';

const subscribeToMount = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function AdminThemeToggle({ inverse = false, language = 'en' }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getClientSnapshot,
    getServerSnapshot
  );
  const isDark = mounted && resolvedTheme === 'dark';
  const label =
    language === 'ne'
      ? isDark
        ? 'लाइट मोडमा बदल्नुहोस्'
        : 'डार्क मोडमा बदल्नुहोस्'
      : isDark
        ? 'Switch to light mode'
        : 'Switch to dark mode';

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`inline-flex size-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange ${
        inverse
          ? 'text-white hover:bg-white/10'
          : 'text-text-secondary hover:bg-surface'
      }`}
    >
      {isDark ? (
        <MdLightMode aria-hidden="true" className="text-xl" />
      ) : (
        <MdDarkMode aria-hidden="true" className="text-xl" />
      )}
    </button>
  );
}
