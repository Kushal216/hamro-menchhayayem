import { NextResponse } from 'next/server';
import {
  deleteCloudinaryImageIfUnused,
  uploadToCloudinary,
} from '@/lib/cloudinary.js';
import { isAdmin } from '@/lib/middlewares/validateAuth';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('image');

    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const uploadResult = await uploadToCloudinary(file);

    return NextResponse.json({
      message: 'Image Uploaded Successfully',
      url: toWebP(uploadResult.secure_url),
      public_id: uploadResult.public_id,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  if (!isAdmin(req)) {
    return NextResponse.json(
      { error: 'Admin access is required.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const result = await deleteCloudinaryImageIfUnused(body?.url);
    if (result.reason === 'not-managed') {
      return NextResponse.json(
        { error: 'Only app-managed Cloudinary images can be deleted.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ data: result });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
    }

    console.error('Cloudinary image deletion failed:', error.name);
    return NextResponse.json(
      { error: 'Failed to delete unused Cloudinary image.' },
      { status: 500 }
    );
  }
}

function toWebP(cloudinaryUrl) {
  if (!cloudinaryUrl.includes('/upload/')) return cloudinaryUrl;
  return cloudinaryUrl.replace('/upload/', '/upload/f_webp,q_auto/');
}

