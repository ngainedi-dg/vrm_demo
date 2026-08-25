"use client";

import { useRouter } from "next/navigation";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { DataTable, type DataTableColumn } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { contractStatusTone } from "@/lib/status";
import { formatDate } from "@/lib/dates";
import { formatUSD } from "@/lib/currency";
import type { Contract } from "@/lib/types";

export default function ContractsPage() {
  const store = useVendorStore();
  const router = useRouter();

  const columns: DataTableColumn<Contract>[] = [
    {
      key: "vendor",
      header: "Vendor",
      sortValue: (c) => store.vendors.find((v) => v.id === c.vendorId)?.name ?? "",
      render: (c) => (
        <span className="font-semibold text-navy">{store.vendors.find((v) => v.id === c.vendorId)?.name}</span>
      ),
    },
    { key: "title", header: "Contract", render: (c) => c.title },
    { key: "type", header: "Type", sortValue: (c) => c.type, render: (c) => c.type },
    {
      key: "status",
      header: "Status",
      render: (c) => <StatusBadge label={c.status} tone={contractStatusTone(c.status)} />,
    },
    { key: "end", header: "End Date", align: "right", sortValue: (c) => c.endDate, render: (c) => formatDate(c.endDate) },
    {
      key: "value",
      header: "Annual Value",
      align: "right",
      sortValue: (c) => c.annualValue,
      render: (c) => <span className="font-semibold text-brand">{formatUSD(c.annualValue)}</span>,
    },
    { key: "renewalType", header: "Renewal Type", render: (c) => c.renewalType },
  ];

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy">Contracts</h1>
        <p className="mt-0.5 text-sm text-slate-500">{store.contracts.length} contracts across the portfolio</p>
      </div>
      <DataTable
        columns={columns}
        rows={store.contracts}
        getRowId={(c) => c.id}
        onRowClick={(c) => router.push(`/vendors/${c.vendorId}/contracts-documents`)}
      />
    </div>
  );
}
