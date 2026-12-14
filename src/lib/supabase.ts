import { createClient } from "@supabase/supabase-js";

/**
 * Server-side client for public, read-only data (Server Components).
 * Public access is governed by RLS policies.
 */
export function createServerSupabaseClient() {
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!
  );
}
