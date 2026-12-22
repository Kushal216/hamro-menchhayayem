'use client';

import Container from '@/components/layout/Container';
import { DirectoryPageSkeleton } from '@/components/layout/PageSkeletons';
import DirectoryCard from '@/components/ui/DirectoryCard';
import { itemsQueryOptions } from '@/lib/queries';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { IoArrowBackSharp } from 'react-icons/io5';

const pageConfig = {
  places: {
    apiRoute: 'places',
    title: 'पर्यटकीय स्थलहरू',
    description:
      'मेन्छयायेम गाउँपालिकाका प्रमुख प्राकृतिक, धार्मिक तथा रमणीय गन्तव्यहरूको परिचय।',
    error: 'Failed to load places.',
    empty: 'अहिले कुनै पर्यटकिय स्थल छैन।',
    ariaLabel: 'पर्यटकीय स्थलहरूको सूची',
    columns: 'md:grid-cols-2',
  },
  cultures: {
    apiRoute: 'cultures',
    title: 'सांस्कृतिक पहिचान',
    description:
      'मेन्छयायेमको मौलिक परम्परा, लोकनृत्य, बाजागाजा र सांस्कृतिक सम्पदाहरूको झलक।',
    error: 'Failed to load cultures.',
    empty: 'अहिले कुनै संस्कृति डेटा छैन।',
    ariaLabel: 'सांस्कृतिक पहिचानहरूको सूची',
    columns: 'md:grid-cols-2 lg:grid-cols-3',
    imageAspectClass: 'aspect-[4/3]',
  },
  schools: {
    apiRoute: 'schools',
    title: 'विद्यालयहरू',
    description:
      'मेन्छयायेम गाउँपालिका भित्रका सामुदायिक तथा शैक्षिक संस्थाहरूको विवरण।',
    error: 'Failed to load schools.',
    empty: 'अहिले कुनै शिक्षण संस्था छैन।',
    ariaLabel: 'विद्यालयहरूको सूची',
    columns: 'md:grid-cols-2',
  },
  articles: {
    apiRoute: 'literature',
    title: 'लेखहरू',
    description:
      'मेन्छयायेमका स्थानीय स्रष्टा, कवि तथा लेखकहरूका सिर्जनात्मक लेखहरूको संग्रह।',
    error: 'Failed to load articles.',
    empty: 'अहिले कुनै साहित्य छैन।',
    ariaLabel: 'साहित्यिक रचनाहरूको सूची',
    columns: 'md:grid-cols-2 lg:grid-cols-3',
    imageAspectClass: 'aspect-[4/3]',
  },
};

export default function DirectoryPageClient({ page }) {
  const config = pageConfig[page];
  const query = useQuery(itemsQueryOptions(config.apiRoute));
  const data = query.data?.data;

  if (query.isPending) {
    return <DirectoryPageSkeleton columns={config.columns} />;
  }

  return (
    <Container as="main" className="flex flex-col gap-6 md:gap-8">
      <header className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="पछाडि जानुहोस्"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface text-text-primary shadow-sm transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:hidden"
          >
            <IoArrowBackSharp aria-hidden="true" />
          </Link>
          <h1 className="text-[28px] font-bold leading-9.5 text-text-primary">
            {config.title}
          </h1>
        </div>
        <p className="max-w-prose text-sm leading-5 text-text-secondary md:text-base md:leading-6.5">
          {config.description}
        </p>
      </header>

      {query.isError && !query.data ? (
        <div role="alert" className="py-10 text-center text-text-secondary">
          <p>{config.error}</p>
          <button
            type="button"
            onClick={() => query.refetch()}
            className="mt-3 rounded-md bg-brand-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
          >
            पुनः प्रयास गर्नुहोस्
          </button>
        </div>
      ) : !data || data.length === 0 ? (
        <p className="py-10 text-center text-text-meta">{config.empty}</p>
      ) : (
        <section
          aria-label={config.ariaLabel}
          className={`grid grid-cols-1 items-stretch gap-6 ${config.columns}`}
        >
          {data.map((item) => (
            <DirectoryCard
              key={item._id}
              href={`/${page}/${item._id}`}
              image={item.coverImage || '/images/fallback-image.jpg'}
              imageAspectClass={config.imageAspectClass}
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
      )}
    </Container>
  );
}
