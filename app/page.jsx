import Image from 'next/image';
import Link from 'next/link';
import HeroImage from '@/components/homepage/HeroImage';
import Container from '@/components/layout/Container';
import ToastTrigger from '@/components/ToastTrigger';
import Notice from '@/models/notice.js';
import { connectMongoDB } from '@/lib/db.js';
import fetchData from '@/lib/fetchItem';
import { createPageMetadata, SITE_DESCRIPTION, SITE_NAME } from '@/lib/seo';
import { MdChevronRight, MdLocationOn, MdMenuBook, MdTempleHindu } from 'react-icons/md';

const featureIcons = {
  culture: MdTempleHindu,
  place: MdLocationOn,
  article: MdMenuBook,
};

function HomeSectionTitle({ children }) {
  return <h2 className="text-[22px] font-semibold leading-7.5 text-text-primary">{children}</h2>;
}

function formatNoticeDate(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ne-NP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export default async function HomePage() {
  const [{ data: homeContent }] = await Promise.all([
    fetchData('site-content/home', { revalidate: false }),
  ]);
  await connectMongoDB();
  const notices = await Notice.find({})
    .select('title description gallery publishedAt createdAt')
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(5)
    .lean();

  return (
    <div className="min-h-full bg-app-bg">
      <Container className="flex flex-col gap-6 lg:gap-8">
        <HeroImage slides={homeContent.heroSlides} />

        <section aria-labelledby="home-features-heading" className="flex flex-col gap-3 md:gap-6">
          <HomeSectionTitle><span id="home-features-heading">हाम्रो विशेषता</span></HomeSectionTitle>
          <div className="grid grid-cols-3 items-stretch gap-2 md:gap-6">
            {homeContent.features.map((feature) => {
              const Icon = featureIcons[feature.icon];
              return (
                <Link key={feature.href} href={feature.href} className="group relative flex min-h-28 flex-col items-center justify-center overflow-hidden rounded-md p-2 text-center shadow-sm transition-shadow hover:shadow-md md:min-h-55 md:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange">
                  <Image src={feature.image} alt="" fill sizes="(max-width: 768px) 33vw, 360px" className="scale-105 object-cover blur-[2px] transition-transform duration-150 group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#111827dd] via-[#111827a6] to-[#11182780]" />
                  <span className="relative z-10 flex flex-col items-center gap-1 text-white md:gap-3">
                    <span className="flex size-9 items-center justify-center text-white drop-shadow md:size-14 md:rounded-full md:border md:border-white/30 md:bg-surface/20 md:backdrop-blur-md">
                      {feature.iconImage ? <Image src={feature.iconImage} alt="" width={28} height={28} className="size-7 object-contain md:size-7" /> : <Icon aria-hidden="true" className="text-3xl md:text-2xl" />}
                    </span>
                    <span className="text-xs font-bold leading-snug md:text-lg">{feature.title}</span>
                    <span className="hidden max-w-sm text-sm leading-5 text-white/90 md:block">{feature.description}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="suchanaharu-heading" className="flex flex-col gap-3 md:gap-6">
          <HomeSectionTitle><span id="suchanaharu-heading">सूचनाहरू</span></HomeSectionTitle>
          {notices.length > 0 ? (
            <div className="flex flex-col gap-3 md:gap-4">
              {notices.slice(0, 4).map((notice) => (
                <Link key={notice._id} href={`/notices/${notice._id}`} className="group flex flex-col gap-2 rounded-md bg-surface p-4 text-text-primary shadow-sm transition-shadow hover:shadow-md md:gap-3 md:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange">
                  <div className="flex items-start justify-between gap-2 md:gap-3">
                    <h3 className="text-base font-bold leading-7 group-hover:text-brand-accent md:text-lg">{notice.title}</h3>
                    <span className="shrink-0 whitespace-nowrap pt-1 text-[10px] tabular-nums text-text-secondary md:text-xs">{formatNoticeDate(notice.publishedAt || notice.createdAt)}</span>
                  </div>
                  <p className="line-clamp-2 text-sm leading-6 text-text-secondary">{notice.description}</p>
                  {notice.gallery?.length > 0 && (
                    <div className="flex items-center gap-1" aria-label="सम्बन्धित तस्वीरहरू">
                      {notice.gallery.slice(0, 3).map((src) => (
                        <span key={src} className="relative h-9 w-12 shrink-0 overflow-hidden rounded-sm bg-brand-teal-tint">
                          <Image src={src} alt="" fill sizes="48px" className="object-cover" />
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="flex justify-end pt-1 text-xl text-brand-accent transition-transform group-hover:translate-x-1" aria-hidden="true"><MdChevronRight /></span>
                </Link>
              ))}
              {notices.length > 4 && (
                <Link
                  href="/notices"
                  className="inline-flex min-h-11 self-center items-center gap-1 rounded-md bg-surface px-4 py-2 text-sm font-medium text-brand-accent shadow-sm transition-colors hover:bg-brand-teal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
                >
                  सबै पढ्नुहोस्
                  <MdChevronRight aria-hidden="true" />
                </Link>
              )}
            </div>
          ) : (
            <p className="rounded-md bg-surface p-4 text-sm leading-6 text-text-secondary shadow-sm md:p-6">
              अहिलेसम्म कुनै सूचना छैन।
            </p>
          )}
        </section>
        <ToastTrigger message="Welcome to Hamro Menchhayayem" type="success" sessionKey="welcome-toast" />
      </Container>
    </div>
  );
}

export async function generateMetadata() {
  return createPageMetadata({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    path: '/',
  });
}
