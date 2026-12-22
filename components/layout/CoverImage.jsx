'use client';
import Image from 'next/image';
import { useState } from 'react';
import { BsPlayBtnFill } from 'react-icons/bs';
import { FaImages } from 'react-icons/fa';
import { MdOpenInNew } from 'react-icons/md';
import YoutubeIframe from './YoutubeIframe';

export default function CoverImage({
  title,
  coverImage,
  video,
  gallery,
  isNotice = false,
}) {
  const [showVideo, setShowVideo] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [noticeAspectRatio, setNoticeAspectRatio] = useState('3 / 4');
  const { id, start, end } = video || {};
  const galleryImages = Array.isArray(gallery)
    ? gallery
        .filter(
          (image) =>
            typeof image === 'string' &&
            image.trim() &&
            (!isNotice || image !== coverImage)
        )
        .slice(0, 5)
    : [];
  const hasGalleryImages = galleryImages.length > 0;
  const isCoverActive = activeGalleryIndex === 0;
  const activeImage = isCoverActive
    ? coverImage
    : galleryImages[activeGalleryIndex - 1];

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
          className={`relative ${
            isNotice ? 'self-start' : 'aspect-video'
          } w-full overflow-hidden rounded-md bg-brand-teal-tint ${
            hasGalleryImages ? '' : 'md:max-w-4xl'
          }`}
          style={isNotice ? { aspectRatio: noticeAspectRatio } : undefined}
        >
          {showVideo && isCoverActive ? (
            <YoutubeIframe id={id} start={start} end={end} autoplay />
          ) : (
            <>
              <Image
                src={activeImage}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                onLoad={(event) => {
                  if (isNotice) {
                    const { naturalWidth, naturalHeight } = event.currentTarget;
                    if (naturalWidth && naturalHeight) {
                      setNoticeAspectRatio(`${naturalWidth} / ${naturalHeight}`);
                    }
                  }
                }}
                alt={
                  isCoverActive
                    ? title
                    : `${title} तस्बिर ${activeGalleryIndex}`
                }
                className={isNotice ? 'object-contain' : 'object-cover'}
              />
              {id && isCoverActive && (
                <button
                  type="button"
                  aria-label={`${title} को भिडियो चलाउनुहोस्`}
                  onClick={() => {
                    setShowVideo(true);
                  }}
                  className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
                >
                  <BsPlayBtnFill aria-hidden="true" className="text-3xl" />
                </button>
              )}
            </>
          )}
          <a
            href={activeImage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} को पूर्ण आकारको तस्बिर नयाँ ट्याबमा खोल्नुहोस्`}
            title="पूर्ण आकारको तस्बिर नयाँ ट्याबमा खोल्नुहोस्"
            className="absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center rounded-full bg-black/50 text-white shadow transition-colors hover:bg-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
          >
            <MdOpenInNew aria-hidden="true" className="text-xl" />
          </a>
        </div>

        {hasGalleryImages && (
          <section
            aria-label="तस्बिरहरू"
            className={`flex aspect-video flex-col gap-3 rounded-md bg-surface p-4 shadow-sm ${
              isNotice
                ? 'md:aspect-video md:self-start'
                : 'md:aspect-auto md:h-full'
            }`}
          >
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-semibold leading-6.5 text-text-primary">
              <FaImages aria-hidden="true" className="text-brand-accent" />
              तस्बिरहरू
            </h2>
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
                className={`relative min-h-0 overflow-hidden rounded-sm border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange ${
                  activeGalleryIndex === index
                    ? 'border-alert-orange'
                    : 'border-transparent'
                }`}
              >
                <div className="relative h-full min-h-0 w-full overflow-hidden bg-brand-teal-tint">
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
