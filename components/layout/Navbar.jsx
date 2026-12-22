'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { MdCalendarToday, MdDarkMode, MdLightMode } from 'react-icons/md';
import logo from '@/public/images/logo.webp';
import MobileMenuButton from './MobileMenuButton';
import getMiti from '@/utils/nepaliDate.js';

const subscribeToMount = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Navbar({ isMenuOpen, toggleMenu }) {
  const today = getMiti();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getClientSnapshot,
    getServerSnapshot
  );
  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <div className="flex h-16 items-center justify-between gap-2 bg-brand-teal px-3 text-white shadow-sm sm:gap-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
        <MobileMenuButton isOpen={isMenuOpen} toggleMenu={toggleMenu} />
        <Link href="/" className="flex min-w-0 items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange">
          <Image
            src={logo}
            alt="मेन्छयायेम गाउँपालिका लोगो"
            width={40}
            height={40}
            className="size-8 shrink-0 rounded-full object-cover sm:size-10"
            priority
          />
          <span className="whitespace-nowrap text-[15px] font-semibold leading-tight sm:text-lg">हाम्रो मेन्छयायेम</span>
        </Link>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-4">
        <div className="flex items-center gap-1 rounded bg-brand-teal-hover/60 px-2 py-1 text-xs tabular-nums md:hidden">
          <MdCalendarToday aria-hidden="true" className="shrink-0 text-sm" />
          <span className="whitespace-nowrap">{today.getString()}</span>
        </div>
        <div className="hidden items-center gap-2 rounded bg-brand-teal-hover/60 px-3 py-1.5 text-sm tabular-nums md:flex">
          <MdCalendarToday aria-hidden="true" className="shrink-0 text-base" />
          <span className="whitespace-nowrap">{today.getString()} - {today.baar}</span>
        </div>
        <button
          type="button"
          aria-label={isDark ? 'लाइट मोड' : 'डार्क मोड'}
          aria-pressed={isDark}
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="inline-flex size-8 items-center justify-center rounded-full text-white transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange sm:size-10"
        >
          {isDark ? (
            <MdLightMode aria-hidden="true" className="text-xl sm:text-2xl" />
          ) : (
            <MdDarkMode aria-hidden="true" className="text-xl sm:text-2xl" />
          )}
        </button>
      </div>
    </div>
  );
}
