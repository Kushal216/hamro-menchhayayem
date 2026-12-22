import Container from '@/components/layout/Container';
import Audio from '@/components/ui/Audio';
import MarkdownViewer from '@/components/layout/MarkdownViewer';
import MunicipalityRepresentatives from '@/components/layout/MunicipalityRepresentatives';
import PrefetchedQuery from '@/components/layout/PrefetchedQuery';
import fetchData from '@/lib/fetchItem';
import { itemsQueryOptions } from '@/lib/queries';
import Link from 'next/link';
import { IoArrowBackSharp } from 'react-icons/io5';
import {
  MdGridView,
  MdGroups,
  MdLocationCity,
  MdMusicNote,
} from 'react-icons/md';

function SectionHeading({ id, icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2">
      <Icon aria-hidden="true" className="shrink-0 text-2xl text-brand-accent" />
      <h2 id={id} className="text-[22px] font-semibold leading-7.5 text-text-primary">
        {children}
      </h2>
    </div>
  );
}

export default async function MunicipalityPage() {
  const { data: municipality } = await fetchData(
    'site-content/municipality',
    { revalidate: false }
  );

  return (
    <div className="min-h-full bg-app-bg">
      <Container as="main" className="flex flex-col gap-8 md:gap-10">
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
              पालिका विवरण
            </h1>
          </div>
          <p className="max-w-prose text-sm leading-5 text-text-secondary md:text-base md:leading-6.5">
            {municipality.pageDescription}
          </p>
        </header>

        <section
          aria-labelledby="municipality-intro-heading"
          className="flex flex-col gap-4 rounded-md bg-surface p-4 shadow-sm md:gap-6 md:p-8"
        >
          <SectionHeading id="municipality-intro-heading" icon={MdLocationCity}>
            मेन्छयायेम परिचय
          </SectionHeading>
          <MarkdownViewer content={municipality.introduction} />
        </section>

        <section
          aria-labelledby="municipality-wards-heading"
          className="flex flex-col gap-4 md:gap-6"
        >
          <SectionHeading id="municipality-wards-heading" icon={MdGridView}>
            वडा विवरण
          </SectionHeading>
          <MarkdownViewer content={municipality.wardIntroduction} />
          <MarkdownViewer content={municipality.wardDetails} listStyle="cards" />
          <MarkdownViewer content={municipality.municipalitySummary} />
        </section>

        <section
          aria-labelledby="municipality-anthem-heading"
          className="flex flex-col gap-4 md:gap-6"
        >
          <SectionHeading id="municipality-anthem-heading" icon={MdMusicNote}>
            मेन्छयायेम गान
          </SectionHeading>
          <Audio />
        </section>

        <section
          aria-labelledby="municipality-representatives-heading"
          className="flex flex-col gap-4 md:gap-6"
        >
          <SectionHeading
            id="municipality-representatives-heading"
            icon={MdGroups}
          >
            जनप्रतिनिधी
          </SectionHeading>
          <PrefetchedQuery queryOptions={itemsQueryOptions('people')}>
            <MunicipalityRepresentatives />
          </PrefetchedQuery>
        </section>
      </Container>
    </div>
  );
}

export const revalidate = 3600;
