import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import Container from './Container';
import BackButton from './BackButton';
import { fetchItem } from '@/lib/fetchItem';
import CoverImage from './CoverImage';
import MarkdownViewer from './MarkdownViewer';

export default async function ItemDetails({ route, id, initialItem }) {
  const item = initialItem ?? (await fetchItem(route, id)).data;
  const isNotice = route === 'notices';

  return (
    <Container>
      <div className="flex flex-col gap-6">
        <BackButton />
        <h1 className="text-[28px] font-bold leading-[38px] text-text-primary">
          {item.title}
        </h1>
        {item.date && (
          <p className="-mt-4 text-sm leading-6 text-text-secondary">{item.date}</p>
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
        />
        {(item.location || item.phoneNo) && (
          <section
            aria-labelledby="item-location-contact-heading"
            className="flex flex-col gap-3 rounded-md bg-surface p-4 shadow-sm"
          >
            <h2
              id="item-location-contact-heading"
              className="text-lg font-semibold leading-[26px] text-text-primary"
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
