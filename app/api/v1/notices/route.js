import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import Notice from '@/models/notice.js';
import isLoggedIn from '@/lib/middlewares/validateAuth';

function revalidateNotices() {
  revalidatePath('/');
  revalidatePath('/notices');
  revalidatePath('/sitemap.xml');
}

export async function GET() {
  try {
    const notices = await Notice.find({})
      .select('title description coverImage gallery publishedAt sourceUrl facebookPostId _id createdAt')
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();

    return NextResponse.json({
      message: 'Notices fetched successfully',
      data: notices,
    });
  } catch (error) {
    console.error('Failed to fetch notices:', error.name);
    return NextResponse.json(
      { error: 'Failed to fetch notices' },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  if (!isLoggedIn(req)) {
    return NextResponse.json(
      { message: 'you need to be logged in to perform this request.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const gallery = Array.isArray(body.gallery) ? body.gallery : [];
    const coverImage = body.coverImage || gallery[0] || '';
    const notice = await Notice.create({
      title: body.title,
      description: body.description || '',
      coverImage,
      gallery: gallery.filter((image) => image !== coverImage),
      sourceUrl: body.sourceUrl || '',
      facebookPostId: body.facebookPostId || undefined,
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : undefined,
    });

    revalidateNotices();
    return NextResponse.json(
      { message: `Created notice ${notice.title}.`, data: notice },
      { status: 201 }
    );
  } catch (error) {
    console.error('Failed to create notice:', error.name);
    return NextResponse.json(
      { error: 'Failed to create notice' },
      { status: 400 }
    );
  }
}
