'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { RiArrowLeftWideFill, RiArrowRightWideFill } from 'react-icons/ri';

const SLIDE_DURATION_MS = 5000;

const heroPhotos = [
  {
    src: '/images/hero-images/hero0.webp',
    title: 'हाम्रो मोराहाङ्ग बजार',
    description: 'स्थानीय व्यापार, संस्कृति र जनजीवनले भरिपूर्ण हाम्रो सुन्दर मोराहाङ्ग बजार।',
    link: null,
  },
  {
    src: '/images/hero-images/hero1.webp',
    title: 'पालिका कार्यालय',
    description: 'स्थानीय विकास र जनतालाई सेवा प्रदान गर्ने गाउँपालिकाको कार्यालय।',
    link: null,
  },
  {
    src: '/images/hero-images/hero3.webp',
    title: 'गौखुरीधाम',
    description: 'प्राकृतिक सौन्दर्य र धार्मिक महत्व बोकेको एक आकर्षक पर्यटकीय स्थल।',
    link: '/places/gaukhuri-dham',
  },
  {
    src: '/images/hero-images/hero2.webp',
    title: 'ऐतिहासिक गुम्बा',
    description: 'स्थानीय संस्कृति, परम्परा र धार्मिक आस्थाको ऐतिहासिक पहिचान।',
    link: null,
  },
  {
    src: '/images/hero-images/hero4.webp',
    title: 'पालिका सदस्यहरु',
    description: 'स्थानीय विकास र समृद्धिका लागि जनताको प्रतिनिधित्व गर्दै।',
    link: null,
  },
  {
    src: '/images/hero-images/hero5.webp',
    title: 'धान नाच',
    description: 'लिम्बू समुदायको मौलिक संस्कृति र परम्परा झल्काउने लोकप्रिय नृत्य।',
    link: null,
  },
];

function getValidSlideLink(link) {
  if (typeof link !== 'string' || !link.trim()) return null;

  const value = link.trim();

  try {
    const baseUrl = new URL('https://hamro-menchhayayem.invalid');
    const url = new URL(value, baseUrl);
    const isAbsoluteHttpUrl = /^https?:\/\//i.test(value);
    return (url.protocol === 'http:' || url.protocol === 'https:') &&
      (isAbsoluteHttpUrl || url.origin === baseUrl.origin)
      ? value
      : null;
  } catch {
    return null;
  }
}

export default function HeroImage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [pendingIndex, setPendingIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [loadedImages, setLoadedImages] = useState(() => new Set());
  const remainingDelay = useRef(SLIDE_DURATION_MS);
  const timerStartedAt = useRef(null);
  const timedHeroIndex = useRef(heroIndex);

  const markImageLoaded = useCallback((src) => {
    setLoadedImages((current) => {
      if (current.has(src)) return current;
      const updated = new Set(current);
      updated.add(src);
      return updated;
    });
  }, []);

  const selectImage = useCallback((index) => {
    if (index === heroIndex || pendingIndex !== null) return;
    setPendingIndex(index);
  }, [heroIndex, pendingIndex]);

  const handlePendingImageLoad = useCallback((index) => {
    markImageLoaded(heroPhotos[index].src);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHeroIndex(index);
      setPendingIndex(null);
      return;
    }

    setIsTransitioning(true);
  }, [markImageLoaded]);

  const finishImageTransition = useCallback((event, index) => {
    if (event.propertyName !== 'opacity' || index !== pendingIndex) return;

    setHeroIndex(index);
    setPendingIndex(null);
    setIsTransitioning(false);
  }, [pendingIndex]);

  const showNextImage = useCallback(
    () => selectImage((heroIndex + 1) % heroPhotos.length),
    [heroIndex, selectImage]
  );
  const showPreviousImage = useCallback(
    () => selectImage((heroIndex - 1 + heroPhotos.length) % heroPhotos.length),
    [heroIndex, selectImage]
  );
  const preloadIndex = (heroIndex + 1) % heroPhotos.length;
  const activeLink = getValidSlideLink(heroPhotos[heroIndex].link);

  useEffect(() => {
    if (timedHeroIndex.current !== heroIndex) {
      timedHeroIndex.current = heroIndex;
      remainingDelay.current = SLIDE_DURATION_MS;
    }

    if (isPaused) return undefined;

    timerStartedAt.current = Date.now();
    const timeout = setTimeout(() => {
      timerStartedAt.current = null;
      remainingDelay.current = SLIDE_DURATION_MS;
      showNextImage();
    }, remainingDelay.current);

    return () => {
      clearTimeout(timeout);
      if (timerStartedAt.current !== null) {
        remainingDelay.current = Math.max(
          0,
          remainingDelay.current - (Date.now() - timerStartedAt.current)
        );
        timerStartedAt.current = null;
      }
    };
  }, [heroIndex, isPaused, showNextImage]);

  return (
    <section
      aria-label="प्रमुख दृश्यहरू"
      aria-roledescription="carousel"
      className="group relative aspect-4/3 min-h-60 w-full overflow-hidden rounded-lg bg-brand-teal shadow-sm lg:aspect-16/7 lg:min-h-80"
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
        onLoad={() => markImageLoaded(heroPhotos[heroIndex].src)}
        className={`object-cover transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.01] ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {!loadedImages.has(heroPhotos[preloadIndex].src) && (
        <Image
          key={`preload-${heroPhotos[preloadIndex].src}`}
          src={heroPhotos[preloadIndex].src}
          alt=""
          aria-hidden="true"
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 1200px"
          onLoad={() => {
            markImageLoaded(heroPhotos[preloadIndex].src);
            if (pendingIndex === preloadIndex) {
              handlePendingImageLoad(preloadIndex);
            }
          }}
          className="pointer-events-none object-cover opacity-0"
        />
      )}
      {pendingIndex !== null && (
        <Image
          key={heroPhotos[pendingIndex].src}
          src={heroPhotos[pendingIndex].src}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 768px) 100vw, 1200px"
          onLoad={() => handlePendingImageLoad(pendingIndex)}
          onTransitionEnd={(event) =>
            finishImageTransition(event, pendingIndex)
          }
          className={`object-cover transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.01] ${
            isTransitioning ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-[#111827cc] via-[#11182730] to-transparent" />
      {activeLink && (
        <a
          href={activeLink}
          aria-label={`सम्बन्धित पृष्ठ खोल्नुहोस्: ${heroPhotos[heroIndex].title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-alert-orange"
        />
      )}
      <div className="pointer-events-none absolute inset-x-4 bottom-12 text-left md:inset-x-6 md:bottom-12 lg:inset-x-8 lg:bottom-10">
        <h1 className="text-[22px] font-bold text-white drop-shadow md:text-[28px]">
          {heroPhotos[heroIndex].title}
        </h1>

        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-white/85 drop-shadow md:text-sm">
          {heroPhotos[heroIndex].description}
        </p>
      </div>
      <div className="pointer-events-none absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 justify-between md:px-3">
        <button type="button" onClick={showPreviousImage} aria-label="अघिल्लो दृश्य" className="pointer-events-auto flex size-8 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:size-10">
          <RiArrowLeftWideFill className="text-2xl" />
        </button>
        <button type="button" onClick={showNextImage} aria-label="अर्को दृश्य" className="pointer-events-auto flex size-8 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:size-10">
          <RiArrowRightWideFill className="text-2xl" />
        </button>
      </div>
      <div role="group" aria-label="स्लाइड नियन्त्रण" className="absolute bottom-3 right-4 z-10 flex items-center gap-1 md:bottom-4 md:right-6">
        {heroPhotos.map((photo, index) => (
          <button key={photo.src} type="button" aria-label={`स्लाइड ${index + 1}`} aria-current={index === heroIndex ? 'true' : undefined} onClick={() => selectImage(index)} className={`h-2 rounded-full border border-black/40 shadow-sm transition-[width,background-color] duration-300 ease-in-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange ${index === heroIndex ? 'w-5 bg-alert-orange md:w-6' : 'w-2 bg-white/90 hover:bg-white'}`} />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1 overflow-hidden bg-white/20 dark:bg-white/10"
      >
        <div
          key={heroIndex}
          className="h-full origin-left bg-alert-orange/80 dark:bg-alert-orange/40"
          style={{
            animationName: 'hero-slider-progress',
            animationDuration: `${SLIDE_DURATION_MS}ms`,
            animationTimingFunction: 'linear',
            animationFillMode: 'forwards',
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        />
      </div>
    </section>
  );
}
