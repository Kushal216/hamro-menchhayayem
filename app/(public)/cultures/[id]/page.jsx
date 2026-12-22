import ItemDetails from '@/components/layout/ItemDetails';
import { createItemMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { id } = await params;
  return createItemMetadata({
    route: 'cultures',
    pathPrefix: '/cultures',
    id,
    fallbackTitle: 'सांस्कृतिक सामग्री',
    fallbackDescription: 'मेन्छ्यायेमको संस्कृति र परम्परासम्बन्धी सामग्री।',
    type: 'article',
  });
}

export default async function Page({ params }) {
  const { id } = await params;

  return <ItemDetails route="cultures" id={id} />;
}
