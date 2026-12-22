import DirectoryCard from '@/components/ui/DirectoryCard';
import Container from '@/components/layout/Container';
import fetchData from '@/lib/fetchItem';
import Link from 'next/link';
import { IoArrowBackSharp } from 'react-icons/io5';

const pageTitle = 'पर्यटकीय स्थलहरू';
const pageDescription =
  'मेन्छयायेम गाउँपालिकाका प्रमुख प्राकृतिक, धार्मिक तथा रमणीय गन्तव्यहरूको परिचय।';

async function TourismPage() {
  const res = await fetchData('places');
  const data = res?.data;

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
            {pageTitle}
          </h1>
        </div>
        <p className="max-w-prose text-sm leading-5 text-text-secondary md:text-base md:leading-[26px]">
          {pageDescription}
        </p>
      </header>

      {!res ? (
        <p className="py-10 text-center">Failed to load places.</p>
      ) : !data || data.length === 0 ? (
        <p className="py-10 text-center text-text-meta">
          अहिले कुनै पर्यटकिय स्थल छैन।
        </p>
      ) : (
        <section
          aria-label="पर्यटकीय स्थलहरूको सूची"
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2"
        >
          {data.map((item) => (
            <DirectoryCard
              href={`/places/${item._id}`}
              key={item._id}
              image={item.coverImage || '/images/fallback-image.jpg'}
              title={item.title}
              locationUrl={item.location}
              description={item.description}
            />
          ))}
        </section>
      )}
    </Container>
  );
}
export default TourismPage;
export const revalidate = 3600;
