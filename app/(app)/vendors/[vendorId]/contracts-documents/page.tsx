"use client";

import { useParams } from "next/navigation";
import { ContractsDocumentsTab } from "@/components/vendor/ContractsDocumentsTab";

export default function ContractsDocumentsPage() {
  const { vendorId } = useParams<{ vendorId: string }>();
  return <ContractsDocumentsTab vendorId={vendorId} />;
}
