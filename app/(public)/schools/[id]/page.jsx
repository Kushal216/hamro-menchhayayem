import React from 'react';
import ItemDetails from '@/components/layout/ItemDetails';
import { createItemMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { id } = await params;
  return createItemMetadata({
    route: 'schools',
    pathPrefix: '/schools',
    id,
    fallbackTitle: 'विद्यालय',
    fallbackDescription: 'मेन्छ्यायेम गाउँपालिकाको विद्यालय विवरण।',
  });
}

export default async function Page({ params }) {
  const { id } = await params;
  return <ItemDetails route="schools" id={id} />;
}
