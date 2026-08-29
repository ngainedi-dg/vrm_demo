"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Bell, RotateCcw } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AvatarInitials } from "@/components/shared/AvatarInitials";
import { CURRENT_USER } from "@/lib/seed/users";
import { useVendorStore } from "@/lib/store/useVendorStore";

const SEEDED_NOTIFICATIONS = [
  { title: "Northstar Risk Data renewal window opens in 128 days", time: "2h ago" },
  { title: "Commitment C-021 is overdue: data-quality workshop", time: "1d ago" },
  { title: "SentinelArc Security risk flagged High severity", time: "3d ago" },
];

export function Header() {
  const router = useRouter();
  const resetDemoData = useVendorStore((s) => s.resetDemoData);
  const [query, setQuery] = useState("");

  function handleReset() {
    resetDemoData()
      .then(() => router.push("/dashboard"))
      .catch((err) => console.error(err));
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(query.trim() ? `/vendors?q=${encodeURIComponent(query.trim())}` : "/vendors");
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-white px-6">
      <form onSubmit={handleSearch} className="max-w-md flex-1">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vendors, contacts, negotiations…"
            className="w-full rounded-lg border border-border bg-canvas py-2 pr-3 pl-9 text-sm outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>
      </form>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger className="relative text-slate-500 transition hover:text-navy">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-semibold text-white">
              {SEEDED_NOTIFICATIONS.length}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {SEEDED_NOTIFICATIONS.map((n, i) => (
                <DropdownMenuItem key={i} className="flex flex-col items-start gap-0.5 whitespace-normal">
                  <span className="text-sm text-foreground">{n.title}</span>
                  <span className="text-xs text-slate-400">{n.time}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2">
            <AvatarInitials name={CURRENT_USER.name} initials={CURRENT_USER.avatarInitials} size="sm" />
            <span className="text-sm font-medium text-foreground">{CURRENT_USER.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>{CURRENT_USER.title}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleReset}>
                <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/login")}>Sign out</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
