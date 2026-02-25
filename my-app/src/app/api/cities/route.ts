import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { City } from '@/types/database';

/**
 * GET /api/cities
 * Returns all cities
 */
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('cities')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('Error fetching cities:', error);
      return NextResponse.json(
        { error: 'Failed to fetch cities' },
        { status: 500 }
      );
    }

    return NextResponse.json({ cities: data as City[] });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}