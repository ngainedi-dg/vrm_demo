"use client";

import { useEffect, useState } from "react";
import { useVendorStore } from "@/lib/store/useVendorStore";

export function StoreHydrator({ children }: { children: React.ReactNode }) {
  const isHydrated = useVendorStore((s) => s.isHydrated);
  const hydrate = useVendorStore((s) => s.hydrate);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/bootstrap")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load vendor data");
        return res.json();
      })
      .then(hydrate)
      .catch((err) => setError(err.message));
  }, [hydrate]);

  if (error) {
    return (
      <div className="flex h-screen w-full items-center justify-center text-sm text-danger">
        {error}
      </div>
    );
  }

  if (!isHydrated) {
    return <div className="flex h-screen w-full items-center justify-center text-sm text-slate-400">Loading…</div>;
  }

  return <>{children}</>;
}
