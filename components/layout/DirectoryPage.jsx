import Container from '@/components/layout/Container';
import DirectoryListingClient from '@/components/layout/DirectoryListingClient';
import PrefetchedQuery from '@/components/layout/PrefetchedQuery';
import { itemsQueryOptions } from '@/lib/queries';
import Link from 'next/link';
import { IoArrowBackSharp } from 'react-icons/io5';

const pageConfig = {
  places: {
    apiRoute: 'places',
    title: 'पर्यटकीय स्थलहरू',
    description:
      'मेन्छयायेम गाउँपालिकाका प्रमुख प्राकृतिक, धार्मिक तथा रमणीय गन्तव्यहरूको परिचय।',
    errorMessage: 'Failed to load places.',
    emptyMessage: 'अहिले कुनै पर्यटकिय स्थल छैन।',
    ariaLabel: 'पर्यटकीय स्थलहरूको सूची',
    columns: 'md:grid-cols-2',
  },
  cultures: {
    apiRoute: 'cultures',
    title: 'सांस्कृतिक पहिचान',
    description:
      'मेन्छयायेमको मौलिक परम्परा, लोकनृत्य, बाजागाजा र सांस्कृतिक सम्पदाहरूको झलक।',
    errorMessage: 'Failed to load cultures.',
    emptyMessage: 'अहिले कुनै संस्कृति डेटा छैन।',
    ariaLabel: 'सांस्कृतिक पहिचानहरूको सूची',
    columns: 'md:grid-cols-2 lg:grid-cols-3',
    imageAspectClass: 'aspect-[4/3]',
  },
  schools: {
    apiRoute: 'schools',
    title: 'विद्यालयहरू',
    description:
      'मेन्छयायेम गाउँपालिका भित्रका सामुदायिक तथा शैक्षिक संस्थाहरूको विवरण।',
    errorMessage: 'Failed to load schools.',
    emptyMessage: 'अहिले कुनै शिक्षण संस्था छैन।',
    ariaLabel: 'विद्यालयहरूको सूची',
    columns: 'md:grid-cols-2',
  },
  articles: {
    apiRoute: 'literature',
    title: 'लेखहरू',
    description:
      'मेन्छयायेमका स्थानीय स्रष्टा, कवि तथा लेखकहरूका सिर्जनात्मक लेखहरूको संग्रह।',
    errorMessage: 'Failed to load articles.',
    emptyMessage: 'अहिले कुनै साहित्य छैन।',
    ariaLabel: 'साहित्यिक रचनाहरूको सूची',
    columns: 'md:grid-cols-2 lg:grid-cols-3',
    imageAspectClass: 'aspect-[4/3]',
  },
};

export default function DirectoryPage({ page }) {
  const config = pageConfig[page];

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
          <h1 className="text-[28px] font-bold leading-[38px] text-text-primary">
            {config.title}
          </h1>
        </div>
        <p className="max-w-prose text-sm leading-5 text-text-secondary md:text-base md:leading-[26px]">
          {config.description}
        </p>
      </header>

      <PrefetchedQuery queryOptions={itemsQueryOptions(config.apiRoute)}>
        <DirectoryListingClient
          page={page}
          apiRoute={config.apiRoute}
          errorMessage={config.errorMessage}
          emptyMessage={config.emptyMessage}
          ariaLabel={config.ariaLabel}
          columns={config.columns}
          imageAspectClass={config.imageAspectClass}
        />
      </PrefetchedQuery>
    </Container>
  );
}
