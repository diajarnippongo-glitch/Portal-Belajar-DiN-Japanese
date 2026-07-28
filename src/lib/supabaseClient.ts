import { createClient } from '@supabase/supabase-js';

// Replace these placeholder values with your real Supabase project credentials
// when you are ready to connect. You can find them in your Supabase dashboard:
// Project Settings -> API -> Project URL and anon public key.
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://hpcxauyodqmmitzzltme.supabase.co/rest/v1/';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'sb_publishable_eF6bFvpML24sOjoK7Utv-w_R13CdjvP';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured =
  supabaseUrl !== 'https://hpcxauyodqmmitzzltme.supabase.co/rest/v1/' &&
  supabaseAnonKey !== 'sb_publishable_eF6bFvpML24sOjoK7Utv-w_R13CdjvP';
