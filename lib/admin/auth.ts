import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { authClient, isAuthConfigured } from "@/lib/supabase/server";

/** Comma-separated allowlist of admin emails, e.g. "founder@batcamp.tech,ops@batcamp.tech". */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | undefined | null) {
  return !!email && adminEmails().includes(email.toLowerCase());
}

/**
 * Returns the signed-in admin, or null. `getUser()` re-validates the session
 * with Supabase on every call, so a forged or expired cookie is rejected.
 */
export const getAdmin = cache(async () => {
  if (!isAuthConfigured) return null;
  const supabase = await authClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user || !isAdminEmail(data.user.email)) return null;
  return data.user;
});

/** Guard for admin pages, route handlers and server actions. */
export async function requireAdmin() {
  const user = await getAdmin();
  if (!user) redirect("/admin/login");
  return user;
}
