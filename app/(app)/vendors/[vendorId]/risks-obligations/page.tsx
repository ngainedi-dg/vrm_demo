"use client";

import { useParams } from "next/navigation";
import { RisksObligationsTab } from "@/components/vendor/RisksObligationsTab";

export default function RisksObligationsPage() {
  const { vendorId } = useParams<{ vendorId: string }>();
  return <RisksObligationsTab vendorId={vendorId} />;
}
