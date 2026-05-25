import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  'https://vylvnkdixdktmvopbuit.supabase.co';

const supabaseAnonKey =
  'sb_publishable_0n9qtoXgoc2HIrCp0DiQkw_bwiztD8y';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);