'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function BookingSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookingId = searchParams.get('booking_id');

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, [bookingId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-card rounded-3xl shadow-2xl p-8 text-center border border-border/50">
        <div className="mb-6">
          <div className="mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
            <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-3">Booking Confirmed!</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Your turf booking has been successfully confirmed. Get ready to play!
        </p>

        {bookingId && (
          <div className="bg-muted rounded-2xl p-4 mb-8">
            <p className="text-sm text-muted-foreground mb-1">Booking ID</p>
            <p className="font-mono text-sm font-semibold text-foreground">{bookingId}</p>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={() => router.push('/')}
            className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Book Another Turf
          </button>
          <button
            onClick={() => router.push('/bookings')}
            className="w-full h-12 rounded-2xl bg-muted text-foreground font-semibold hover:bg-muted/80 transition-colors"
          >
            View My Bookings
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <BookingSuccessContent />
    </Suspense>
  );
}