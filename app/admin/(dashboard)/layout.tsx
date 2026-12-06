import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { signOut } from "@/lib/admin/actions";
import { isAuthConfigured } from "@/lib/supabase/server";
import { AdminNav } from "@/components/admin/AdminNav";
import { SetupNotice } from "@/components/admin/SetupNotice";
import { LogoMark } from "@/components/ui/Logo";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isAuthConfigured) return <SetupNotice />;
  const user = await requireAdmin();

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[240px_1fr]">
      <aside className="sticky top-0 z-30 border-b border-line bg-black lg:h-dvh lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col gap-6 p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-3">
              <LogoMark className="h-4 w-auto" />
              <span className="text-[14px] font-medium">Batcamp Admin</span>
            </Link>
            <Link href="/" className="eyebrow text-muted hover:text-white lg:hidden">
              Site ↗
            </Link>
          </div>
          <Suspense>
            <AdminNav />
          </Suspense>
          <div className="mt-auto hidden flex-col gap-3 border-t border-line pt-5 lg:flex">
            <p className="truncate text-[12px] text-muted" title={user.email}>
              {user.email}
            </p>
            <div className="flex items-center justify-between">
              <Link href="/" className="text-[13px] text-muted hover:text-white">
                View site ↗
              </Link>
              <form action={signOut}>
                <button type="submit" className="text-[13px] text-muted underline-offset-4 hover:text-white hover:underline">
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-8 md:px-8 lg:px-12 lg:py-12">
        {children}
        <form action={signOut} className="mt-16 border-t border-line pt-6 lg:hidden">
          <p className="text-[12px] text-muted">{user.email}</p>
          <button type="submit" className="mt-2 text-[13px] underline underline-offset-4">
            Sign out
          </button>
        </form>
      </main>
    </div>
  );
}
