// Database entity types matching Supabase schema

export interface City {
  id: string;
  name: string;
  created_at?: string;
}

export interface Turf {
  id: string;
  name: string;
  city_id: string;
  location: string;
  description: string | null;
  price_per_slot: number;
  facilities: string[] | null;
  created_at?: string;
  updated_at?: string;
}

export interface TurfImage {
  id: string;
  turf_id: string;
  image_url: string;
  display_order: number;
  created_at?: string;
}

export interface SlotTemplate {
  id: string;
  turf_id: string;
  start_time: string; // Time format: "HH:MM:SS"
  end_time: string; // Time format: "HH:MM:SS"
  base_price: number;
  is_active: boolean;
  created_at?: string;
}

export interface Slot {
  id: string;
  turf_id: string;
  slot_template_id: string;
  date: string; // Date format: "YYYY-MM-DD"
  price: number;
  status: 'available' | 'locked' | 'booked';
  locked_by: string | null;
  lock_expires_at: string | null;
  created_at?: string;
}

export interface Booking {
  id: string;
  user_id: string;
  turf_id: string;
  date: string; // Date format: "YYYY-MM-DD"
  total_amount: number;
  status: 'pending' | 'confirmed' | 'failed' | 'cancelled';
  payment_id: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface BookingSlot {
  id: string;
  booking_id: string;
  slot_id: string;
  price: number;
  created_at?: string;
}

// Extended types with relations
export interface TurfWithDetails extends Turf {
  city?: City;
  images?: TurfImage[];
  slot_templates?: SlotTemplate[];
}

export interface SlotWithTemplate extends Slot {
  slot_template?: SlotTemplate;
}

export interface BookingWithDetails extends Booking {
  turf?: Turf;
  slots?: (SlotWithTemplate & { booking_slot?: BookingSlot })[];
}

// Request/Response types for API
export interface LockSlotsRequest {
  slot_ids: string[];
  user_id: string;
}

export interface CreateBookingRequest {
  turf_id: string;
  date: string;
  slot_ids: string[];
  user_id: string;
}

export interface ConfirmBookingRequest {
  booking_id: string;
  payment_id: string;
}