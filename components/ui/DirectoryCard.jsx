import Image from 'next/image';
import Link from 'next/link';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { IoCall } from 'react-icons/io5';
import ShortText from '../sections/ShortText';

export default function DirectoryCard({
  href,
  image,
  title,
  subtitle,
  description,
  locationUrl,
  contactNo,
  imageAspectClass = 'aspect-video',
}) {
  const phoneHref = contactNo
    ? `tel:+977${contactNo.replace(/-/g, '').replace(/^0/, '')}`
    : null;

  return (
    <article className="group relative h-full overflow-hidden rounded-md bg-surface text-text-primary shadow-sm transition-shadow duration-150 ease-out hover:shadow-md">
      <Link
        href={href}
        aria-label={`${title} को विवरण हेर्नुहोस्`}
        className="absolute inset-0 z-10 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
      />
      <div className="pointer-events-none relative">
        <div className={`relative ${imageAspectClass} w-full overflow-hidden bg-brand-teal-tint`}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.01]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col gap-1 p-4 md:gap-2 md:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-lg font-semibold leading-6.5 text-text-primary transition-colors duration-150 group-hover:text-brand-accent">
                {title}
              </h2>
              {subtitle && (
                <p className="text-sm leading-5 text-brand-accent">{subtitle}</p>
              )}
            </div>
            {(locationUrl || phoneHref) && (
              <div className="flex shrink-0 items-center gap-1">
                {locationUrl && (
                  <a
                    href={locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${title} को नक्सा खोल्नुहोस्`}
                    className="pointer-events-auto relative z-20 flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-accent transition-colors hover:bg-brand-teal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
                  >
                    <FaMapMarkerAlt size={18} aria-hidden="true" />
                  </a>
                )}
                {phoneHref && (
                  <a
                    href={phoneHref}
                    aria-label={`${title} मा फोन सम्पर्क गर्नुहोस्`}
                    className="pointer-events-auto relative z-20 flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-accent transition-colors hover:bg-brand-teal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
                  >
                    <IoCall size={18} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
          <p className="line-clamp-2 md:line-clamp-3 text-sm leading-5 text-text-secondary md:text-base md:leading-6.5">
            <ShortText text={description} limit={300} />
          </p>
        </div>
      </div>
    </article>
  );
}
