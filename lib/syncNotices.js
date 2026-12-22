import Notice from '@/models/notice.js';
import { connectMongoDB } from '@/lib/db.js';
import { uploadImageUrlToCloudinary } from '@/lib/cloudinary.js';

const RAPIDAPI_HOST = 'facebook-scraper3.p.rapidapi.com';
const PAGE_ID = '100023801672060';
const TITLE_WORD_LIMIT = 10;

function buildTitle(description) {
  const words = description.trim().split(/\s+/).filter(Boolean);
  if (words.length <= TITLE_WORD_LIMIT) return description.trim() || 'Notice';
  return `${words.slice(0, TITLE_WORD_LIMIT).join(' ')}...`;
}

function collectImageUrls(post) {
  const urls = [];
  if (post.image?.uri) urls.push(post.image.uri);
  if (Array.isArray(post.album_preview)) {
    for (const item of post.album_preview) {
      if (item?.image_file_uri) urls.push(item.image_file_uri);
    }
  }
  if (post.video_thumbnail) urls.push(post.video_thumbnail);
  return [...new Set(urls)];
}

async function fetchPagePosts() {
  const apiKey = process.env.X_RAPIDAPI_KEY?.trim();
  if (!apiKey) throw new Error('X_RAPIDAPI_KEY is not configured.');

  const url = `https://${RAPIDAPI_HOST}/page/posts?page_id=${PAGE_ID}`;
  const response = await fetch(url, {
    headers: {
      'x-rapidapi-host': RAPIDAPI_HOST,
      'x-rapidapi-key': apiKey,
    },
  });

  if (!response.ok) {
    throw new Error(`RapidAPI request failed: HTTP ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data?.results) ? data.results : [];
}

async function uploadGallery(imageUrls) {
  const gallery = [];
  for (const imageUrl of imageUrls) {
    try {
      const uploaded = await uploadImageUrlToCloudinary(imageUrl);
      if (uploaded?.secure_url) gallery.push(uploaded.secure_url);
    } catch (error) {
      console.error('Notice image upload failed:', error.message);
    }
  }
  return gallery;
}

export async function syncFacebookNotices({ limit = 10 } = {}) {
  await connectMongoDB();

  const posts = await fetchPagePosts();
  const candidates = posts
    .filter((post) => post?.post_id && (post.message || post.message_rich))
    .slice(0, limit);

  let created = 0;
  let skipped = 0;

  for (const post of candidates) {
    const exists = await Notice.findOne({ facebookPostId: post.post_id })
      .select('_id')
      .lean();
    if (exists) {
      skipped += 1;
      continue;
    }

    const description = (post.message || post.message_rich || '').trim();
    const gallery = await uploadGallery(collectImageUrls(post));
    const coverImage = gallery[0] || '';

    await Notice.create({
      title: buildTitle(description),
      description,
      coverImage,
      gallery: gallery.slice(1),
      sourceUrl: post.url || '',
      facebookPostId: post.post_id,
      publishedAt: post.timestamp ? new Date(post.timestamp * 1000) : undefined,
    });
    created += 1;
  }

  return { fetched: posts.length, created, skipped, candidates: candidates.length };
}