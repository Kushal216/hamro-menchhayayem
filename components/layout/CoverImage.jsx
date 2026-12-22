'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BsPlayBtnFill } from 'react-icons/bs';
import { FaImages } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import YoutubeIframe from './YoutubeIframe';

export default function CoverImage({
  title,
  coverImage,
  route,
  video,
  gallery,
  showGalleryLink = true,
}) {
  const [showVideo, setShowVideo] = useState(false);
  const path = usePathname().replace(/\/$/, '').split('/')[1];
  const { id, start, end } = video || {};
  const galleryImages = Array.isArray(gallery)
    ? gallery
        .filter((image) => typeof image === 'string' && image.trim())
        .slice(0, 6)
    : [];
  const hasGalleryImages = galleryImages.length > 0;
  const hasGalleryRoute =
    showGalleryLink && path !== 'literature' && path !== 'articles';

  return (
    <section className="flex flex-col gap-3">
      <div
        className={`grid grid-cols-1 items-stretch gap-4 ${
          hasGalleryImages
            ? 'md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
            : 'md:justify-items-center'
        }`}
      >
        <div
          className={`relative aspect-video w-full overflow-hidden rounded-md bg-[#E7F3EF] ${
            hasGalleryImages ? '' : 'md:max-w-4xl'
          }`}
        >
          {showVideo ? (
            <YoutubeIframe id={id} start={start} end={end} autoplay />
          ) : (
            <>
              <Image
                src={coverImage}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                alt={title}
                className="object-cover"
              />
              {id && (
                <button
                  type="button"
                  aria-label={`${title} को भिडियो चलाउनुहोस्`}
                  onClick={() => setShowVideo(true)}
                  className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-[#00796B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <BsPlayBtnFill aria-hidden="true" className="text-3xl" />
                </button>
              )}
            </>
          )}
        </div>

        {hasGalleryImages && (
          <section
            aria-label="तस्बिरहरू"
            className="flex aspect-video flex-col gap-3 rounded-md bg-white p-4 shadow-sm md:aspect-auto md:h-full"
          >
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-semibold leading-[26px] text-[#111827]">
              <FaImages aria-hidden="true" className="text-[#00796B]" />
              तस्बिरहरू
            </h2>
            {hasGalleryRoute && (
              <Link
                href={`${route}/gallery`}
                className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2 text-sm font-medium text-[#00796B] transition-colors hover:bg-[#E7F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                सबै हेर्नुहोस्
                <HiArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-2">
            {galleryImages.map((image, index) => {
              const thumbnail = (
                <div className="relative h-full min-h-0 overflow-hidden rounded-sm bg-[#E7F3EF]">
                  <Image
                    src={image}
                    fill
                    sizes="(max-width: 768px) 33vw, 12vw"
                    alt={`${title} तस्बिर ${index + 1}`}
                    className="object-cover transition-transform duration-150 hover:scale-105"
                  />
                </div>
              );

              return hasGalleryRoute ? (
                <Link
                  key={`${image}-${index}`}
                  href={`${route}/gallery`}
                  aria-label={`ग्यालरीमा तस्बिर ${index + 1} हेर्नुहोस्`}
                  className="min-h-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  {thumbnail}
                </Link>
              ) : (
                <div key={`${image}-${index}`} className="min-h-0">
                  {thumbnail}
                </div>
              );
            })}
          </div>
          </section>
        )}
      </div>
    </section>
  );
}
