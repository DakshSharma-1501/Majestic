import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { Slot, SlotTemplate } from '@/types/database';

/**
 * GET /api/slots?turf_id=<uuid>&date=<YYYY-MM-DD>
 * Returns available slots for a specific turf and date
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const turfId = searchParams.get('turf_id');
    const date = searchParams.get('date');

    if (!turfId || !date) {
      return NextResponse.json(
        { error: 'turf_id and date are required' },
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

    // Fetch slots for the given turf and date
    const { data: slots, error: slotsError } = await supabase
      .from('slots')
      .select('*')
      .eq('turf_id', turfId)
      .eq('date', date)
      .order('slot_template_id', { ascending: true });

    if (slotsError) {
      console.error('Error fetching slots:', slotsError);
      // Check if it's a table not found error
      if (slotsError.code === 'PGRST205' || slotsError.message.includes('schema cache')) {
        return NextResponse.json(
          { 
            error: 'Database tables not found. Please run setup-database.sql in Supabase SQL Editor.',
            details: slotsError.message,
            code: slotsError.code
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { 
          error: 'Failed to fetch slots',
          details: slotsError.message,
          code: slotsError.code
        },
        { status: 500 }
      );
    }

    // If no slots exist for this date, generate them from slot templates
    if (!slots || slots.length === 0) {
      // Fetch slot templates for this turf
      const { data: templates, error: templatesError } = await supabase
        .from('slot_templates')
        .select('*')
        .eq('turf_id', turfId)
        .eq('is_active', true)
        .order('start_time', { ascending: true });

      if (templatesError) {
        console.error('Error fetching slot templates:', templatesError);
        // Check if it's a table not found error
        if (templatesError.code === 'PGRST205' || templatesError.message.includes('schema cache')) {
          return NextResponse.json(
            { 
              error: 'Database tables not found. Please run setup-database.sql in Supabase SQL Editor.',
              details: templatesError.message,
              code: templatesError.code
            },
            { status: 503 }
          );
        }
        return NextResponse.json(
          { 
            error: 'Failed to fetch slot templates',
            details: templatesError.message,
            code: templatesError.code
          },
          { status: 500 }
        );
      }

      // Generate slots from templates
      if (templates && templates.length > 0) {
        const newSlots = templates.map((template: SlotTemplate) => ({
          turf_id: turfId,
          slot_template_id: template.id,
          date: date,
          price: template.base_price,
          status: 'available' as const,
          locked_by: null,
          lock_expires_at: null,
        }));

        const { data: insertedSlots, error: insertError } = await supabase
          .from('slots')
          .insert(newSlots)
          .select();

        if (insertError) {
          console.error('Error creating slots:', insertError);
          console.error('Insert error details:', JSON.stringify(insertError, null, 2));
          console.error('Trying to insert slots:', JSON.stringify(newSlots, null, 2));
          
          // Check for specific error types
          if (insertError.code === '23505') {
            // Unique constraint violation - slots might already exist, try to fetch them
            const { data: existingSlots } = await supabase
              .from('slots')
              .select('*')
              .eq('turf_id', turfId)
              .eq('date', date);
            
            if (existingSlots && existingSlots.length > 0) {
              // Slots exist, fetch them with templates
              const slotsWithTemplates = await Promise.all(
                existingSlots.map(async (slot: Slot) => {
                  const { data: template } = await supabase
                    .from('slot_templates')
                    .select('*')
                    .eq('id', slot.slot_template_id)
                    .single();

                  return {
                    ...slot,
                    slot_template: template,
                  };
                })
              );
              return NextResponse.json({ slots: slotsWithTemplates });
            }
          }
          
          return NextResponse.json(
            { 
              error: 'Failed to create slots',
              details: insertError.message,
              code: insertError.code,
              hint: insertError.hint || 'Make sure slot_templates exist for this turf. Run insert-dummy-slots.sql to create test slots.'
            },
            { status: 500 }
          );
        }

        // Fetch slot templates for response
        const slotsWithTemplates = await Promise.all(
          (insertedSlots || []).map(async (slot) => {
            const { data: template } = await supabase
              .from('slot_templates')
              .select('*')
              .eq('id', slot.slot_template_id)
              .single();

            return {
              ...slot,
              slot_template: template,
            };
          })
        );

        return NextResponse.json({ slots: slotsWithTemplates });
      } else {
        // No slot templates found for this turf
        return NextResponse.json(
          { 
            error: 'No slot templates found for this turf. Please add slot templates in the database.',
            slots: []
          },
          { status: 404 }
        );
      }
    }

    // Fetch slot templates for existing slots
    const slotsWithTemplates = await Promise.all(
      (slots || []).map(async (slot: Slot) => {
        const { data: template } = await supabase
          .from('slot_templates')
          .select('*')
          .eq('id', slot.slot_template_id)
          .single();

        return {
          ...slot,
          slot_template: template,
        };
      })
    );

    return NextResponse.json({ slots: slotsWithTemplates });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}