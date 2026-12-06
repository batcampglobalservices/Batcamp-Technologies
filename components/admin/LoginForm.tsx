"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { signIn, type LoginState } from "@/lib/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(signIn, undefined);

  const input =
    "mt-2 h-12 w-full rounded-md border border-line-strong bg-surface px-4 text-[15px] text-white outline-none transition-colors focus:border-white";

  return (
    <form action={action} className="mt-10 flex flex-col gap-5">
      <label className="eyebrow text-muted">
        Email
        <input name="email" type="email" autoComplete="username" required className={input} />
      </label>
      <label className="eyebrow text-muted">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={input} />
      </label>
      {state?.error && (
        <p role="alert" className="rounded-md border border-white/25 bg-surface px-4 py-3 text-[14px]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-medium text-black transition-opacity disabled:opacity-60"
      >
        {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
