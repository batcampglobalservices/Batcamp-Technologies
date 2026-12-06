import { LogoMark } from "@/components/ui/Logo";

/** Shown when the admin is opened before Supabase has been configured. */
export function SetupNotice() {
  const steps = [
    ["Create a Supabase project", "supabase.com → New project."],
    ["Run the migrations", "Paste supabase/migrations/0001_init.sql, then 0002_admin_functions.sql, into the SQL editor and run them."],
    ["Create your admin user", "Authentication → Users → Add user (email + password). Turn off public sign-ups."],
    [
      "Set environment variables",
      "NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, ADMIN_EMAILS (comma-separated), ANALYTICS_SALT.",
    ],
    ["Redeploy", "Then sign in at /admin/login."],
  ];
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-6 py-20">
      <LogoMark className="h-6 w-auto" />
      <p className="eyebrow mt-10 text-muted">Admin setup</p>
      <h1 className="display mt-4 text-4xl">Connect Supabase to enable the admin.</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">
        The dashboard, enquiry storage and visit analytics run on Supabase. Nothing is stored until it is configured.
      </p>
      <ol className="mt-10 border-t border-line">
        {steps.map(([t, b], i) => (
          <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-line py-5">
            <span className="eyebrow pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="text-[15px] font-medium">{t}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-muted">{b}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
