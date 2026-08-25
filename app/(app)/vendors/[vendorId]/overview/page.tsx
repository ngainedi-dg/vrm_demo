"use client";

import { useParams } from "next/navigation";
import { VendorOverviewTab } from "@/components/vendor/VendorOverviewTab";

export default function OverviewPage() {
  const { vendorId } = useParams<{ vendorId: string }>();
  return <VendorOverviewTab vendorId={vendorId} />;
}
