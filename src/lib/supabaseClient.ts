import { createClient } from '@supabase/supabase-js';

// Replace these placeholder values with your real Supabase project credentials
// when you are ready to connect. You can find them in your Supabase dashboard:
// Project Settings -> API -> Project URL and anon public key.
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://hpcxauyodqmmitzzltme.supabase.co/rest/v1/';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhwY3hhdXlvZHFtbWl0enpsdG1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5OTM2OTMsImV4cCI6MjEwMDU2OTY5M30.-9SE7elnD70xqKv0ytBF6ti7M8c3nkQ_xwbl6bbqNxM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured =
  supabaseUrl !== 'https://hpcxauyodqmmitzzltme.supabase.co/rest/v1/' &&
  supabaseAnonKey !== 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhwY3hhdXlvZHFtbWl0enpsdG1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5OTM2OTMsImV4cCI6MjEwMDU2OTY5M30.-9SE7elnD70xqKv0ytBF6ti7M8c3nkQ_xwbl6bbqNxM';
