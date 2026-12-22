import { notFound } from 'next/navigation';
import { connectMongoDB } from '@/lib/db.js';
import Notice from '@/models/notice.js';
import ItemDetails from '@/components/layout/ItemDetails';
import {
  createPageMetadata,
  getSeoDescription,
  SITE_NAME,
} from '@/lib/seo';

async function getNotice(id) {
  await connectMongoDB();
  try {
    return await Notice.findById(id).lean();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const notice = await getNotice(id);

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
  const notice = await getNotice(id);

  if (!notice) {
    notFound();
  }

  return (
    <ItemDetails route="notices" id={id} initialItem={JSON.parse(JSON.stringify(notice))} />
  );
}

export const revalidate = 900;
