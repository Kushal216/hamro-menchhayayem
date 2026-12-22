import React from 'react';
import ItemDetails from '@/components/layout/ItemDetails';
import { createItemMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { id } = await params;
  return createItemMetadata({
    route: 'places',
    pathPrefix: '/places',
    id,
    fallbackTitle: 'पर्यटकीय स्थल',
    fallbackDescription: 'मेन्छ्यायेम गाउँपालिकाको पर्यटकीय स्थल।',
  });
}

export default async function Page({ params }) {
  const { id } = await params;
  return <ItemDetails route="places" id={id} />;
}
