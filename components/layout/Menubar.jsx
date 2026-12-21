'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MdAccountBalance, MdCall, MdCampaign, MdHome, MdInfo, MdLandscape, MdMenuBook, MdSchool, MdTempleHindu } from 'react-icons/md';

const links = [
  { href: '/', label: 'गृहपृष्ठ', Icon: MdHome },
  { href: '/places', label: 'पर्यटकीय स्थलहरू', Icon: MdLandscape },
  { href: '/cultures', label: 'सांस्कृतिक पहिचान', Icon: MdTempleHindu },
  { href: '/schools', label: 'विद्यालयहरू', Icon: MdSchool },
  { href: '/literature', label: 'लेखहरू', Icon: MdMenuBook },
  { href: '/suchanaharu', label: 'सूचनाहरू', Icon: MdCampaign },
  { href: '/municipality', label: 'पालिका विवरण', Icon: MdAccountBalance },
  { href: '/about', label: 'हाम्रो बारेमा', Icon: MdInfo },
  { href: '/contact', label: 'सम्पर्क', Icon: MdCall },
];

export default function Menubar({ closeMenu }) {
  const pathname = usePathname();
  return (
    <nav className="box-border min-w-fit rounded-b-xl bg-white text-base shadow-xl lg:h-[calc(100vh-4rem)] lg:rounded-none lg:bg-[#E5E7EB] lg:shadow-none">
      <ul className="flex flex-col gap-1 px-2 py-3 lg:px-0 lg:py-4">
        {links.map(({ href, label, Icon }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link href={href} onClick={closeMenu} aria-current={isActive ? 'page' : undefined} className={`flex w-full items-center gap-3 border-l-4 px-4 py-3 text-[#111827] transition-colors hover:bg-white/70 hover:text-[#00796B] ${isActive ? 'border-[#F97316] bg-white/70 font-bold text-[#00796B]' : 'border-transparent'}`}>
                <Icon aria-hidden="true" className="shrink-0 text-xl text-[#4B5563]" />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
