'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IoArrowBackSharp } from 'react-icons/io5';

const Routes = {
  schools: 'विद्यलयाहरु',
  cultures: 'संस्कृतीहरु',
  places: 'स्थानहरु',
  literature: 'साहित्यहरु',
  articles: 'लेखहरू',
  notices: 'सूचनाहरू',
};

const BackButton = () => {
  const paths = usePathname().split('/');
  return (
    <Link
      href={`/${paths[1]}`}
      className="inline-flex min-h-8 w-fit items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-sm font-medium leading-5 text-brand-accent shadow-sm transition-colors hover:bg-brand-teal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
    >
      <IoArrowBackSharp aria-hidden="true" className="text-base" />
      {Routes[paths[1]]}
    </Link>
  );
};

export default BackButton;
