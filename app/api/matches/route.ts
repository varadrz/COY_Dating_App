import { NextResponse } from 'next/server';
import { getMatchesForUser } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const matches = getMatchesForUser();
    return NextResponse.json(
      { matches },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching matches:', error);
    return NextResponse.json(
      { error: 'Internal server error while fetching matches' },
      { status: 500 }
    );
  }
}
