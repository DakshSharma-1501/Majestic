import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

/**
 * POST /api/slots/release-expired
 * Releases all expired slot locks
 * This should be called periodically (via cron or edge function)
 */
export async function POST() {
  try {
    const { data, error } = await supabase.rpc('release_expired_locks');

    if (error) {
      console.error('Error releasing expired locks:', error);
      return NextResponse.json(
        { error: 'Failed to release expired locks' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Expired locks released successfully',
      released_count: data || 0,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}