import fetchData from '@/lib/fetchItem';
import { connectMongoDB } from '@/lib/db.js';
import Notice from '@/models/notice.js';
import { getAbsoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

const publicPages = [
  '/',
  '/about',
  '/contact',
  '/municipality',
  '/places',
  '/cultures',
  '/schools',
  '/articles',
  '/notices',
];

function contentEntries(route, items) {
  if (!Array.isArray(items)) return [];

  return items
    .filter((item) => item?._id)
    .map((item) => {
      const lastModified = item.updatedAt ? new Date(item.updatedAt) : undefined;

      return {
        url: getAbsoluteUrl(`/${route}/${encodeURIComponent(item._id)}`),
        ...(lastModified && !Number.isNaN(lastModified.getTime())
          ? { lastModified }
          : {}),
        changeFrequency: 'monthly',
        priority: 0.6,
      };
    });
}

export default async function sitemap() {
  await connectMongoDB();
  const [places, cultures, schools, literature, notices] = await Promise.all([
    fetchData('places'),
    fetchData('cultures'),
    fetchData('schools'),
    fetchData('literature'),
    Notice.find({}).select('_id updatedAt publishedAt').lean(),
  ]);

  const staticEntries = publicPages.map((path) => ({
    url: getAbsoluteUrl(path),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
  const noticeEntries = (notices || []).map((notice) => ({
    url: getAbsoluteUrl(`/notices/${encodeURIComponent(String(notice._id))}`),
    ...(notice.updatedAt ? { lastModified: new Date(notice.updatedAt) } : {}),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...contentEntries('places', places?.data),
    ...contentEntries('cultures', cultures?.data),
    ...contentEntries('schools', schools?.data),
    ...contentEntries('articles', literature?.data),
    ...noticeEntries,
  ];
}
