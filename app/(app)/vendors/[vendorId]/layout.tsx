"use client";

import { VendorDetailShell } from "@/components/vendor/VendorDetailShell";

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return <VendorDetailShell>{children}</VendorDetailShell>;
}
