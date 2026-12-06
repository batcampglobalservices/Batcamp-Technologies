"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { BarChart3, Briefcase, Handshake, Inbox, LayoutDashboard, MessageSquare, Building2 } from "lucide-react";
import { cn } from "@/lib/cn";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/visits", label: "Visits", icon: BarChart3 },
  { href: "/admin/enquiries", label: "All enquiries", icon: Inbox },
  { href: "/admin/enquiries?type=project", label: "Projects", icon: Briefcase, type: "project" },
  { href: "/admin/enquiries?type=partnership", label: "Partnerships", icon: Handshake, type: "partnership" },
  { href: "/admin/enquiries?type=business", label: "Business", icon: Building2, type: "business" },
  { href: "/admin/enquiries?type=general", label: "Contacts", icon: MessageSquare, type: "general" },
];

export function AdminNav() {
  const pathname = usePathname();
  const type = useSearchParams().get("type");

  return (
    <nav aria-label="Admin">
      <ul className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
        {items.map((it) => {
          const active =
            it.href === "/admin"
              ? pathname === "/admin"
              : it.type
                ? pathname.startsWith("/admin/enquiries") && type === it.type
                : it.href === "/admin/enquiries"
                  ? pathname.startsWith("/admin/enquiries") && !type
                  : pathname.startsWith(it.href);
          const Icon = it.icon;
          return (
            <li key={it.href} className="shrink-0">
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 whitespace-nowrap rounded-md px-3 py-2 text-[14px] transition-colors",
                  active ? "bg-white text-black" : "text-white/70 hover:bg-white/[0.06] hover:text-white",
                )}
              >
                <Icon aria-hidden className="size-4" strokeWidth={1.5} />
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
