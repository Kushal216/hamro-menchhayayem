import Link from 'next/link';
import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import SiteContentEditor from '@/components/Admin/SiteContentEditor';
import fetchData from '@/lib/fetchItem';

export default async function HomepageContentPage() {
  const { data: content } = await fetchData('site-content/home', {
    revalidate: false,
  });

  return (
    <div>
      <div className="mb-5">
        <Link
          href="/admin/site-content"
          className="inline-flex min-h-9 items-center gap-2 rounded-md text-sm font-medium text-text-secondary transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-orange"
        >
          <span aria-hidden="true">←</span>
          Back to site content
        </Link>
      </div>
      <AdminPageHeader
        eyebrow="SITE CONFIGURATION"
        title="Homepage content"
        description="Manage hero slides and homepage feature cards."
      />
      <SiteContentEditor contentKey="home" initialContent={content} />
    </div>
  );
}

export const dynamic = 'force-dynamic';
