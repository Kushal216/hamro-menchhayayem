import { fetchItem } from '@/lib/fetchItem';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://hamromenchhayayem.vercel.app';
export const SITE_NAME = 'हाम्रो मेन्छ्यायेम';
export const SITE_DESCRIPTION =
  'हाम्रो मेन्छ्यायेम — कला, साहित्य, इतिहास, पर्यटकीय स्थल र सम्पूर्ण जानकारी एकै ठाउँमा।';
export const DEFAULT_OG_IMAGE = '/images/og-image.webp';

export function getAbsoluteUrl(path) {
  return new URL(path, SITE_URL).toString();
}

export function getSeoDescription(value, fallback = SITE_DESCRIPTION) {
  if (typeof value !== 'string') return fallback;

  const description = value
    .replace(/<[^>]*>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!description) return fallback;
  return description.length > 160
    ? `${description.slice(0, 157).trimEnd()}...`
    : description;
}

export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  robots,
}) {
  const canonicalUrl = getAbsoluteUrl(path);
  const imageUrl = getAbsoluteUrl(image || DEFAULT_OG_IMAGE);

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      type,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'ne_NP',
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    ...(robots ? { robots } : {}),
  };
}

export async function createItemMetadata({
  route,
  pathPrefix,
  id,
  fallbackTitle,
  fallbackDescription,
  type = 'website',
}) {
  const response = await fetchItem(route, id);
  const item = response?.data;
  const title = item?.title
    ? `${item.title} | ${SITE_NAME}`
    : `${fallbackTitle} | ${SITE_NAME}`;

  return createPageMetadata({
    title,
    description: getSeoDescription(item?.description, fallbackDescription),
    path: `${pathPrefix}/${encodeURIComponent(id)}`,
    image: item?.coverImage,
    type,
  });
}
