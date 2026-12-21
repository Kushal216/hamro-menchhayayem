import Image from 'next/image';
import Link from 'next/link';
import HeroImage from '@/components/homepage/HeroImage';
import Container from '@/components/layout/Container';
import ToastTrigger from '@/components/ToastTrigger';
import { MdChevronRight, MdLocationOn, MdMenuBook, MdTempleHindu } from 'react-icons/md';

const features = [
  {
    title: 'संस्कृती',
    description: 'मेन्छयायेमको मौलिक परम्परा, चाडपर्व, भेषभूषा र सांस्कृतिक सम्पदाहरूको जीवन्त परिचय।',
    href: '/cultures',
    icon: MdTempleHindu,
    image: '/images/home-culture.png',
    iconImage: '/images/home-culture-icon.png',
  },
  {
    title: 'ठाउँहरू',
    description: 'गौखुरिधाम लगायतका प्रमुख पर्यटकीय स्थल, हरियाली डाँडा र ऐतिहासिक गन्तव्यहरूको जानकारी।',
    href: '/places',
    icon: MdLocationOn,
    image: '/images/home-places.png',
  },
  {
    title: 'लेखहरू',
    description: 'स्थानीय स्रष्टाहरूका साहित्यिक रचना, कविता, निबन्ध र सामुदायिक लेखहरूको संग्रह।',
    href: '/literature',
    icon: MdMenuBook,
    image: '/images/home-literature.png',
  },
];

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

function HomeSectionTitle({ children }) {
  return <h2 className="text-[22px] font-semibold leading-[30px] text-[#111827]">{children}</h2>;
}

export default async function HomePage() {
  return (
    <div className="min-h-full bg-[#F3F4F6]">
      <Container className="flex flex-col gap-6 lg:gap-8">
        <HeroImage />

        <section aria-labelledby="home-features-heading" className="flex flex-col gap-3 md:gap-6">
          <HomeSectionTitle><span id="home-features-heading">हाम्रो विशेषता</span></HomeSectionTitle>
          <div className="grid grid-cols-3 items-stretch gap-2 md:gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.href} href={feature.href} className="group relative flex min-h-[112px] flex-col items-center justify-center overflow-hidden rounded-md p-2 text-center shadow-sm transition-shadow hover:shadow-md md:min-h-[220px] md:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">
                  <Image src={feature.image} alt="" fill sizes="(max-width: 768px) 33vw, 360px" className="scale-105 object-cover blur-[2px] transition-transform duration-150 group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#111827dd] via-[#111827a6] to-[#11182780]" />
                  <span className="relative z-10 flex flex-col items-center gap-1 text-white md:gap-3">
                    <span className="flex size-9 items-center justify-center text-white drop-shadow md:size-14 md:rounded-full md:border md:border-white/30 md:bg-white/20 md:backdrop-blur-md">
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
          <div className="flex flex-col gap-3 md:gap-4">
            {notices.map((notice, index) => (
              <Link key={notice.title} href="/suchanaharu" className="group flex flex-col gap-2 rounded-md bg-white p-4 text-[#111827] shadow-sm transition-shadow hover:shadow-md md:gap-3 md:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">
                <div className="flex items-start justify-between gap-2 md:gap-3">
                  <h3 className="text-base font-bold leading-7 group-hover:text-[#00796B] md:text-lg">{notice.title}</h3>
                  <span className="shrink-0 whitespace-nowrap pt-1 text-[10px] tabular-nums text-[#4B5563] md:text-xs">{notice.date}</span>
                </div>
                <p className="line-clamp-2 text-sm leading-6 text-[#4B5563]">{notice.description}</p>
                {index === 0 && (
                  <div className="flex items-center gap-1" aria-label="संलग्न तस्बिरहरू">
                    {['/images/home-notice-1.png', '/images/home-notice-2.png', '/images/home-culture.png'].map((src) => (
                      <span key={src} className="relative h-9 w-12 shrink-0 overflow-hidden rounded-sm bg-[#E7F3EF]">
                        <Image src={src} alt="" fill sizes="48px" className="object-cover" />
                      </span>
                    ))}
                  </div>
                )}
                <span className="flex justify-end pt-1 text-xl text-[#00796B] transition-transform group-hover:translate-x-1" aria-hidden="true"><MdChevronRight /></span>
              </Link>
            ))}
          </div>
        </section>
        <ToastTrigger message="Welcome to Hamro Menchhayayem" type="success" sessionKey="welcome-toast" />
      </Container>
    </div>
  );
}

export async function generateMetadata() {
  return {
    title: 'हाम्रो मेन्छयायेम',
    openGraph: {
      title: 'हाम्रो मेन्छयायेम',
      type: 'article',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://hamromenchhayayem.vercel.app',
      images: [{ url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://hamromenchhayayem.vercel.app'}/images/og-image.webp`, width: 1200, height: 630, alt: 'हाम्रो मेन्छयायेम' }],
    },
  };
}
