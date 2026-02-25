import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { LockSlotsRequest } from '@/types/database';

/**
 * POST /api/slots/lock
 * Locks slots for 10 minutes for a user
 * Body: { slot_ids: string[], user_id: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body: LockSlotsRequest = await request.json();
    const { slot_ids, user_id } = body;

    if (!slot_ids || !Array.isArray(slot_ids) || slot_ids.length === 0) {
      return NextResponse.json(
        { error: 'slot_ids array is required' },
        { status: 400 }
      );
    }

    if (!user_id) {
      return NextResponse.json(
        { error: 'user_id is required' },
        { status: 400 }
      );
    }

    // Check if slots are available
    const { data: slots, error: fetchError } = await supabase
      .from('slots')
      .select('*')
      .in('id', slot_ids);

    if (fetchError) {
      console.error('Error fetching slots:', fetchError);
      return NextResponse.json(
        { error: 'Failed to fetch slots' },
        { status: 500 }
      );
    }

    if (!slots || slots.length !== slot_ids.length) {
      return NextResponse.json(
        { error: 'Some slots not found' },
        { status: 404 }
      );
    }

    // Check if all slots are available
    const unavailableSlots = slots.filter(
      (slot) => slot.status !== 'available'
    );
    if (unavailableSlots.length > 0) {
      return NextResponse.json(
        {
          error: 'Some slots are not available',
          unavailable_slots: unavailableSlots.map((s) => s.id),
        },
        { status: 409 }
      );
    }

    // Release expired locks first
    await supabase.rpc('release_expired_locks');

    // Lock slots for 10 minutes
    const lockExpiresAt = new Date();
    lockExpiresAt.setMinutes(lockExpiresAt.getMinutes() + 10);

    const { data: updatedSlots, error: updateError } = await supabase
      .from('slots')
      .update({
        status: 'locked',
        locked_by: user_id,
        lock_expires_at: lockExpiresAt.toISOString(),
      })
      .in('id', slot_ids)
      .select();

    if (updateError) {
      console.error('Error locking slots:', updateError);
      return NextResponse.json(
        { error: 'Failed to lock slots' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Slots locked successfully',
      slots: updatedSlots,
      lock_expires_at: lockExpiresAt.toISOString(),
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}