import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'लेख तथा साहित्य | हाम्रो मेन्छ्यायेम',
  description:
    'मेन्छ्यायेमका स्थानीय लेखक तथा स्रष्टाका कथा, कविता र सिर्जनात्मक सामग्री।',
  path: '/articles',
});

export default function ArticlesLayout({ children }) {
  return <>{children}</>;
}
