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
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const path = usePathname().replace(/\/$/, '').split('/')[1];
  const { id, start, end } = video || {};
  const galleryImages = Array.isArray(gallery)
    ? gallery
        .filter((image) => typeof image === 'string' && image.trim())
        .slice(0, 5)
    : [];
  const hasGalleryImages = galleryImages.length > 0;
  const isCoverActive = activeGalleryIndex === 0;
  const activeImage = isCoverActive
    ? coverImage
    : galleryImages[activeGalleryIndex - 1];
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
          {showVideo && isCoverActive ? (
            <YoutubeIframe id={id} start={start} end={end} autoplay />
          ) : (
            <>
              <Image
                src={activeImage}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                alt={
                  isCoverActive
                    ? title
                    : `${title} तस्बिर ${activeGalleryIndex}`
                }
                className="object-cover"
              />
              {id && isCoverActive && (
                <button
                  type="button"
                  aria-label={`${title} को भिडियो चलाउनुहोस्`}
                  onClick={() => {
                    setShowVideo(true);
                  }}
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
            {[coverImage, ...galleryImages].map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                aria-label={
                  index === 0
                    ? `${title} मुख्य आवरण तस्बिर देखाउनुहोस्`
                    : `${title} तस्बिर ${index} देखाउनुहोस्`
                }
                aria-pressed={activeGalleryIndex === index}
                onClick={() => {
                  setActiveGalleryIndex(index);
                  setShowVideo(false);
                }}
                className={`relative min-h-0 overflow-hidden rounded-sm border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  activeGalleryIndex === index
                    ? 'border-[#F97316]'
                    : 'border-transparent'
                }`}
              >
                <div className="relative h-full min-h-0 w-full overflow-hidden bg-[#E7F3EF]">
                  <Image
                    src={image}
                    fill
                    sizes="(max-width: 768px) 33vw, 12vw"
                    alt=""
                    className="object-cover transition-transform duration-150 hover:scale-105"
                  />
                </div>
              </button>
            ))}
          </div>
          </section>
        )}
      </div>
    </section>
  );
}
