import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import { connectMongoDB } from './db.js';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MANAGED_FOLDER = 'hamro-menchhayayem';
const IMAGE_REFERENCE_FIELDS = [
  {
    collection: 'site_home_content',
    fields: ['heroSlides.src', 'features.image', 'features.iconImage'],
  },
  { collection: 'site_about_content', fields: ['creators.image'] },
  { collection: 'places', fields: ['coverImage', 'gallery'] },
  { collection: 'cultures', fields: ['coverImage', 'gallery'] },
  { collection: 'schools', fields: ['coverImage', 'gallery'] },
  { collection: 'literatures', fields: ['coverImage'] },
  { collection: 'peoples', fields: ['photo'] },
  { collection: 'notices', fields: ['coverImage', 'gallery'] },
];

export async function uploadToCloudinary(file) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: MANAGED_FOLDER }, (error, result) => {
        if (error) {
          reject(error);
          return;
        }
        if (!result) {
          reject(new Error('Cloudinary returned no upload result.'));
          return;
        }
        resolve(result);
      })
      .end(buffer);
  });
}

export async function uploadImageUrlToCloudinary(imageUrl) {
  const result = await cloudinary.uploader.upload(imageUrl, {
    folder: MANAGED_FOLDER,
    resource_type: 'image',
  });
  if (!result?.secure_url) {
    throw new Error('Cloudinary returned no upload result.');
  }
  return result;
}

export function getManagedCloudinaryPublicId(imageUrl) {
  if (typeof imageUrl !== 'string') return null;

  try {
    const url = new URL(imageUrl);
    const segments = url.pathname.split('/').filter(Boolean);
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'res.cloudinary.com' ||
      segments[0] !== process.env.CLOUDINARY_CLOUD_NAME ||
      segments[1] !== 'image' ||
      segments[2] !== 'upload'
    ) {
      return null;
    }

    const folderIndex = segments.indexOf(MANAGED_FOLDER, 3);
    if (folderIndex === -1) return null;

    const publicIdSegments = segments
      .slice(folderIndex)
      .map((segment) => decodeURIComponent(segment));
    const lastSegment = publicIdSegments.length - 1;
    publicIdSegments[lastSegment] = publicIdSegments[lastSegment].replace(
      /\.[^./]+$/,
      ''
    );
    return publicIdSegments.length > 1
      ? publicIdSegments.join('/')
      : null;
  } catch {
    return null;
  }
}

function collectManagedImages(value, images = new Map()) {
  if (value && typeof value.toObject === 'function') {
    value = value.toObject();
  }

  if (typeof value === 'string') {
    const publicId = getManagedCloudinaryPublicId(value);
    if (publicId) images.set(publicId, value);
  } else if (Array.isArray(value)) {
    value.forEach((entry) => collectManagedImages(entry, images));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((entry) => collectManagedImages(entry, images));
  }
  return images;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function isCloudinaryImageReferenced(publicId) {
  const idVariants = [
    publicId,
    publicId.split('/').map(encodeURIComponent).join('/'),
  ];
  const suffixPattern = idVariants
    .map(escapeRegex)
    .filter((value, index, values) => values.indexOf(value) === index)
    .join('|');
  const imageUrlPattern = new RegExp(
    `/(?:${suffixPattern})(?:\\.[^/?#]+)?(?:[?#].*)?$`
  );

  for (const { collection, fields } of IMAGE_REFERENCE_FIELDS) {
    const reference = await mongoose.connection.db
      .collection(collection)
      .findOne(
        {
          $or: fields.map((field) => ({ [field]: imageUrlPattern })),
        },
        { projection: { _id: 1 } }
      );
    if (reference) return true;
  }

  return false;
}

export async function deleteCloudinaryImageIfUnused(imageUrl) {
  const publicId = getManagedCloudinaryPublicId(imageUrl);
  if (!publicId) {
    return { deleted: false, reason: 'not-managed' };
  }

  await connectMongoDB();
  if (await isCloudinaryImageReferenced(publicId)) {
    return { deleted: false, reason: 'still-referenced' };
  }

  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: 'image',
    invalidate: true,
  });
  if (result.result !== 'ok' && result.result !== 'not found') {
    throw new Error(`Cloudinary could not delete image (${result.result}).`);
  }

  return {
    deleted: result.result === 'ok',
    reason: result.result === 'ok' ? 'deleted' : 'not-found',
  };
}

export async function cleanupRemovedCloudinaryImages(previousValue, nextValue) {
  const previousImages = collectManagedImages(previousValue);
  const nextImages = collectManagedImages(nextValue);
  const warnings = [];

  for (const [publicId, imageUrl] of previousImages) {
    if (nextImages.has(publicId)) continue;

    try {
      await deleteCloudinaryImageIfUnused(imageUrl);
    } catch (error) {
      console.error('Cloudinary image cleanup failed:', error.name);
      warnings.push(publicId);
    }
  }

  return warnings.length
    ? `Could not delete ${warnings.length} unused Cloudinary image(s).`
    : null;
}
