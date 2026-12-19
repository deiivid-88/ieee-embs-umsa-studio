import { createClient } from '@supabase/supabase-js';

const FALLBACK_URL = 'https://ddqryurofvxcvsjvnrpg.supabase.co';
const FALLBACK_PUBLISHABLE_KEY = 'sb_publishable_OJ2_SfgcNdLbQf4MzFRO_w_wv7e2To_';

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || FALLBACK_URL;
export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || FALLBACK_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;
