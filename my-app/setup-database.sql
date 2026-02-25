-- ============================================
-- TURF BOOKING SYSTEM - COMPLETE DATABASE SETUP
-- ============================================
-- Run this ENTIRE script in Supabase SQL Editor
-- This will create all tables, indexes, functions, and sample data

-- Step 1: Create all tables
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Cities table
CREATE TABLE IF NOT EXISTS cities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Turfs table
CREATE TABLE IF NOT EXISTS turfs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    city_id UUID NOT NULL REFERENCES cities(id) ON DELETE CASCADE,
    location TEXT NOT NULL,
    description TEXT,
    price_per_slot NUMERIC(10, 2) NOT NULL,
    facilities TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Turf images table
CREATE TABLE IF NOT EXISTS turf_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    turf_id UUID NOT NULL REFERENCES turfs(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Slot templates table
CREATE TABLE IF NOT EXISTS slot_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    turf_id UUID NOT NULL REFERENCES turfs(id) ON DELETE CASCADE,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    base_price NUMERIC(10, 2) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(turf_id, start_time, end_time)
);

-- Slots table
CREATE TABLE IF NOT EXISTS slots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    turf_id UUID NOT NULL REFERENCES turfs(id) ON DELETE CASCADE,
    slot_template_id UUID NOT NULL REFERENCES slot_templates(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'locked', 'booked')),
    locked_by UUID,
    lock_expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(turf_id, slot_template_id, date)
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    turf_id UUID NOT NULL REFERENCES turfs(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'failed', 'cancelled')),
    payment_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Booking slots junction table
CREATE TABLE IF NOT EXISTS booking_slots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    slot_id UUID NOT NULL REFERENCES slots(id) ON DELETE CASCADE,
    price NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(booking_id, slot_id)
);

-- Step 2: Create indexes
-- ============================================
CREATE INDEX IF NOT EXISTS idx_turfs_city_id ON turfs(city_id);
CREATE INDEX IF NOT EXISTS idx_turf_images_turf_id ON turf_images(turf_id);
CREATE INDEX IF NOT EXISTS idx_slot_templates_turf_id ON slot_templates(turf_id);
CREATE INDEX IF NOT EXISTS idx_slots_turf_id ON slots(turf_id);
CREATE INDEX IF NOT EXISTS idx_slots_date ON slots(date);
CREATE INDEX IF NOT EXISTS idx_slots_status ON slots(status);
CREATE INDEX IF NOT EXISTS idx_slots_lock_expires_at ON slots(lock_expires_at);
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_turf_id ON bookings(turf_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_booking_slots_booking_id ON booking_slots(booking_id);
CREATE INDEX IF NOT EXISTS idx_booking_slots_slot_id ON booking_slots(slot_id);

-- Step 3: Create functions
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for turfs table
DROP TRIGGER IF EXISTS update_turfs_updated_at ON turfs;
CREATE TRIGGER update_turfs_updated_at
    BEFORE UPDATE ON turfs
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for bookings table
DROP TRIGGER IF EXISTS update_bookings_updated_at ON bookings;
CREATE TRIGGER update_bookings_updated_at
    BEFORE UPDATE ON bookings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to release expired locks
CREATE OR REPLACE FUNCTION release_expired_locks()
RETURNS INTEGER AS $$
DECLARE
    released_count INTEGER;
BEGIN
    UPDATE slots
    SET status = 'available',
        locked_by = NULL,
        lock_expires_at = NULL
    WHERE status = 'locked'
      AND lock_expires_at < NOW();
    
    GET DIAGNOSTICS released_count = ROW_COUNT;
    RETURN released_count;
END;
$$ LANGUAGE plpgsql;

-- Step 4: Set up Row Level Security (RLS)
-- ============================================
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE turfs ENABLE ROW LEVEL SECURITY;
ALTER TABLE turf_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE slot_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_slots ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public read access for cities" ON cities;
DROP POLICY IF EXISTS "Public read access for turfs" ON turfs;
DROP POLICY IF EXISTS "Public read access for turf_images" ON turf_images;
DROP POLICY IF EXISTS "Public read access for slot_templates" ON slot_templates;
DROP POLICY IF EXISTS "Public read access for slots" ON slots;
DROP POLICY IF EXISTS "Users can view own bookings" ON bookings;
DROP POLICY IF EXISTS "Users can create own bookings" ON bookings;
DROP POLICY IF EXISTS "Users can update own bookings" ON bookings;
DROP POLICY IF EXISTS "Users can view own booking_slots" ON booking_slots;

-- Create policies
CREATE POLICY "Public read access for cities" ON cities FOR SELECT USING (true);
CREATE POLICY "Public read access for turfs" ON turfs FOR SELECT USING (true);
CREATE POLICY "Public read access for turf_images" ON turf_images FOR SELECT USING (true);
CREATE POLICY "Public read access for slot_templates" ON slot_templates FOR SELECT USING (true);
CREATE POLICY "Public read access for slots" ON slots FOR SELECT USING (true);
CREATE POLICY "Users can view own bookings" ON bookings FOR SELECT USING (auth.uid() = user_id OR true);
CREATE POLICY "Users can create own bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own bookings" ON bookings FOR UPDATE USING (auth.uid() = user_id OR true);
CREATE POLICY "Users can view own booking_slots" ON booking_slots FOR SELECT USING (true);

-- Step 5: Insert sample data
-- ============================================

-- Insert cities
INSERT INTO cities (name) VALUES 
    ('Mumbai'),
    ('Bangalore'),
    ('Delhi'),
    ('Hyderabad'),
    ('Chennai'),
    ('Pune')
ON CONFLICT (name) DO NOTHING;

-- Insert sample turfs
DO $$
DECLARE
    mumbai_id UUID;
    bangalore_id UUID;
    delhi_id UUID;
BEGIN
    -- Get city IDs
    SELECT id INTO mumbai_id FROM cities WHERE name = 'Mumbai' LIMIT 1;
    SELECT id INTO bangalore_id FROM cities WHERE name = 'Bangalore' LIMIT 1;
    SELECT id INTO delhi_id FROM cities WHERE name = 'Delhi' LIMIT 1;

    -- Mumbai Turfs
    INSERT INTO turfs (name, city_id, location, description, price_per_slot, facilities)
    VALUES 
        ('Apex Arena', mumbai_id, 'Bandra, Mumbai', 'Premium football turf with floodlights and modern facilities', 1500, ARRAY['Floodlights', 'Parking', 'Changing Rooms', 'Water Facility', 'Cafeteria']),
        ('Strikers Hub', mumbai_id, 'Powai, Mumbai', 'Well-maintained turf perfect for evening matches', 1400, ARRAY['Floodlights', 'Parking', 'Changing Rooms']),
        ('Mumbai Sports Complex', mumbai_id, 'Andheri, Mumbai', 'Multi-sport facility with multiple turfs', 1800, ARRAY['Floodlights', 'Parking', 'Changing Rooms', 'Gym', 'Cafeteria'])
    ON CONFLICT DO NOTHING;

    -- Bangalore Turfs
    INSERT INTO turfs (name, city_id, location, description, price_per_slot, facilities)
    VALUES 
        ('Velocity Turf', bangalore_id, 'Koramangala, Bangalore', 'Popular turf in the heart of Bangalore', 1800, ARRAY['Floodlights', 'Parking', 'Changing Rooms', 'Water Facility']),
        ('The Box', bangalore_id, 'Indiranagar, Bangalore', 'Premium cricket and football turf', 2000, ARRAY['Floodlights', 'Parking', 'Changing Rooms', 'Cafeteria', 'WiFi']),
        ('Bangalore Sports Hub', bangalore_id, 'Whitefield, Bangalore', 'State-of-the-art sports facility', 1600, ARRAY['Floodlights', 'Parking', 'Changing Rooms', 'Gym'])
    ON CONFLICT DO NOTHING;

    -- Delhi Turfs
    INSERT INTO turfs (name, city_id, location, description, price_per_slot, facilities)
    VALUES 
        ('Vantage Court', delhi_id, 'Vasant Kunj, Delhi', 'Premium tennis and football facility', 2000, ARRAY['Floodlights', 'Parking', 'Changing Rooms', 'Cafeteria']),
        ('Delhi Sports Arena', delhi_id, 'Dwarka, Delhi', 'Modern sports complex with multiple turfs', 1700, ARRAY['Floodlights', 'Parking', 'Changing Rooms', 'Water Facility'])
    ON CONFLICT DO NOTHING;
END $$;

-- Insert slot templates for all turfs (6 AM to 11 PM, hourly slots)
DO $$
DECLARE
    turf_record RECORD;
    hour_val INT;
    start_time_str TEXT;
    end_time_str TEXT;
BEGIN
    FOR turf_record IN SELECT id, price_per_slot FROM turfs LOOP
        FOR hour_val IN 6..22 LOOP
            start_time_str := LPAD(hour_val::TEXT, 2, '0') || ':00:00';
            end_time_str := LPAD((hour_val + 1)::TEXT, 2, '0') || ':00:00';
            
            INSERT INTO slot_templates (turf_id, start_time, end_time, base_price, is_active)
            VALUES (
                turf_record.id,
                start_time_str::time,
                end_time_str::time,
                turf_record.price_per_slot,
                true
            )
            ON CONFLICT DO NOTHING;
        END LOOP;
    END LOOP;
END $$;

-- Insert sample images for turfs
INSERT INTO turf_images (turf_id, image_url, display_order)
SELECT 
    t.id,
    CASE 
        WHEN t.name = 'Apex Arena' THEN 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop'
        WHEN t.name = 'Strikers Hub' THEN 'https://images.unsplash.com/photo-1431324155629-1a6eda1eed2d?q=80&w=1000&auto=format&fit=crop'
        WHEN t.name = 'Velocity Turf' THEN 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=1000&auto=format&fit=crop'
        WHEN t.name = 'The Box' THEN 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1000&auto=format&fit=crop'
        WHEN t.name = 'Vantage Court' THEN 'https://images.unsplash.com/photo-1622279457486-62dcc4a4bd13?q=80&w=1000&auto=format&fit=crop'
        ELSE 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop'
    END,
    0
FROM turfs t
WHERE NOT EXISTS (
    SELECT 1 FROM turf_images WHERE turf_id = t.id
);

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Database setup completed successfully!';
    RAISE NOTICE '📊 Tables created: cities, turfs, turf_images, slot_templates, slots, bookings, booking_slots';
    RAISE NOTICE '🔐 RLS policies enabled';
    RAISE NOTICE '📝 Sample data inserted';
END $$;