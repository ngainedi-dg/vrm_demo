"use client";

import { useParams } from "next/navigation";
import { TimelineTab } from "@/components/vendor/TimelineTab";

export default function TimelinePage() {
  const { vendorId } = useParams<{ vendorId: string }>();
  return <TimelineTab vendorId={vendorId} />;
}
