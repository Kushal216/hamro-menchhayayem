const { loadEnvConfig } = require('@next/env');
const mongoose = require('mongoose');
const { v2: cloudinary } = require('cloudinary');

loadEnvConfig(process.cwd());

const FACEBOOK_PAGE_URL = 'https://www.facebook.com/menchhayayemmun/';
const SEED_LIMIT = 10;
const TITLE_WORD_LIMIT = 10;
const MANAGED_FOLDER = 'hamro-menchhayayem';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function decodeHtml(value = '') {
  return value.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(parseInt(num, 10)));
}
function cleanText(value = '') { return decodeHtml(value).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function normalizeUrl(url = '') { const cleaned = decodeHtml(url).replace(/\\\//g, '/').trim(); if (!cleaned) return ''; if (cleaned.startsWith('//')) return `https:${cleaned}`; if (cleaned.startsWith('/')) return `https://www.facebook.com${cleaned}`; return cleaned; }
function getPostId(url = '') { const match = url.match(/(?:story_fbid=|\/posts\/|\/permalink\/|\/videos\/|fbid=)(\d+)/); return match ? match[1] : ''; }
function buildTitle(description) { const words = description.trim().split(/\s+/).filter(Boolean); if (words.length <= TITLE_WORD_LIMIT) return description.trim() || 'Notice'; return `${words.slice(0, TITLE_WORD_LIMIT).join(' ')}...`; }
function parsePublishedAt(block) { const utime = block.match(/data-utime="(\d+)"/)?.[1] || block.match(/"publish_time":(\d+)/)?.[1]; if (utime) return new Date(Number(utime) * 1000); const abbr = cleanText(block.match(/<abbr[^>]*>([\s\S]*?)<\/abbr>/i)?.[1] || ''); if (abbr) { const parsed = new Date(abbr); if (!Number.isNaN(parsed.getTime())) return parsed; } return null; }
function extractPostBlocks(html) { const blocks = []; let match; const articleRe = /<article[\s\S]*?<\/article>/gi; while ((match = articleRe.exec(html))) blocks.push(match[0]); if (blocks.length) return blocks; const storyRe = /<div class="story_body_container">[\s\S]*?(?=<div class="story_body_container">|$)/gi; while ((match = storyRe.exec(html))) blocks.push(match[0]); return blocks; }
function extractDescription(block) { const candidates = [...Array.from(block.matchAll(/data-ad-preview="message"[^>]*>([\s\S]*?)<\/div>/gi)).map((m) => m[1]), ...Array.from(block.matchAll(/<div class="story_body_container"[\s\S]*?<div[^>]*>([\s\S]*?)<\/div>/gi)).map((m) => m[1]), ...Array.from(block.matchAll(/<p>([\s\S]*?)<\/p>/gi)).map((m) => m[1])]; const texts = candidates.map(cleanText).filter((text) => text.length > 20); texts.sort((a, b) => b.length - a.length); return texts[0] || ''; }
function extractImages(block) { const urls = new Set(); const imgRe = /<img[^>]+src="([^"]+)"/gi; let match; while ((match = imgRe.exec(block))) { const url = normalizeUrl(match[1]); if (!url) continue; if (!/scontent|fbcdn|lookaside/i.test(url)) continue; if (/emoji|static\.xx|safe_image|profile|rsrc\.php/i.test(url)) continue; urls.add(url); } return [...urls]; }
function extractSourceUrl(block) { const linkRe = /href="([^"]*(?:\/posts\/|\/permalink\/|story_fbid=|fbid=)[^"]*)"/i; const match = block.match(linkRe); return normalizeUrl(match?.[1] || ''); }
async function fetchFacebookHtml() {
  const targets = ['https://mbasic.facebook.com/menchhayayemmun/', 'https://m.facebook.com/menchhayayemmun/', FACEBOOK_PAGE_URL];
  let lastError;
  for (const url of targets) {
    try {
      const response = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const html = await response.text();
      if (html && html.length > 1000) return { html, url };
    } catch (error) { lastError = error; }
  }
  throw lastError || new Error('Could not fetch Facebook page.');
}
function parsePosts(html) {
  const posts = [];
  for (const block of extractPostBlocks(html)) {
    const description = extractDescription(block);
    if (!description) continue;
    const publishedAt = parsePublishedAt(block);
    if (!publishedAt) continue;
    const sourceUrl = extractSourceUrl(block) || FACEBOOK_PAGE_URL;
    const facebookPostId = getPostId(sourceUrl) || getPostId(block);
    posts.push({ facebookPostId, sourceUrl, description, title: buildTitle(description), publishedAt, images: extractImages(block) });
  }
  const deduped = [];
  const seen = new Set();
  for (const post of posts) { const key = post.facebookPostId || `${post.publishedAt.toISOString()}::${post.description.slice(0, 80)}`; if (seen.has(key)) continue; seen.add(key); deduped.push(post); }
  deduped.sort((a, b) => b.publishedAt - a.publishedAt);
  return deduped;
}
async function uploadGallery(images) {
  const gallery = [];
  for (const imageUrl of images) {
    try { const uploaded = await cloudinary.uploader.upload(imageUrl, { folder: MANAGED_FOLDER, resource_type: 'image' }); if (uploaded?.secure_url) gallery.push(uploaded.secure_url); }
    catch (error) { console.error('Notice image upload failed:', error.message); }
  }
  return gallery;
}
async function run() {
  if (!process.env.DB_URL) throw new Error('DB_URL is required.');
  await mongoose.connect(process.env.DB_URL);
  const collection = mongoose.connection.collection('notices');
  const { html, url } = await fetchFacebookHtml();
  const posts = parsePosts(html);
  console.log(`Source: ${url}`);
  console.log(`Fetched posts parsed: ${posts.length}`);
  const latestNotice = await collection.find({}).sort({ publishedAt: -1, createdAt: -1 }).limit(1).next();
  const candidates = (latestNotice ? posts.filter((post) => post.publishedAt > new Date(latestNotice.publishedAt)) : posts.slice(0, SEED_LIMIT));
  console.log(`Candidates to insert: ${candidates.length}`);
  let created = 0; let skipped = 0;
  for (const post of candidates) {
    if (post.facebookPostId) { const exists = await collection.findOne({ facebookPostId: post.facebookPostId }); if (exists) { skipped += 1; continue; } }
    const gallery = await uploadGallery(post.images.slice(0, 6));
    await collection.insertOne({ title: post.title, description: post.description, gallery, coverImage: gallery[0] || '', sourceUrl: post.sourceUrl, facebookPostId: post.facebookPostId || undefined, publishedAt: post.publishedAt, createdAt: new Date(), updatedAt: new Date() });
    created += 1; console.log(`Created: ${post.title}`);
  }
  console.log(JSON.stringify({ fetched: posts.length, created, skipped, candidates: candidates.length }));
}
run().catch((error) => { console.error('Notice seed failed:', error.message); process.exitCode = 1; }).finally(async () => { await mongoose.disconnect().catch(() => {}); });
