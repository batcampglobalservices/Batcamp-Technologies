"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { authClient, db, isAuthConfigured } from "@/lib/supabase/server";
import { isAdminEmail, requireAdmin } from "@/lib/admin/auth";
import { rateLimiter } from "@/lib/request";

export type LoginState = { error?: string } | undefined;

const loginLimited = rateLimiter(8, 15 * 60 * 1000);

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email."),
  password: z.string().min(1, "Enter your password."),
});

export async function signIn(_: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAuthConfigured) return { error: "Admin sign-in is not configured yet." };

  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid details." };

  const { email, password } = parsed.data;
  if (loginLimited(email.toLowerCase())) return { error: "Too many attempts. Try again in a few minutes." };

  // Same message for every failure, so the form never reveals which emails are admins.
  const generic = { error: "Those details didn't work." };
  if (!isAdminEmail(email)) return generic;

  const supabase = await authClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return generic;

  redirect("/admin");
}

export async function signOut() {
  if (isAuthConfigured) {
    const supabase = await authClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "in_progress", "replied", "archived"]),
  notes: z.string().max(5000).optional(),
});

export async function updateEnquiry(formData: FormData) {
  await requireAdmin();
  const parsed = updateSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
    notes: formData.get("notes") ?? undefined,
  });
  if (!parsed.success) throw new Error("Invalid update");

  const { id, status, notes } = parsed.data;
  const { error } = await db()
    .from("enquiries")
    .update({ status, ...(notes !== undefined ? { notes } : {}) })
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin", "layout");
}
