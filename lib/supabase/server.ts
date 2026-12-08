import "server-only";

import { auth } from "@clerk/nextjs/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getRequiredEnv } from "@/lib/env";

/**
 * Create a request-scoped Supabase client whose API requests carry the current
 * Clerk session token. Supabase Auth sessions remain owned by Clerk.
 */
export function createSupabaseServerClient(): SupabaseClient {
  return createClient(
    getRequiredEnv("NEXT_PUBLIC_SUPABASE_URL"),
    getRequiredEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
    {
      async accessToken(): Promise<string | null> {
        const session = await auth();
        return session.getToken();
      },
    },
  );
}
