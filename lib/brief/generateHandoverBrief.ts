import type { Citation, HandoverBrief, HandoverBriefSection } from "@/lib/types";
import type { VendorStore } from "@/lib/store/useVendorStore";
import {
  getAssignmentsForVendor,
  getCommitmentsForVendor,
  getContactsForVendor,
  getContractForVendor,
  getCurrentAssignee,
  getDecisionsForVendor,
  getNegotiationsForVendor,
  getRisksForVendor,
  getStagesForVendor,
  getUserName,
  getVendor,
} from "@/lib/store/selectors";
import { DEMO_TODAY, formatDate } from "@/lib/dates";
import { formatUSDFull } from "@/lib/currency";
import { nextId } from "@/lib/ids";

function cite(
  vendorId: string,
  recordType: Citation["recordType"],
  recordId: string,
  label: string,
): Citation {
  return { vendorId, recordType, recordId, label };
}

export function generateHandoverBrief(store: VendorStore, vendorId: string): HandoverBrief {
  const vendor = getVendor(store, vendorId);
  if (!vendor) throw new Error(`Unknown vendor ${vendorId}`);

  const contract = getContractForVendor(store, vendorId);
  const negotiations = getNegotiationsForVendor(store, vendorId);
  const decisions = getDecisionsForVendor(store, vendorId);
  const commitments = getCommitmentsForVendor(store, vendorId);
  const risks = getRisksForVendor(store, vendorId);
  const stages = getStagesForVendor(store, vendorId);
  const contacts = getContactsForVendor(store, vendorId);
  const assignments = getAssignmentsForVendor(store, vendorId);

  const businessOwnerAssignment = getCurrentAssignee(store, vendorId, "Business owner");
  const ownershipStartDate = businessOwnerAssignment?.startDate ?? vendor.createdAt;

  const sections: HandoverBriefSection[] = [];

  // 1. Relationship at a glance
  sections.push({
    heading: "Relationship at a glance",
    paragraphs: [
      `${vendor.name} is a ${vendor.category.toLowerCase()} relationship with ${vendor.criticality.toLowerCase()} criticality and ${vendor.relationshipHealth.toLowerCase()} relationship health. Current risk level is assessed as ${vendor.riskLevel.toLowerCase()}.`,
      `Annual value is ${formatUSDFull(vendor.annualValue)}${vendor.totalContractValue ? `, with a total contract value of ${formatUSDFull(vendor.totalContractValue)}` : ""}. The current contract runs through ${formatDate(vendor.contractEndDate)}.`,
    ],
    citations: [],
  });

  // 2. What Verisk buys
  sections.push({
    heading: "What Verisk buys",
    paragraphs: [vendor.relationshipDescription, vendor.dataSystemsInvolved],
    bullets: [
      `Products/services: ${vendor.productsServices.join(", ")}`,
      `Business units supported: ${vendor.businessUnitsSupported.join(", ")}`,
    ],
    citations: [],
  });

  // 3. Why the vendor was selected
  const selectionDecision = decisions
    .filter((d) => !d.relatedNegotiationId)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  sections.push({
    heading: "Why the vendor was selected",
    paragraphs: [vendor.whySelected],
    bullets: vendor.alternativesConsidered.map((a) => `${a.name}: ${a.summary}`),
    citations: selectionDecision
      ? [cite(vendorId, "Decision", selectionDecision.id, `Decision ${selectionDecision.id}: ${selectionDecision.title}`)]
      : [],
  });

  // 4. Current commercial arrangement
  sections.push({
    heading: "Current commercial arrangement",
    paragraphs: contract
      ? [
          `${contract.title} (${contract.type}), ${formatDate(contract.startDate)} – ${formatDate(contract.endDate)}. Renewal type: ${contract.renewalType}, with ${contract.noticePeriodDays}-day notice required.`,
          `Payment terms: ${contract.paymentTerms}. Price escalation: ${contract.priceEscalationRule}. Termination notice: ${contract.terminationNoticePeriod}.`,
        ]
      : ["No contract on file."],
    citations: contract ? [cite(vendorId, "Contract", contract.id, `Contract ${contract.id}: ${contract.title}`)] : [],
  });

  // 5. Contracting and negotiation history
  const completedStages = stages.filter((s) => s.status === "Completed");
  sections.push({
    heading: "Contracting and negotiation history",
    paragraphs: [
      `The relationship progressed through ${completedStages.length} of ${stages.length} lifecycle stages, from initial need identification through contract execution, and generated ${negotiations.length} tracked negotiation item${negotiations.length === 1 ? "" : "s"} along the way.`,
    ],
    bullets: completedStages
      .slice(-3)
      .map((s) => `${s.stage}${s.completionDate ? ` — completed ${formatDate(s.completionDate)}` : ""}`),
    citations: completedStages.slice(-3).map((s) => cite(vendorId, "LifecycleStageRecord", s.id, `${s.stage}`)),
  });

  // 6. Major concessions exchanged
  const concessionItems = negotiations.filter((n) => n.concessionByVerisk || n.concessionByVendor);
  sections.push({
    heading: "Major concessions exchanged",
    paragraphs: concessionItems.length
      ? []
      : ["No concessions were recorded for this vendor's negotiations."],
    bullets: concessionItems.map((n) => {
      const parts: string[] = [];
      if (n.concessionByVerisk) parts.push(`Verisk conceded: ${n.concessionByVerisk}`);
      if (n.concessionByVendor) parts.push(`Vendor conceded: ${n.concessionByVendor}`);
      return `${n.topic} — ${parts.join(" · ")}`;
    }),
    citations: concessionItems.map((n) => cite(vendorId, "Negotiation", n.id, `Negotiation ${n.id}: ${n.topic}`)),
  });

  // 7. Important decisions and rationale
  sections.push({
    heading: "Important decisions and rationale",
    paragraphs: [],
    bullets: decisions.map((d) => `${d.title} — ${d.rationale}`),
    citations: decisions.map((d) => cite(vendorId, "Decision", d.id, `Decision ${d.id}: ${d.title}`)),
  });

  // 8. Outstanding commitments
  const outstanding = commitments.filter((c) => c.status === "Open" || c.status === "Overdue");
  sections.push({
    heading: "Outstanding commitments",
    paragraphs: outstanding.length ? [] : ["No open or overdue commitments."],
    bullets: outstanding.map(
      (c) =>
        `${c.description} — ${c.status}${c.status === "Overdue" ? " ⚠" : ""} (owner: ${getUserName(store, c.followUpOwnerUserId)}, due ${formatDate(c.dueDate)}). ${c.isContractual ? "Contractual obligation." : "Commitment made outside the signed contract."}`,
    ),
    citations: outstanding.map((c) => cite(vendorId, "Commitment", c.id, `Commitment ${c.id}: ${c.description.slice(0, 40)}…`)),
  });

  // 9. Risks and accepted exceptions
  const acceptedExceptionDecisions = decisions.filter((d) => /accept/i.test(d.decision));
  sections.push({
    heading: "Risks and accepted exceptions",
    paragraphs: [],
    bullets: [
      ...risks.map((r) => `[${r.severity}] ${r.title} — ${r.mitigationOrAction}`),
      ...acceptedExceptionDecisions.map((d) => `Accepted exception: ${d.decision}`),
    ],
    citations: [
      ...risks.map((r) => cite(vendorId, "RiskObligation", r.id, `Risk ${r.id}: ${r.title}`)),
      ...acceptedExceptionDecisions.map((d) => cite(vendorId, "Decision", d.id, `Decision ${d.id}: ${d.title}`)),
    ],
  });

  // 10. Renewal considerations
  const revisitNegotiations = negotiations.filter((n) => n.revisitAtRenewal);
  const renewalCommitments = commitments.filter((c) => c.renewalRelevance);
  const renewalRisks = risks.filter((r) => r.renewalRelevance);
  sections.push({
    heading: "Renewal considerations",
    paragraphs: [],
    bullets: [
      ...revisitNegotiations.map((n) => `Revisit: ${n.topic} — ${n.renewalImplication ?? "flagged for renewal review."}`),
      ...renewalCommitments.map((c) => `${c.description} — ${c.renewalRelevance}`),
      ...renewalRisks.map((r) => `${r.title} — ${r.renewalRelevance}`),
    ],
    citations: [
      ...revisitNegotiations.map((n) => cite(vendorId, "Negotiation", n.id, `Negotiation ${n.id}: ${n.topic}`)),
      ...renewalCommitments.map((c) => cite(vendorId, "Commitment", c.id, `Commitment ${c.id}`)),
      ...renewalRisks.map((r) => cite(vendorId, "RiskObligation", r.id, `Risk ${r.id}: ${r.title}`)),
    ],
  });

  // 11. Key contacts
  sections.push({
    heading: "Key contacts",
    paragraphs: [],
    bullets: [
      ...assignments.filter((a) => a.isCurrent).map((a) => `${getUserName(store, a.userId)} — ${a.role} (Verisk)`),
      ...contacts.map((c) => `${c.name} — ${c.role}`),
    ],
    citations: [],
  });

  // 12. Recommended next actions — small explicit rule set over seeded flags.
  const nextActions: string[] = [];
  const nextActionCitations: Citation[] = [];
  for (const n of negotiations) {
    if (n.revisitAtRenewal && (n.status === "Open" || n.status === "Deferred")) {
      nextActions.push(`Resolve "${n.topic}" (currently ${n.status}) before renewal.`);
      nextActionCitations.push(cite(vendorId, "Negotiation", n.id, `Negotiation ${n.id}: ${n.topic}`));
    }
  }
  for (const c of commitments) {
    if (c.status === "Overdue") {
      nextActions.push(`Escalate overdue commitment: ${c.description}`);
      nextActionCitations.push(cite(vendorId, "Commitment", c.id, `Commitment ${c.id}`));
    }
  }
  for (const r of risks) {
    if (r.status === "Open" && (r.severity === "High" || r.severity === "Critical")) {
      nextActions.push(`Address open ${r.severity.toLowerCase()}-severity risk: ${r.title}`);
      nextActionCitations.push(cite(vendorId, "RiskObligation", r.id, `Risk ${r.id}: ${r.title}`));
    }
  }
  if (nextActions.length === 0) {
    nextActions.push("No urgent renewal actions identified — continue standard relationship governance.");
  }
  sections.push({
    heading: "Recommended next actions",
    paragraphs: [],
    bullets: nextActions,
    citations: nextActionCitations,
  });

  const existingBriefIds = store.handoverBriefs.map((b) => b.id);
  return {
    id: nextId("HB", existingBriefIds),
    vendorId,
    generatedAt: DEMO_TODAY,
    newOwnerUserId: businessOwnerAssignment?.userId ?? vendor.id,
    ownershipStartDate,
    sections,
  };
}
