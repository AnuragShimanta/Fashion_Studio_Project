/**
 * supabase-client.js
 * Browser-side Supabase client — uses the public anon key.
 * Safe to use in React components / pages (client-side only).
 * The service key in supabase.js must NEVER be used client-side.
 */
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
