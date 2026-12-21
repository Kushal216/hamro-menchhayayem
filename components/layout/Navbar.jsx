'use client';

import Link from 'next/link';
import Image from 'next/image';
import logo from '@/public/images/logo.webp';
import MobileMenuButton from './MobileMenuButton';
import getMiti from '@/utils/nepaliDate.js';

export default function Navbar({ isMenuOpen, showMenu, closeMenu, toggleMenu }) {
  const today = getMiti();

  return (
    <div className="flex h-16 items-center justify-between gap-3 bg-[#00796B] px-3 text-white shadow-sm sm:px-5 lg:px-6">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="lg:hidden">
          <MobileMenuButton isOpen={isMenuOpen} showMenu={showMenu} closeMenu={closeMenu} toggleMenu={toggleMenu} />
        </div>
        <Link href="/" className="flex min-w-0 items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">
          <Image src={logo} alt="" width={40} height={40} className="size-9 shrink-0 rounded-full object-contain sm:size-10" priority />
          <span className="truncate text-lg font-bold sm:text-xl lg:text-2xl">हाम्रो मेन्च्यायेम</span>
        </Link>
        <span className="hidden border-l border-white/30 pl-3 text-sm text-white/85 xl:inline">सामुदायिक तथा पालिका पोर्टल</span>
      </div>
      <div className="shrink-0 text-right text-xs sm:text-sm">
        <div className="font-semibold">{today.getString()}</div>
        <div className="text-white/85">{today.baar}</div>
      </div>
    </div>
  );
}
