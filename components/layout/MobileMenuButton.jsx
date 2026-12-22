'use client';

import { MdClose, MdMenu } from 'react-icons/md';

export default function MobileMenuButton({ isOpen, toggleMenu }) {
  const Icon = isOpen ? MdClose : MdMenu;

  return (
    <button
      type="button"
      onClick={toggleMenu}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded bg-brand-teal text-white transition-colors hover:bg-brand-teal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange lg:hidden"
      aria-label={isOpen ? 'मेनु बन्द गर्नुहोस्' : 'मेनु खोल्नुहोस्'}
      aria-expanded={isOpen}
      aria-controls="sidebar-nav"
    >
      <Icon aria-hidden="true" className="text-xl" />
    </button>
  );
}
