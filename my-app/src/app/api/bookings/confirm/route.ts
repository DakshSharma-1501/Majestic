import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { ConfirmBookingRequest } from '@/types/database';

/**
 * POST /api/bookings/confirm
 * Confirms a booking after successful payment
 * Body: { booking_id: string, payment_id: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body: ConfirmBookingRequest = await request.json();
    const { booking_id, payment_id } = body;

    if (!booking_id || !payment_id) {
      return NextResponse.json(
        { error: 'booking_id and payment_id are required' },
        { status: 400 }
      );
    }

    // Fetch booking
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', booking_id)
      .single();

    if (bookingError || !booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    if (booking.status !== 'pending') {
      return NextResponse.json(
        { error: `Booking is already ${booking.status}` },
        { status: 409 }
      );
    }

    // Fetch booking slots
    const { data: bookingSlots, error: bookingSlotsError } = await supabase
      .from('booking_slots')
      .select('slot_id')
      .eq('booking_id', booking_id);

    if (bookingSlotsError) {
      console.error('Error fetching booking slots:', bookingSlotsError);
      return NextResponse.json(
        { error: 'Failed to fetch booking slots' },
        { status: 500 }
      );
    }

    const slotIds = bookingSlots?.map((bs) => bs.slot_id) || [];

    // Update booking status
    const { data: updatedBooking, error: updateBookingError } = await supabase
      .from('bookings')
      .update({
        status: 'confirmed',
        payment_id,
      })
      .eq('id', booking_id)
      .select()
      .single();

    if (updateBookingError) {
      console.error('Error updating booking:', updateBookingError);
      return NextResponse.json(
        { error: 'Failed to update booking' },
        { status: 500 }
      );
    }

    // Update slots status to booked
    const { error: updateSlotsError } = await supabase
      .from('slots')
      .update({
        status: 'booked',
        locked_by: null,
        lock_expires_at: null,
      })
      .in('id', slotIds);

    if (updateSlotsError) {
      console.error('Error updating slots:', updateSlotsError);
      // Rollback booking status
      await supabase
        .from('bookings')
        .update({ status: 'pending', payment_id: null })
        .eq('id', booking_id);
      return NextResponse.json(
        { error: 'Failed to update slots' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Booking confirmed successfully',
      booking: updatedBooking,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}