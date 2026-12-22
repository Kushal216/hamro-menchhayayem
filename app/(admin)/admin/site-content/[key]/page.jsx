import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import SiteContentEditor from '@/components/Admin/SiteContentEditor';
import fetchData from '@/lib/fetchItem';

const pageConfig = {
  home: {
    title: 'Homepage',
    description: 'Manage hero slides and homepage feature cards.',
  },
  about: {
    title: 'About us',
    description: 'Manage the introduction and creator profiles.',
  },
  municipality: {
    title: 'Municipality',
    description: 'Manage municipality information and ward details.',
  },
  contacts: {
    title: 'Contact directory',
    description: 'Manage contact groups, representatives, and institutions.',
  },
};

export default async function SiteContentEditorPage({ params }) {
  const { key } = await params;
  if (key === 'home') redirect('/admin/homepage');
  if (!Object.hasOwn(pageConfig, key)) notFound();
  const config = pageConfig[key];

  const { data: content } = await fetchData(`site-content/${key}`, {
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
        title={config.title}
        description={config.description}
      />
      <SiteContentEditor contentKey={key} initialContent={content} />
    </div>
  );
}

export const dynamic = 'force-dynamic';
