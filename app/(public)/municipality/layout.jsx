import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'पालिका परिचय | हाम्रो मेन्छ्यायेम',
  description:
    'मेन्छ्यायेम गाउँपालिकाको प्रशासनिक परिचय, स्थानीय सेवा र संस्थागत जानकारी।',
  path: '/municipality',
});

export default function RMLayout({ children }) {
  return <>{children}</>;
}
