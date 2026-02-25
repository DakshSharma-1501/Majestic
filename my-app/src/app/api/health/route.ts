import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

/**
 * GET /api/health
 * Health check endpoint to verify database connection
 */
export async function GET() {
  try {
    // Test database connection by querying cities table
    const { data, error } = await supabase
      .from('cities')
      .select('count')
      .limit(1);

    if (error) {
      // Check if it's a "table not found" error
      if (error.code === 'PGRST205' || error.message.includes('schema cache')) {
        return NextResponse.json(
          {
            status: 'error',
            message: 'Database tables not found. Please run setup-database.sql in Supabase SQL Editor.',
            error: error.message,
            code: error.code,
          },
          { status: 503 }
        );
      }

      return NextResponse.json(
        {
          status: 'error',
          message: 'Database connection error',
          error: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      status: 'ok',
      message: 'Database connection successful',
      tables_exist: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Unexpected error',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}