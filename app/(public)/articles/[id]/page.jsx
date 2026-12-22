import ItemDetails from '@/components/layout/ItemDetails';
import { createItemMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { id } = await params;
  return createItemMetadata({
    route: 'literature',
    pathPrefix: '/articles',
    id,
    fallbackTitle: 'लेख तथा साहित्य',
    fallbackDescription: 'मेन्छ्यायेमका लेखक तथा स्रष्टाको साहित्यिक सामग्री।',
    type: 'article',
  });
}

export default async function Page({ params }) {
  const { id } = await params;

  return <ItemDetails route="literature" id={id} />;
}
