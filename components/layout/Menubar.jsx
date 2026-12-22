'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MdAccountBalance, MdCall, MdHome, MdInfo, MdLandscape, MdMenuBook, MdNotifications, MdSchool, MdTempleHindu } from 'react-icons/md';

const links = [
  { href: '/', label: 'गृहपृष्ठ', Icon: MdHome },
  { href: '/notices', label: 'सूचनाहरू', Icon: MdNotifications },
  { href: '/places', label: 'पर्यटकीय स्थलहरू', Icon: MdLandscape },
  { href: '/cultures', label: 'सांस्कृतिक पहिचान', Icon: MdTempleHindu },
  { href: '/schools', label: 'विद्यालयहरू', Icon: MdSchool },
  { href: '/articles', label: 'लेखहरू', Icon: MdMenuBook },
  { href: '/municipality', label: 'पालिका विवरण', Icon: MdAccountBalance },
  { href: '/about', label: 'हाम्रो बारेमा', Icon: MdInfo },
  { href: '/contact', label: 'सम्पर्क', Icon: MdCall },
];

export default function Menubar({ closeMenu }) {
  const pathname = usePathname();
  return (
    <nav aria-label="मुख्य मेनु" className="box-border min-w-fit bg-sidebar-bg text-[15px] text-text-primary">
      <ul className="flex flex-col gap-1 py-4">
        {links.map(({ href, label, Icon }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} onClick={closeMenu} aria-current={isActive ? 'page' : undefined} className={`flex w-full items-center gap-3 border-l-4 px-6 py-3 font-medium transition-colors hover:bg-surface/70 hover:text-brand-accent ${isActive ? 'border-alert-orange bg-surface font-semibold text-brand-accent' : 'border-transparent'}`}>
                <Icon aria-hidden="true" className={`shrink-0 text-lg ${isActive ? 'text-brand-accent' : 'text-text-meta'}`} />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
