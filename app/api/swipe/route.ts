import { NextRequest, NextResponse } from 'next/server';
import { recordUserSwipe } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { targetProfileId, action } = body;

    if (!targetProfileId || typeof targetProfileId !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid targetProfileId' },
        { status: 400 }
      );
    }

    if (action !== 'like' && action !== 'pass') {
      return NextResponse.json(
        { error: 'Action must be either "like" or "pass"' },
        { status: 400 }
      );
    }

    const result = recordUserSwipe(targetProfileId, action);

    if (result.error) {
      const status = result.error === 'Profile not found' ? 404 : 400;
      return NextResponse.json({ error: result.error }, { status });
    }

    return NextResponse.json({
      success: true,
      matched: result.matched,
      match: result.match || null,
    });
  } catch (error) {
    console.error('Error processing swipe:', error);
    return NextResponse.json(
      { error: 'Invalid JSON body or internal error' },
      { status: 400 }
    );
  }
}
