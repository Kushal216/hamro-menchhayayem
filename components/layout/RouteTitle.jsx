'use client';
import Link from 'next/link';
import { IoArrowBackSharp } from 'react-icons/io5';

const RouteTitle = ({ title }) => {
  return (
    <div className="flex items-center gap-3 px-4 py-3 mt-4 mx-2 bg-app-bg rounded-r-lg">
      <Link
        href="/"
        className="flex items-center justify-center w-9 h-9 rounded-full bg-surface shadow hover:bg-app-bg transition-colors shrink-0"
        aria-label="घर फर्कनुहोस्"
      >
        <IoArrowBackSharp className="text-alert-orange text-lg" />
      </Link>
      <h1 className="font-bold text-xl md:text-2xl text-text-primary truncate">{title}</h1>
    </div>
  );
};

export default RouteTitle;
