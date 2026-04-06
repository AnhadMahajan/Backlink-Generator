import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

export function getSupabaseBrowserClient() {
  if (!env.hasSupabase || !env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) {
    return null;
  }

  return createBrowserClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY);
}
