import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '@/lib/middlewares/validateAuth';
import { syncFacebookNotices } from '@/lib/syncNotices.js';

function isAuthorized(request) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) return true;
  return isAdmin(request);
}

export async function GET(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const result = await syncFacebookNotices({ limit: 10 });
    if (result.created > 0) {
      revalidatePath('/');
      revalidatePath('/notices');
      revalidatePath('/sitemap.xml');
    }
    return NextResponse.json({ message: 'Notice sync completed.', data: result });
  } catch (error) {
    console.error('Notice sync failed:', error);
    return NextResponse.json(
      { error: 'Notice sync failed.', details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  return GET(request);
}
