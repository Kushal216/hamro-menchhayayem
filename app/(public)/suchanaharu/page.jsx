import Image from 'next/image';
import Container from '@/components/layout/Container';
import RouteTitle from '@/components/layout/RouteTitle';
import { MdChevronRight } from 'react-icons/md';

const notices = [
  {
    title: 'गाउँसभाको हिउँदे अधिवेशन तथा सार्वजनिक सुनुवाइ सम्बन्धी सूचना',
    date: 'पौष ०५, २०८३ • १०:३० बजे',
    description: 'मेन्छयायेम गाउँपालिकाको आगामी हिउँदे अधिवेशन तथा आर्थिक वर्षको अर्धवार्षिक समीक्षा सार्वजनिक सुनुवाइ कार्यक्रम वडा नं. ५ स्थित सभाहलमा सञ्चालन हुने व्यहोरा सम्बन्धित सबैमा जानकारी गराइन्छ।',
  },
  {
    title: 'सामाजिक सुरक्षा भत्ता नवीकरण तथा बैंकिङ प्रणाली सम्बन्धी सूचना',
    date: 'पौष ०२, २०८३ • १४:१५ बजे',
    description: 'आर्थिक वर्ष २०८३/८४ को दोस्रो त्रैमासिक सामाजिक सुरक्षा भत्ता प्राप्त गर्ने लाभग्राहीहरूले समयमै आ-आफ्नो वडा कार्यालयमा सम्पर्क गरी परिचयपत्र नवीकरण गर्नुहुन अनुरोध गरिन्छ।',
  },
];

export default function SuchanaharuPage() {
  return (
    <div className="min-h-full bg-[#F3F4F6]">
      <Container>
        <RouteTitle title="सूचनाहरू" />
        <div className="grid gap-4 md:grid-cols-2">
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
      </Container>
    </div>
  );
}
