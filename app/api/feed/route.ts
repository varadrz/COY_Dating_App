import { NextResponse } from 'next/server';
import { getFeedForUser } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const profiles = getFeedForUser();
    return NextResponse.json(
      { profiles },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching feed:', error);
    return NextResponse.json(
      { error: 'Internal server error while fetching feed' },
      { status: 500 }
    );
  }
}
