// lib/supabase.ts
// -----------------------------------------------------
// This file initializes the Supabase client and exports
// it for use throughout the app. All authentication
// and database interactions will use this instance.
// -----------------------------------------------------

import { createClient } from '@supabase/supabase-js';

// You will replace these with your actual Supabase values
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY as string;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
