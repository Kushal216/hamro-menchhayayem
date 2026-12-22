'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { RiArrowLeftWideFill, RiArrowRightWideFill } from 'react-icons/ri';

const heroPhotos = [
  { src: '/images/hero-images/hero0.webp', title: 'हाम्रो मोराहाङ्ग बजार' },
  { src: '/images/hero-images/hero1.webp', title: 'पालिका कार्यलय' },
  { src: '/images/hero-images/hero3.webp', title: 'गौखुरिधाम' },
  { src: '/images/hero-images/hero2.webp', title: 'ऐतिहासिक गुम्बा' },
  { src: '/images/hero-images/hero4.webp', title: 'पालिका सदस्यहरु' },
  { src: '/images/hero-images/hero5.webp', title: 'धान नाच' },
];

export default function HeroImage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const selectImage = useCallback((index) => {
    if (index === heroIndex) return;
    setIsImageLoaded(false);
    setHeroIndex(index);
  }, [heroIndex]);
  const showNextImage = useCallback(
    () => selectImage((heroIndex + 1) % heroPhotos.length),
    [heroIndex, selectImage]
  );
  const showPreviousImage = useCallback(
    () => selectImage((heroIndex - 1 + heroPhotos.length) % heroPhotos.length),
    [heroIndex, selectImage]
  );

  useEffect(() => {
    if (isPaused) return undefined;
    const interval = setInterval(showNextImage, 5000);
    return () => clearInterval(interval);
  }, [isPaused, showNextImage]);

  return (
    <section
      aria-label="प्रमुख दृश्यहरू"
      aria-roledescription="carousel"
      className="relative aspect-[4/3] min-h-[240px] w-full overflow-hidden rounded-lg bg-brand-teal shadow-sm lg:aspect-[16/7] lg:min-h-[320px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <Image
        key={heroPhotos[heroIndex].src}
        src={heroPhotos[heroIndex].src}
        alt={heroPhotos[heroIndex].title}
        fill
        priority={heroIndex === 0}
        sizes="(max-width: 768px) 100vw, 1200px"
        onLoad={() => setIsImageLoaded(true)}
        className={`object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          isImageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111827cc] via-[#11182730] to-transparent" />
      <h1 className="absolute inset-x-4 bottom-12 text-left text-[22px] font-bold text-white drop-shadow md:inset-x-6 md:bottom-12 md:text-[28px] lg:inset-x-8 lg:bottom-10">
        {heroPhotos[heroIndex].title}
      </h1>
      <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between md:px-3">
        <button type="button" onClick={showPreviousImage} aria-label="अघिल्लो दृश्य" className="pointer-events-auto flex size-8 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:size-10">
          <RiArrowLeftWideFill className="text-2xl" />
        </button>
        <button type="button" onClick={showNextImage} aria-label="अर्को दृश्य" className="pointer-events-auto flex size-8 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:size-10">
          <RiArrowRightWideFill className="text-2xl" />
        </button>
      </div>
      <div role="group" aria-label="स्लाइड नियन्त्रण" className="absolute bottom-3 right-4 flex items-center gap-1 md:bottom-4 md:right-6">
        {heroPhotos.map((photo, index) => (
          <button key={photo.src} type="button" aria-label={`स्लाइड ${index + 1}`} aria-current={index === heroIndex ? 'true' : undefined} onClick={() => selectImage(index)} className={`h-2 rounded-full border border-black/40 shadow-sm transition-[width,background-color] duration-300 ease-in-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange ${index === heroIndex ? 'w-5 bg-alert-orange md:w-6' : 'w-2 bg-white/90 hover:bg-white'}`} />
        ))}
      </div>
    </section>
  );
}
