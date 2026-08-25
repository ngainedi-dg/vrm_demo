"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { VendorListPage } from "@/components/vendor/VendorListPage";

function VendorsPageInner() {
  const searchParams = useSearchParams();
  return <VendorListPage initialQuery={searchParams.get("q") ?? ""} />;
}

export default function VendorsPage() {
  return (
    <Suspense fallback={null}>
      <VendorsPageInner />
    </Suspense>
  );
}
