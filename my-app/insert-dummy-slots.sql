-- ============================================
-- INSERT DUMMY SLOTS FOR TESTING
-- ============================================
-- Run this script to create slots for the next 7 days for all turfs
-- This ensures slots are available immediately for testing

-- Insert slots for the next 7 days for all turfs
DO $$
DECLARE
    turf_record RECORD;
    template_record RECORD;
    date_val DATE;
    slot_date DATE;
    days_ahead INT;
BEGIN
    -- Loop through all turfs
    FOR turf_record IN SELECT id FROM turfs LOOP
        -- Loop through slot templates for this turf
        FOR template_record IN 
            SELECT id, start_time, end_time, base_price 
            FROM slot_templates 
            WHERE turf_id = turf_record.id AND is_active = true
        LOOP
            -- Create slots for the next 7 days
            FOR days_ahead IN 0..6 LOOP
                slot_date := CURRENT_DATE + days_ahead;
                
                -- Insert slot if it doesn't exist
                INSERT INTO slots (
                    turf_id,
                    slot_template_id,
                    date,
                    price,
                    status,
                    locked_by,
                    lock_expires_at
                )
                VALUES (
                    turf_record.id,
                    template_record.id,
                    slot_date,
                    template_record.base_price,
                    'available',
                    NULL,
                    NULL
                )
                ON CONFLICT (turf_id, slot_template_id, date) DO NOTHING;
            END LOOP;
        END LOOP;
    END LOOP;
    
    RAISE NOTICE '✅ Dummy slots inserted successfully for next 7 days!';
END $$;

-- Verify slots were created
SELECT 
    t.name as turf_name,
    COUNT(s.id) as total_slots,
    COUNT(CASE WHEN s.status = 'available' THEN 1 END) as available_slots,
    MIN(s.date) as earliest_date,
    MAX(s.date) as latest_date
FROM turfs t
LEFT JOIN slots s ON t.id = s.turf_id
GROUP BY t.id, t.name
ORDER BY t.name;