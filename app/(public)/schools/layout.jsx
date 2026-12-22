import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'विद्यालयहरू | हाम्रो मेन्छ्यायेम',
  description:
    'मेन्छ्यायेम गाउँपालिकाका विद्यालयहरूको परिचय, स्थान र सम्पर्क विवरण।',
  path: '/schools',
});

export default function SchoolsLayout({ children }) {
  return <>{children}</>;
}
