import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'पर्यटकीय स्थल | हाम्रो मेन्छ्यायेम',
  description:
    'मेन्छ्यायेम गाउँपालिकाका पर्यटकीय गन्तव्य, प्राकृतिक स्थल र ऐतिहासिक ठाउँहरूको जानकारी।',
  path: '/places',
});

export default function TourismLayout({ children }) {
  return <>{children}</>;
}
