'use client';

import { useQuery } from '@tanstack/react-query';
import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import BackButton from './BackButton';
import Container from './Container';
import CoverImage from './CoverImage';
import MarkdownViewer from './MarkdownViewer';
import { itemQueryOptions } from '@/lib/queries';

function formatNoticeDate(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ne-NP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export default function ItemDetailsClient({ route, id, initialItem }) {
  const query = useQuery({
    ...itemQueryOptions(route, id),
    enabled: !initialItem,
    initialData: initialItem ? { data: initialItem } : undefined,
  });
  const item = initialItem ?? query.data?.data;
  const isNotice = route === 'notices';
  const displayDate = item?.date || formatNoticeDate(item?.publishedAt || item?.createdAt);

  if (!item && query.isPending) {
    return (
      <Container>
        <div
          role="status"
          aria-label="विवरण लोड हुँदैछ"
          className="flex min-h-64 flex-col gap-6"
        >
          <span className="sr-only">विवरण लोड हुँदैछ</span>
          <div className="h-10 w-32 animate-pulse rounded bg-sidebar-bg motion-reduce:animate-none" />
          <div className="h-9 w-2/3 animate-pulse rounded bg-sidebar-bg motion-reduce:animate-none" />
          <div className="aspect-video animate-pulse rounded bg-sidebar-bg motion-reduce:animate-none" />
        </div>
      </Container>
    );
  }

  if (!item) {
    return (
      <Container>
        <p role="alert" className="py-10 text-center text-text-secondary">
          विवरण लोड गर्न सकिएन।
          {query.isError && (
            <button
              type="button"
              onClick={() => query.refetch()}
              className="ml-3 underline underline-offset-4"
            >
              पुनः प्रयास गर्नुहोस्
            </button>
          )}
        </p>
      </Container>
    );
  }

  return (
    <Container>
      <div className="flex flex-col gap-6">
        <BackButton />
        <h1 className="text-[28px] font-bold leading-9.5 text-text-primary">
          {item.title}
        </h1>
        {displayDate && (
          <p className="-mt-4 text-sm leading-6 text-text-secondary">{displayDate}</p>
        )}
        {isNotice && (
          <section className="rounded-md bg-surface p-6 shadow-sm lg:p-8">
            <MarkdownViewer content={item.description} />
          </section>
        )}
        <CoverImage
          title={item.title}
          coverImage={item.coverImage || '/images/fallback-image.jpg'}
          video={item.video}
          gallery={item.gallery}
          isNotice={isNotice}
        />
        {(item.location || item.phoneNo) && (
          <section
            aria-labelledby="item-location-contact-heading"
            className="flex flex-col gap-3 rounded-md bg-surface p-4 shadow-sm"
          >
            <h2
              id="item-location-contact-heading"
              className="text-lg font-semibold leading-6.5 text-text-primary"
            >
              स्थान तथा सम्पर्क
            </h2>
            <div className="flex flex-wrap gap-3">
              {item.location && (
                <a
                  href={item.location}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="नक्सामा स्थान खोल्नुहोस्"
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-app-bg px-3 py-2 text-sm leading-5 text-text-secondary transition-colors hover:bg-brand-teal-tint hover:text-brand-accent"
                >
                  <FaMapMarkerAlt
                    aria-hidden="true"
                    className="shrink-0 text-brand-accent"
                  />
                  <span>नक्सामा स्थान हेर्नुहोस्</span>
                </a>
              )}
              {item.phoneNo && (
                <a
                  href={`tel:+977${item.phoneNo.replace(/-/g, '').replace(/^0/, '')}`}
                  aria-label={`${item.phoneNo} मा फोन गर्नुहोस्`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-app-bg px-3 py-2 text-sm leading-5 text-text-secondary transition-colors hover:bg-brand-teal-tint hover:text-brand-accent"
                >
                  <FaPhoneAlt
                    aria-hidden="true"
                    className="shrink-0 text-brand-accent"
                  />
                  <span>{item.phoneNo}</span>
                </a>
              )}
            </div>
          </section>
        )}
        {!isNotice && (
          <section className="rounded-md bg-surface p-6 shadow-sm lg:p-8">
            <MarkdownViewer content={item.description} />
          </section>
        )}
      </div>
    </Container>
  );
}
