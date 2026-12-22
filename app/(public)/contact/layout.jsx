import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'सम्पर्क | हाम्रो मेन्छ्यायेम',
  description:
    'मेन्छ्यायेम गाउँपालिकाका कार्यालय, जनप्रतिनिधि र सेवासम्बन्धी सम्पर्क जानकारी।',
  path: '/contact',
});

export default function ContactLayout({ children }) {
  return <>{children}</>;
}
