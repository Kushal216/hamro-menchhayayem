import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import Notice from '@/models/notice.js';
import isLoggedIn, { isAdmin } from '@/lib/middlewares/validateAuth';
import { cleanupRemovedCloudinaryImages } from '@/lib/cloudinary.js';

function revalidateNotices(id) {
  revalidatePath('/');
  revalidatePath('/notices');
  revalidatePath('/sitemap.xml');
  if (id) revalidatePath(`/notices/${id}`);
}

export async function GET(_req, { params }) {
  const { id } = await params;
  try {
    const notice = await Notice.findById(id).select('-__v').lean();
    if (!notice) {
      return NextResponse.json({ message: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Notice fetched successfully', data: notice });
  } catch (error) {
    console.error('Failed to fetch notice:', error.name);
    return NextResponse.json({ error: 'Failed to fetch notice' }, { status: 500 });
  }
}

export async function PATCH(req, { params }) {
  if (!isLoggedIn(req)) {
    return NextResponse.json({ message: 'you need to be logged in to perform this request.' }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();

  try {
    const previousNotice = await Notice.findById(id).lean();
    const update = { ...body };
    if (Array.isArray(body.gallery)) {
      const coverImage = body.coverImage || body.gallery[0] || '';
      update.coverImage = coverImage;
      update.gallery = body.gallery.filter((image) => image !== coverImage);
    }
    const updated = await Notice.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json({ message: 'Not found' }, { status: 404 });
    }

    const cleanupWarning = await cleanupRemovedCloudinaryImages(previousNotice, updated);
    revalidateNotices(id);
    return NextResponse.json({
      message: `Updated notice ${updated.title}`,
      data: updated,
      ...(cleanupWarning ? { cleanupWarning } : {}),
    });
  } catch (error) {
    console.error('Failed to update notice:', error.name);
    return NextResponse.json({ error: 'Failed to update notice' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  if (!isAdmin(req)) {
    return NextResponse.json({ message: 'Permission Error: Only admins can delete items.' }, { status: 401 });
  }

  const { id } = await params;
  try {
    const notice = await Notice.findByIdAndDelete(id);
    if (!notice) {
      return NextResponse.json({ message: "The notice with the given id doesn't exist.", id }, { status: 404 });
    }

    const cleanupWarning = await cleanupRemovedCloudinaryImages(notice, null);
    revalidateNotices(id);
    return NextResponse.json({
      message: `deleted ${notice.title}`,
      data: notice,
      ...(cleanupWarning ? { cleanupWarning } : {}),
    });
  } catch (error) {
    console.error('Failed to delete notice:', error.name);
    return NextResponse.json({ error: 'Failed to delete notice' }, { status: 500 });
  }
}
