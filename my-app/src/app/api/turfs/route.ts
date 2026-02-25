import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { Turf, TurfImage } from '@/types/database';

/**
 * GET /api/turfs?city_id=<uuid>
 * Returns all turfs filtered by city_id (optional)
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const cityId = searchParams.get('city_id');

    let query = supabase
      .from('turfs')
      .select('*')
      .order('created_at', { ascending: false });

    if (cityId) {
      query = query.eq('city_id', cityId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching turfs:', error);
      return NextResponse.json(
        { error: 'Failed to fetch turfs' },
        { status: 500 }
      );
    }

    // Fetch images for each turf
    const turfsWithImages = await Promise.all(
      (data || []).map(async (turf) => {
        const { data: images } = await supabase
          .from('turf_images')
          .select('*')
          .eq('turf_id', turf.id)
          .order('display_order', { ascending: true });

        return {
          ...turf,
          images: images || [],
        };
      })
    );

    return NextResponse.json({ turfs: turfsWithImages });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}