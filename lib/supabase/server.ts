import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Supabase's newer key names (publishable / secret) and the legacy ones (anon / service_role) both work.
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

/** True when the database (service role) is configured. */
export const isDatabaseConfigured = Boolean(url && serviceKey);

/** True when admin sign-in (Supabase Auth) is configured. */
export const isAuthConfigured = Boolean(url && anonKey && serviceKey && process.env.ADMIN_EMAILS);

let admin: SupabaseClient | null = null;

/**
 * Service-role client. Bypasses RLS — use ONLY on the server, and only after
 * validating input (public routes) or verifying an admin session (admin pages).
 */
export function db(): SupabaseClient {
  if (!url || !serviceKey) throw new Error("Supabase is not configured");
  admin ??= createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return admin;
}

/** Cookie-bound client used for admin authentication (sign in / session). */
export async function authClient() {
  if (!url || !anonKey) throw new Error("Supabase auth is not configured");
  const store = await cookies();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) store.set(name, value, options);
        } catch {
          // Called from a Server Component — cookies are read-only there; safe to ignore.
        }
      },
    },
  });
}
