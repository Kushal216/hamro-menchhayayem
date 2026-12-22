import { notFound } from 'next/navigation';
import notices from '@/app/Data/Notices';
import ItemDetails from '@/components/layout/ItemDetails';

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
