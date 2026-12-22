import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import Notice from '@/models/notice.js';
import { connectMongoDB } from '@/lib/db.js';
import {
  createPageMetadata,
  SITE_NAME,
} from '@/lib/seo';
import { MdChevronRight } from 'react-icons/md';

export const metadata = createPageMetadata({
  title: `सूचनाहरू | ${SITE_NAME}`,
  description:
    'मेन्छ्यायेम गाउँपालिकाका सार्वजनिक सूचना, जानकारी र स्थानीय जानकारीहरू।',
  path: '/notices',
});

function formatNoticeDate(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ne-NP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export default async function NoticesPage() {
  await connectMongoDB();
  const notices = await Notice.find({})
    .select('title description gallery publishedAt createdAt')
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean();

  return (
    <Container as="main" className="flex flex-col gap-6">
      <h1 className="text-[28px] font-bold leading-9.5 text-text-primary">
        सूचनाहरू
      </h1>
      {notices.length > 0 ? (
        <div className="flex flex-col gap-3 md:gap-4">
          {notices.map((notice) => (
            <Link
              key={notice._id}
              href={`/notices/${notice._id}`}
              className="group flex flex-col gap-2 rounded-md bg-surface p-4 text-text-primary shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange md:gap-3 md:p-6"
            >
              <div className="flex items-start justify-between gap-2 md:gap-3">
                <h2 className="text-base font-bold leading-7 text-text-primary md:text-lg">{notice.title}</h2>
                <span className="shrink-0 whitespace-nowrap pt-1 text-[10px] tabular-nums text-text-secondary md:text-xs">{formatNoticeDate(notice.publishedAt || notice.createdAt)}</span>
              </div>
              <p className="text-sm leading-6 text-text-secondary">{notice.description}</p>
              {notice.gallery?.length > 0 && (
                <div className="flex items-center gap-1" aria-label="सम्बन्धित तस्वीरहरू">
                  {notice.gallery.slice(0, 3).map((src) => (
                    <span key={src} className="relative h-9 w-12 shrink-0 overflow-hidden rounded-sm bg-brand-teal-tint">
                      <Image src={src} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                  ))}
                </div>
              )}
              <span className="flex justify-end pt-1 text-xl text-brand-accent" aria-hidden="true"><MdChevronRight /></span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-md bg-surface p-4 text-sm leading-6 text-text-secondary shadow-sm md:p-6">
          अहिलेसम्म कुनै सूचना छैन।
        </p>
      )}
    </Container>
  );
}

export const revalidate = 900;
