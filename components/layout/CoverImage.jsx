'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BsPlayBtnFill } from 'react-icons/bs';
import { FaImages, FaMapMarkerAlt } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import YoutubeIframe from './YoutubeIframe';

export default function CoverImage({
  title,
  coverImage,
  route,
  video,
  gallery,
  location,
}) {
  const [showVideo, setShowVideo] = useState(false);
  const path = usePathname().replace(/\/$/, '').split('/')[1];
  const { id, start, end } = video || {};
  const galleryImages = Array.isArray(gallery)
    ? gallery
        .filter((image) => typeof image === 'string' && image.trim())
        .slice(0, 6)
    : [];

  return (
    <aside className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-md bg-white shadow-sm">
        <div className="relative aspect-video w-full bg-[#E7F3EF]">
          {showVideo ? (
            <YoutubeIframe id={id} start={start} end={end} autoplay />
          ) : (
            <>
              <Image
                src={coverImage}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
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
        {location && (
          <a
            href={location}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="नक्सामा स्थान खोल्नुहोस्"
            className="flex min-h-11 items-center gap-2 px-4 py-3 text-sm text-[#4B5563] transition-colors hover:bg-[#F3F4F6] hover:text-[#00796B]"
          >
            <FaMapMarkerAlt aria-hidden="true" className="shrink-0 text-[#00796B]" />
            <span>नक्सामा स्थान हेर्नुहोस्</span>
          </a>
        )}
      </div>
      {path !== 'literature' &&
        path !== 'articles' &&
        galleryImages.length > 0 && (
        <section className="flex flex-col gap-3 rounded-md bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-semibold leading-[26px] text-[#111827]">
              <FaImages aria-hidden="true" className="text-[#00796B]" />
              तस्बिरहरू
            </h2>
            <Link
              href={`${route}/gallery`}
              className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2 text-sm font-medium text-[#00796B] transition-colors hover:bg-[#E7F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              सबै हेर्नुहोस्
              <HiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {galleryImages.map((image, index) => (
              <Link
                key={`${image}-${index}`}
                href={`${route}/gallery`}
                aria-label={`ग्यालरीमा तस्बिर ${index + 1} हेर्नुहोस्`}
                className="relative aspect-square overflow-hidden rounded-sm bg-[#E7F3EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <Image
                  src={image}
                  fill
                  sizes="(max-width: 768px) 25vw, 12vw"
                  alt={`${title} तस्बिर ${index + 1}`}
                  className="object-cover transition-transform duration-150 hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
    </aside>
  );
}
