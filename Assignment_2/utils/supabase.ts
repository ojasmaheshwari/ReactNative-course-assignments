import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim() ?? '';

function validateConfig(url: string, key: string): string | null {
  const missing: string[] = [];
  if (!url) {
    missing.push('EXPO_PUBLIC_SUPABASE_URL');
  }
  if (!key) {
    missing.push('EXPO_PUBLIC_SUPABASE_KEY');
  }

  if (missing.length > 0) {
    return `Missing Supabase configuration (${missing.join(', ')}). Copy .env.example to .env and add your Supabase project URL and publishable key.`;
  }

  if (!url.startsWith('https://') && !url.startsWith('http://')) {
    return 'Invalid EXPO_PUBLIC_SUPABASE_URL. Expected an http(s):// Supabase project URL.';
  }

  return null;
}

export const supabaseConfigError: string | null = validateConfig(supabaseUrl, supabaseKey);

export const supabase: SupabaseClient | null = supabaseConfigError
  ? null
  : createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
