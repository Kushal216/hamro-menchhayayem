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
};

const BackButton = ({ gallery }) => {
  const paths = usePathname().split('/');
  return (
    <Link
      href={`/${paths[1]}${gallery ? `/${paths[2]}` : ''}`}
      className="inline-flex min-h-8 w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-medium leading-5 text-[#00796B] shadow-sm transition-colors hover:bg-[#E7F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
    >
      <IoArrowBackSharp aria-hidden="true" className="text-base" />
      {gallery ? 'फर्कनुहोस' : Routes[paths[1]]}
    </Link>
  );
};

export default BackButton;
