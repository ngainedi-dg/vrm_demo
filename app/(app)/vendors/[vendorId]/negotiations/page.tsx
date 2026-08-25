"use client";

import { useParams } from "next/navigation";
import { NegotiationsTab } from "@/components/vendor/NegotiationsTab";

export default function NegotiationsPage() {
  const { vendorId } = useParams<{ vendorId: string }>();
  return <NegotiationsTab vendorId={vendorId} />;
}
