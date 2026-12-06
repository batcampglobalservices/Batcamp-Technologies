import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin/auth";
import { isAuthConfigured } from "@/lib/supabase/server";
import { LoginForm } from "@/components/admin/LoginForm";
import { SetupNotice } from "@/components/admin/SetupNotice";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (!isAuthConfigured) return <SetupNotice />;
  if (await getAdmin()) redirect("/admin");

  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden px-6">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hairline-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div className="w-full max-w-sm">
        <LogoMark className="h-7 w-auto" />
        <p className="eyebrow mt-10 text-muted">Batcamp Admin</p>
        <h1 className="display mt-4 text-4xl">Sign in</h1>
        <p className="mt-3 text-[14px] text-muted">Restricted to authorised Batcamp team members.</p>
        <LoginForm />
      </div>
    </main>
  );
}
