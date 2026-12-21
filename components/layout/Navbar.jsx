'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MdCalendarToday, MdDarkMode, MdNotifications } from 'react-icons/md';
import logo from '@/public/images/logo.webp';
import MobileMenuButton from './MobileMenuButton';
import getMiti from '@/utils/nepaliDate.js';

export default function Navbar({ isMenuOpen, toggleMenu }) {
  const today = getMiti();

  return (
    <div className="flex h-16 items-center justify-between gap-2 bg-[#00796B] px-3 text-white shadow-sm sm:gap-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
        <MobileMenuButton isOpen={isMenuOpen} toggleMenu={toggleMenu} />
        <Link href="/" className="flex min-w-0 items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">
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
        <div className="flex items-center gap-1 rounded bg-[#005047]/60 px-2 py-1 text-xs tabular-nums md:hidden">
          <MdCalendarToday aria-hidden="true" className="shrink-0 text-sm" />
          <span className="whitespace-nowrap">{today.getString()}</span>
        </div>
        <div className="hidden items-center gap-2 rounded bg-[#005047]/60 px-3 py-1.5 text-sm tabular-nums md:flex">
          <MdCalendarToday aria-hidden="true" className="shrink-0 text-base" />
          <span className="whitespace-nowrap">{today.getString()} - {today.baar}</span>
        </div>
        <Link
          href="/suchanaharu"
          aria-label="सूचनाहरू"
          className="relative inline-flex size-8 items-center justify-center rounded-full text-white transition-colors hover:bg-[#005047] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:size-10"
        >
          <MdNotifications aria-hidden="true" className="text-xl sm:text-2xl" />
          <span aria-hidden="true" className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[#F97316] sm:right-2 sm:top-2" />
        </Link>
        <button
          type="button"
          aria-label="डार्क मोड"
          className="inline-flex size-8 items-center justify-center rounded-full text-white transition-colors hover:bg-[#005047] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:size-10"
        >
          <MdDarkMode aria-hidden="true" className="text-xl sm:text-2xl" />
        </button>
      </div>
    </div>
  );
}
