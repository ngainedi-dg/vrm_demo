"use client";

import { useState } from "react";
import { Download, Eye } from "lucide-react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import { getContractForVendor, getDocumentsForVendor, getUserName } from "@/lib/store/selectors";
import { SectionHeaderWithAction } from "@/components/shared/SectionHeaderWithAction";
import { InfoCard } from "@/components/shared/InfoCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { PlaceholderDialog } from "./PlaceholderDialog";
import { contractStatusTone } from "@/lib/status";
import { formatDate } from "@/lib/dates";
import { formatUSDFull } from "@/lib/currency";
import { useHashHighlight } from "@/lib/useHashHighlight";
import { cn } from "@/lib/utils";

export function ContractsDocumentsTab({ vendorId }: { vendorId: string }) {
  const store = useVendorStore();
  const contract = getContractForVendor(store, vendorId);
  const documents = getDocumentsForVendor(store, vendorId);
  const [previewTitle, setPreviewTitle] = useState<string | null>(null);
  const highlighted = useHashHighlight();

  return (
    <div className="space-y-8">
      <div>
        <SectionHeaderWithAction title="Contract" />
        {contract ? (
          <div id={contract.id} className={cn(highlighted === contract.id && "rounded-xl ring-2 ring-brand")}>
            <InfoCard
              title={contract.title}
              action={<StatusBadge label={contract.status} tone={contractStatusTone(contract.status)} />}
              rows={[
                { label: "Type", value: contract.type },
                { label: "Term", value: `${formatDate(contract.startDate)} – ${formatDate(contract.endDate)}` },
                { label: "Annual value", value: formatUSDFull(contract.annualValue), emphasize: true },
                { label: "Total value", value: formatUSDFull(contract.totalValue), emphasize: true },
                { label: "Renewal type", value: contract.renewalType },
                { label: "Notice period", value: `${contract.noticePeriodDays} days` },
                { label: "Payment terms", value: contract.paymentTerms },
                { label: "Business owner", value: getUserName(store, contract.businessOwnerUserId) },
                { label: "Contract owner", value: getUserName(store, contract.contractOwnerUserId) },
                { label: "Current version", value: contract.currentVersion },
              ]}
            />
          </div>
        ) : (
          <p className="text-sm text-slate-500">No contract on file.</p>
        )}
      </div>

      <div>
        <SectionHeaderWithAction title="Documents" count={documents.length} />
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          {documents.map((doc, i) => (
            <div
              key={doc.id}
              id={doc.id}
              className={cn(
                "flex items-center justify-between gap-4 px-4 py-3",
                i !== documents.length - 1 && "border-b border-border",
                highlighted === doc.id && "bg-brand-tint",
              )}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-navy">{doc.title}</p>
                <p className="text-xs text-slate-400">
                  {doc.type} · {doc.version} · {formatDate(doc.date)} · Uploaded by {getUserName(store, doc.uploadedByUserId)}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button variant="outline" size="icon-sm" onClick={() => setPreviewTitle(doc.title)}>
                  <Eye className="h-3.5 w-3.5" />
                </Button>
                <Button variant="outline" size="icon-sm" onClick={() => setPreviewTitle(doc.title)}>
                  <Download className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
          {documents.length === 0 && (
            <p className="p-4 text-sm text-slate-500">No documents on file.</p>
          )}
        </div>
      </div>

      <PlaceholderDialog title={previewTitle} onOpenChange={(o) => !o && setPreviewTitle(null)} />
    </div>
  );
}
