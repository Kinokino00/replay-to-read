import { createClient } from "@supabase/supabase-js";

/** Server-only client with the Supabase Secret key (bypasses RLS). Never import from client code. */
export function createAdminClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
