'use client';

import DirectoryCard from '@/components/ui/DirectoryCard';
import { itemsQueryOptions } from '@/lib/queries';
import { useQuery } from '@tanstack/react-query';

export default function DirectoryListingClient({
  page,
  apiRoute,
  errorMessage,
  emptyMessage,
  ariaLabel,
  columns,
  imageAspectClass,
}) {
  const query = useQuery(itemsQueryOptions(apiRoute));
  const data = query.data?.data;

  if (query.isPending) {
    return (
      <section
        role="status"
        aria-label="सूची लोड हुँदैछ"
        className={`grid grid-cols-1 items-stretch gap-6 ${columns}`}
      >
        <span className="sr-only">सूची लोड हुँदैछ</span>
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="h-64 animate-pulse rounded-md bg-sidebar-bg motion-reduce:animate-none"
          />
        ))}
      </section>
    );
  }

  if (query.isError && !query.data) {
    return (
      <div role="alert" className="py-10 text-center text-text-secondary">
        <p>{errorMessage}</p>
        <button
          type="button"
          onClick={() => query.refetch()}
          className="mt-3 rounded-md bg-brand-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
        >
          पुनः प्रयास गर्नुहोस्
        </button>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <p className="py-10 text-center text-text-meta">{emptyMessage}</p>;
  }

  return (
    <section
      aria-label={ariaLabel}
      className={`grid grid-cols-1 items-stretch gap-6 ${columns}`}
    >
      {data.map((item) => (
        <DirectoryCard
          key={item._id}
          href={`/${page}/${item._id}`}
          image={item.coverImage || '/images/fallback-image.jpg'}
          imageAspectClass={imageAspectClass}
          title={item.title}
          subtitle={page === 'articles' ? item.author : undefined}
          description={item.description}
          locationUrl={
            page === 'places' || page === 'schools' ? item.location : undefined
          }
          contactNo={page === 'schools' ? item.phoneNo : undefined}
        />
      ))}
    </section>
  );
}
