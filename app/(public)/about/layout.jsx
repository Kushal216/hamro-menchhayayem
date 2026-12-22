import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'हाम्रो बारेमा | हाम्रो मेन्छ्यायेम',
  description:
    'मेन्छ्यायेम गाउँपालिकाको इतिहास, परिचय, संस्कृति र स्थानीय पहिचानबारे जानकारी।',
  path: '/about',
});

export default function AboutLayout({ children }) {
  return <>{children}</>;
}
