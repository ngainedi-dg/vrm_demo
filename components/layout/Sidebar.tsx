"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Building2, FileText, ListChecks, BarChart3, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { AvatarInitials } from "@/components/shared/AvatarInitials";
import { CURRENT_USER } from "@/lib/seed/users";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/vendors", label: "Vendors", icon: Building2 },
  { href: "/contracts", label: "Contracts", icon: FileText },
  { href: "/tasks-risks", label: "Tasks & Risks", icon: ListChecks },
  { href: "/reports", label: "Reports", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  function handleSignOut() {
    router.push("/login");
  }

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col bg-navy text-white">
      <div className="px-5 py-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
            <Building2 className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">Vendor360</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition",
                active ? "bg-brand text-white" : "hover:bg-navy-800 hover:text-white",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-navy-800 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <AvatarInitials name={CURRENT_USER.name} initials={CURRENT_USER.avatarInitials} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{CURRENT_USER.name}</p>
            <p className="truncate text-xs text-white/60">{CURRENT_USER.title}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            title="Sign out and reset demo data"
            className="text-white/50 transition hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
