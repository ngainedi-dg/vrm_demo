"use client";

import { useParams } from "next/navigation";
import { DecisionsCommitmentsTab } from "@/components/vendor/DecisionsCommitmentsTab";

export default function DecisionsCommitmentsPage() {
  const { vendorId } = useParams<{ vendorId: string }>();
  return <DecisionsCommitmentsTab vendorId={vendorId} />;
}
