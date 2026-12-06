"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pb-20 pt-32">
      <p className="eyebrow text-muted">Something went wrong</p>
      <h1 className="display mt-6 text-[clamp(2.21rem,5.18vw,4.32rem)]">
        We hit an <em className="serif text-muted">unexpected error.</em>
      </h1>
      <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
        Please try again. If the problem continues, come back a little later.
      </p>
      <div className="mt-10">
        <Button onClick={reset}>Try again</Button>
      </div>
    </section>
  );
}
