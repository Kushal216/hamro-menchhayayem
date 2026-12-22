import { notFound } from 'next/navigation';
import notices from '@/app/Data/Notices';
import ItemDetails from '@/components/layout/ItemDetails';
import {
  createPageMetadata,
  getSeoDescription,
  SITE_NAME,
} from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const notice = notices.find((item) => item.id === id);

  if (!notice) {
    return createPageMetadata({
      title: `सूचना भेटिएन | ${SITE_NAME}`,
      description: 'अनुरोध गरिएको सूचना फेला परेन।',
      path: `/notices/${encodeURIComponent(id)}`,
      robots: { index: false, follow: false },
    });
  }

  return createPageMetadata({
    title: `${notice.title} | ${SITE_NAME}`,
    description: getSeoDescription(notice.description),
    path: `/notices/${encodeURIComponent(id)}`,
    image: notice.coverImage || notice.gallery?.[0],
    type: 'article',
  });
}

export default async function NoticeDetailsPage({ params }) {
  const { id } = await params;
  const notice = notices.find((item) => item.id === id);

  if (!notice) {
    notFound();
  }

  return (
    <ItemDetails route="notices" id={id} initialItem={notice} />
  );
}
