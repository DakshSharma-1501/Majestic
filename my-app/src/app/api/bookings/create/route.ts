import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { CreateBookingRequest } from '@/types/database';

/**
 * POST /api/bookings/create
 * Creates a booking with selected slots
 * Body: { turf_id: string, date: string, slot_ids: string[], user_id: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body: CreateBookingRequest = await request.json();
    const { turf_id, date, slot_ids, user_id } = body;

    if (!turf_id || !date || !slot_ids || !user_id) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (!Array.isArray(slot_ids) || slot_ids.length === 0) {
      return NextResponse.json(
        { error: 'slot_ids must be a non-empty array' },
        { status: 400 }
      );
    }

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { error: 'Invalid date format. Use YYYY-MM-DD' },
        { status: 400 }
      );
    }

    // Verify slots are locked by this user
    const { data: slots, error: slotsError } = await supabase
      .from('slots')
      .select('*')
      .in('id', slot_ids);

    if (slotsError) {
      console.error('Error fetching slots:', slotsError);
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

    // Check if slots are locked by this user
    const invalidSlots = slots.filter(
      (slot) => slot.status !== 'locked' || slot.locked_by !== user_id
    );
    if (invalidSlots.length > 0) {
      return NextResponse.json(
        {
          error: 'Some slots are not locked by you',
          invalid_slots: invalidSlots.map((s) => s.id),
        },
        { status: 409 }
      );
    }

    // Calculate total amount
    const totalAmount = slots.reduce((sum, slot) => sum + Number(slot.price), 0);

    // Create booking
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        user_id,
        turf_id,
        date,
        total_amount: totalAmount,
        status: 'pending',
      })
      .select()
      .single();

    if (bookingError) {
      console.error('Error creating booking:', bookingError);
      return NextResponse.json(
        { error: 'Failed to create booking' },
        { status: 500 }
      );
    }

    // Create booking_slots entries
    const bookingSlots = slots.map((slot) => ({
      booking_id: booking.id,
      slot_id: slot.id,
      price: slot.price,
    }));

    const { error: bookingSlotsError } = await supabase
      .from('booking_slots')
      .insert(bookingSlots);

    if (bookingSlotsError) {
      console.error('Error creating booking slots:', bookingSlotsError);
      // Rollback booking
      await supabase.from('bookings').delete().eq('id', booking.id);
      return NextResponse.json(
        { error: 'Failed to create booking slots' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}