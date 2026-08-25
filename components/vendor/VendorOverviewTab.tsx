"use client";

import { AlertTriangle, Clock, ShieldAlert, MessageSquareWarning } from "lucide-react";
import { useVendorStore } from "@/lib/store/useVendorStore";
import {
  getCommitmentsForVendor,
  getContactsForVendor,
  getContractForVendor,
  getNegotiationsForVendor,
  getRisksForVendor,
  getStagesForVendor,
  getUserName,
  getVendor,
} from "@/lib/store/selectors";
import { Stepper, type StepperStep } from "@/components/shared/Stepper";
import { InfoCard } from "@/components/shared/InfoCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, daysUntil } from "@/lib/dates";
import { formatUSDFull } from "@/lib/currency";
import { isCommitmentOverdue, isRiskOverdue } from "@/lib/status";

export function VendorOverviewTab({ vendorId }: { vendorId: string }) {
  const store = useVendorStore();
  const vendor = getVendor(store, vendorId);
  const contract = getContractForVendor(store, vendorId);
  const stages = getStagesForVendor(store, vendorId);
  const contacts = getContactsForVendor(store, vendorId);
  const risks = getRisksForVendor(store, vendorId);
  const commitments = getCommitmentsForVendor(store, vendorId);
  const negotiations = getNegotiationsForVendor(store, vendorId);

  if (!vendor) return null;

  const steps: StepperStep[] = stages.map((s) => ({
    id: s.id,
    label: s.stage,
    status: s.status,
    content: (
      <div className="space-y-1">
        <p className="text-sm font-semibold text-navy">{s.stage}</p>
        <p className="text-xs text-slate-500">Owner: {getUserName(store, s.ownerUserId)}</p>
        {s.startDate && <p className="text-xs text-slate-500">Started {formatDate(s.startDate)}</p>}
        {s.completionDate && <p className="text-xs text-slate-500">Completed {formatDate(s.completionDate)}</p>}
        <p className="text-sm text-slate-600">{s.summary}</p>
        {s.blockingIssue && <p className="text-sm text-danger">Blocked: {s.blockingIssue}</p>}
      </div>
    ),
  }));

  const businessOwner = store.internalAssignments.find(
    (a) => a.vendorId === vendorId && a.role === "Business owner" && a.isCurrent,
  );
  const procurementOwner = store.internalAssignments.find(
    (a) => a.vendorId === vendorId && a.role === "Procurement owner" && a.isCurrent,
  );
  const legalContact = store.internalAssignments.find(
    (a) => a.vendorId === vendorId && a.role === "Legal contact" && a.isCurrent,
  );
  const securityContact = store.internalAssignments.find(
    (a) => a.vendorId === vendorId && a.role === "Security contact" && a.isCurrent,
  );
  const vendorAE = contacts.find((c) => c.role === "Vendor account executive");
  const vendorCS = contacts.find((c) => c.role === "Vendor customer-success/delivery lead");

  const openHighRisks = risks.filter((r) => isRiskOverdue(r.status, r.dueOrReviewDate) || r.severity === "High" || r.severity === "Critical").filter((r) => r.status !== "Mitigated" && r.status !== "Completed");
  const overdueCommitments = commitments.filter((c) => isCommitmentOverdue(c.status, c.dueDate));
  const renewalFlaggedNegotiations = negotiations.filter((n) => n.revisitAtRenewal && n.status !== "Agreed");
  const days = daysUntil(vendor.renewalDate);

  const alerts: { icon: typeof AlertTriangle; text: string }[] = [];
  if (days <= 90) alerts.push({ icon: Clock, text: `Renewal in ${days} days (${formatDate(vendor.renewalDate)})` });
  if (overdueCommitments.length)
    alerts.push({ icon: AlertTriangle, text: `${overdueCommitments.length} overdue commitment(s)` });
  if (openHighRisks.length)
    alerts.push({ icon: ShieldAlert, text: `${openHighRisks.length} open high-severity risk(s)` });
  if (renewalFlaggedNegotiations.length)
    alerts.push({
      icon: MessageSquareWarning,
      text: `${renewalFlaggedNegotiations.length} negotiation item(s) flagged for renewal`,
    });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-bold text-navy">Contracting Lifecycle</CardTitle>
        </CardHeader>
        <CardContent>
          <Stepper steps={steps} />
        </CardContent>
      </Card>

      {alerts.length > 0 && (
        <Card className="border-warning-border bg-warning-bg">
          <CardContent className="flex flex-wrap gap-x-6 gap-y-2">
            {alerts.map((a, i) => {
              const Icon = a.icon;
              return (
                <span key={i} className="flex items-center gap-1.5 text-sm font-medium text-warning">
                  <Icon className="h-4 w-4" />
                  {a.text}
                </span>
              );
            })}
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-bold text-navy">What Verisk Buys</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Products &amp; services</p>
                <p className="text-foreground">{vendor.productsServices.join(", ")}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Business units supported</p>
                <p className="text-foreground">{vendor.businessUnitsSupported.join(", ")}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Criticality</p>
                <p className="text-foreground">{vendor.criticality}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Data / systems involved</p>
                <p className="text-foreground">{vendor.dataSystemsInvolved}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Relationship description</p>
                <p className="text-foreground">{vendor.relationshipDescription}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base font-bold text-navy">Relationship Context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Original business need</p>
                <p className="text-foreground">{vendor.originalBusinessNeed}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Why this vendor was selected</p>
                <p className="text-foreground">{vendor.whySelected}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Alternatives considered</p>
                <ul className="list-disc space-y-1 pl-5 text-foreground">
                  {vendor.alternativesConsidered.map((a, i) => (
                    <li key={i}>
                      <span className="font-medium">{a.name}</span> — {a.summary}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Strategic importance</p>
                <p className="text-foreground">{vendor.strategicImportance}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wide text-neutral-tone uppercase">Known dependencies</p>
                <p className="text-foreground">{vendor.knownDependencies}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {contract && (
            <InfoCard
              title="Commercial Summary"
              rows={[
                { label: "Contract dates", value: `${formatDate(contract.startDate)} – ${formatDate(contract.endDate)}` },
                { label: "Annual value", value: formatUSDFull(contract.annualValue), emphasize: true },
                { label: "Total value", value: formatUSDFull(contract.totalValue), emphasize: true },
                { label: "Renewal model", value: contract.renewalType },
                { label: "Payment terms", value: contract.paymentTerms },
                { label: "Price escalation", value: contract.priceEscalationRule },
                { label: "Termination notice", value: contract.terminationNoticePeriod },
              ]}
            />
          )}

          <InfoCard
            title="Key Contacts"
            rows={[
              { label: "Business owner", value: getUserName(store, businessOwner?.userId) },
              { label: "Procurement owner", value: getUserName(store, procurementOwner?.userId) },
              { label: "Legal contact", value: getUserName(store, legalContact?.userId) },
              { label: "Security contact", value: getUserName(store, securityContact?.userId) },
              { label: "Vendor AE", value: vendorAE?.name ?? "—" },
              { label: "Vendor delivery lead", value: vendorCS?.name ?? "—" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
