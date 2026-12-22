import Image from 'next/image';
import Container from '@/components/layout/Container';
import notices from '@/app/Data/Notices';
import { MdChevronRight } from 'react-icons/md';

export default function NoticesPage() {
  return (
    <Container as="main" className="flex flex-col gap-6">
      <h1 className="text-[28px] font-bold leading-[38px] text-[#111827]">
        सूचनाहरू
      </h1>
      {notices.length > 0 ? (
        <div className="flex flex-col gap-3 md:gap-4">
          {notices.map((notice, index) => (
            <article key={notice.title} className="group flex flex-col gap-2 rounded-md bg-white p-4 shadow-sm md:gap-3 md:p-6">
              <div className="flex items-start justify-between gap-2 md:gap-3">
                <h2 className="text-base font-bold leading-7 text-[#111827] md:text-lg">{notice.title}</h2>
                <span className="shrink-0 whitespace-nowrap pt-1 text-[10px] tabular-nums text-[#4B5563] md:text-xs">{notice.date}</span>
              </div>
              <p className="text-sm leading-6 text-[#4B5563]">{notice.description}</p>
              {index === 0 && (
                <div className="flex items-center gap-1" aria-label="संलग्न तस्बिरहरू">
                  {['/images/home-notice-1.png', '/images/home-notice-2.png', '/images/home-culture.png'].map((src) => (
                    <span key={src} className="relative h-9 w-12 shrink-0 overflow-hidden rounded-sm bg-[#E7F3EF]">
                      <Image src={src} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                  ))}
                </div>
              )}
              <span className="flex justify-end pt-1 text-xl text-[#00796B]" aria-hidden="true"><MdChevronRight /></span>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-md bg-white p-4 text-sm leading-6 text-[#4B5563] shadow-sm md:p-6">
          अहिलेसम्म कुनै सूचना छैन।
        </p>
      )}
    </Container>
  );
}
