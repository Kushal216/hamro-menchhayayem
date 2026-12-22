import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'संस्कृति | हाम्रो मेन्छ्यायेम',
  description:
    'मेन्छ्यायेमका संस्कृति, परम्परा, चाडपर्व र सांस्कृतिक पहिचानबारे जानकारी।',
  path: '/cultures',
});

export default function CulturesLayout({ children }) {
  return <>{children}</>;
}
