import Container from '@/components/layout/Container';
import DirectoryCard from '@/components/ui/DirectoryCard';
import fetchData from '@/lib/fetchItem';
import Link from 'next/link';
import { IoArrowBackSharp } from 'react-icons/io5';

const pageTitle = 'लेखहरू';
const pageDescription =
  'मेन्छयायेमका स्थानीय स्रष्टा, कवि तथा लेखकहरूका सिर्जनात्मक लेखहरूको संग्रह।';

export default async function ArticlesPage() {
  const res = await fetchData('literature');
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
        <p className="py-10 text-center">Failed to load articles.</p>
      ) : !data || data.length === 0 ? (
        <p className="py-10 text-center text-text-meta">
          अहिले कुनै साहित्य छैन।
        </p>
      ) : (
        <section
          aria-label="साहित्यिक रचनाहरूको सूची"
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {data.map((item) => (
            <DirectoryCard
              key={item._id}
              href={`/articles/${item._id}`}
              image={item.coverImage || '/images/fallback-image.jpg'}
              imageAspectClass="aspect-[4/3]"
              title={item.title}
              subtitle={item.author}
              description={item.description}
            />
          ))}
        </section>
      )}
    </Container>
  );
}

export const revalidate = 3600;
