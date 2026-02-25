import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { TurfWithDetails } from '@/types/database';

/**
 * GET /api/turf/[id]
 * Returns detailed information about a specific turf
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: turfId } = await params;

    // Fetch turf
    const { data: turf, error: turfError } = await supabase
      .from('turfs')
      .select('*')
      .eq('id', turfId)
      .single();

    if (turfError || !turf) {
      return NextResponse.json(
        { error: 'Turf not found' },
        { status: 404 }
      );
    }

    // Fetch city
    const { data: city } = await supabase
      .from('cities')
      .select('*')
      .eq('id', turf.city_id)
      .single();

    // Fetch images
    const { data: images } = await supabase
      .from('turf_images')
      .select('*')
      .eq('turf_id', turfId)
      .order('display_order', { ascending: true });

    // Fetch slot templates
    const { data: slotTemplates } = await supabase
      .from('slot_templates')
      .select('*')
      .eq('turf_id', turfId)
      .eq('is_active', true)
      .order('start_time', { ascending: true });

    const turfWithDetails: TurfWithDetails = {
      ...turf,
      city: city || undefined,
      images: images || [],
      slot_templates: slotTemplates || [],
    };

    return NextResponse.json({ turf: turfWithDetails });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}