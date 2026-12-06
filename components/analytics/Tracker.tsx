"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Sends one anonymous page-view beacon per route change.
 * Honours Do Not Track and Global Privacy Control. No cookies.
 */
export function Tracker() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || last.current === pathname) return;
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.doNotTrack === "1" || nav.globalPrivacyControl) return;

    const isFirst = last.current === null;
    last.current = pathname;
    const params = new URLSearchParams(window.location.search);
    const payload = JSON.stringify({
      path: pathname,
      referrer: isFirst ? document.referrer || undefined : undefined,
      utm: params.get("utm_source") || undefined,
    });
    try {
      if (!navigator.sendBeacon?.("/api/track", new Blob([payload], { type: "application/json" }))) {
        fetch("/api/track", { method: "POST", body: payload, keepalive: true }).catch(() => {});
      }
    } catch {}
  }, [pathname]);

  return null;
}
