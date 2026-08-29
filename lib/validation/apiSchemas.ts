// Request-body validation for the mutation API routes (app/api/**). These
// entities are already fully constructed and shape-checked client-side by the
// react-hook-form + zod resolvers in lib/validation/*Schema.ts before a
// request is ever sent; these schemas exist to guard the network boundary
// itself (malformed/garbage bodies), not to re-enforce every business rule.

import { z } from "zod";

export const activityBodySchema = z.object({
  id: z.string(),
  vendorId: z.string(),
  type: z.string(),
  title: z.string(),
  summary: z.string(),
  occurredAt: z.string(),
  internalParticipants: z.array(z.string()),
  vendorParticipants: z.array(z.string()),
  sourceOrDocumentId: z.string().optional(),
  relatedLifecycleStage: z.string().optional(),
  relatedNegotiationId: z.string().optional(),
  visibility: z.string(),
  isImportant: z.boolean().optional(),
  followUpAction: z.string().optional(),
  followUpOwnerUserId: z.string().optional(),
  followUpDueDate: z.string().optional(),
  createdByUserId: z.string(),
  relatedDecisionId: z.string().optional(),
  relatedCommitmentId: z.string().optional(),
  relatedRiskId: z.string().optional(),
  relatedContractId: z.string().optional(),
});

export const activityPatchSchema = activityBodySchema.partial();

export const negotiationBodySchema = z.object({
  id: z.string(),
  vendorId: z.string(),
  topic: z.string(),
  category: z.string(),
  veriskInitialPosition: z.string(),
  vendorInitialPosition: z.string(),
  latestPosition: z.string(),
  finalOutcome: z.string().optional(),
  concessionByVerisk: z.string().optional(),
  concessionByVendor: z.string().optional(),
  rationale: z.string(),
  ownerUserId: z.string(),
  status: z.string(),
  priority: z.string(),
  openedDate: z.string(),
  resolvedDate: z.string().optional(),
  contractDocumentRef: z.string().optional(),
  relatedActivityIds: z.array(z.string()),
  renewalImplication: z.string().optional(),
  revisitAtRenewal: z.boolean(),
  isConfidential: z.boolean(),
});

export const negotiationPatchSchema = negotiationBodySchema.partial();

export const vendorBodySchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  lifecycleStage: z.string(),
  criticality: z.string(),
  riskLevel: z.string(),
  relationshipHealth: z.string(),
  annualValue: z.number(),
  totalContractValue: z.number().optional(),
  renewalDate: z.string(),
  renewalNoticeDays: z.number(),
  contractStartDate: z.string(),
  contractEndDate: z.string(),
  productsServices: z.array(z.string()),
  businessUnitsSupported: z.array(z.string()),
  dataSystemsInvolved: z.string(),
  relationshipDescription: z.string(),
  originalBusinessNeed: z.string(),
  whySelected: z.string(),
  alternativesConsidered: z.array(z.object({ name: z.string(), summary: z.string() })),
  strategicImportance: z.string(),
  knownDependencies: z.string(),
  primaryContractId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const internalAssignmentBodySchema = z.object({
  id: z.string(),
  vendorId: z.string(),
  userId: z.string(),
  role: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  isCurrent: z.boolean(),
});

export const handoverBriefBodySchema = z.object({
  id: z.string(),
  vendorId: z.string(),
  generatedAt: z.string(),
  newOwnerUserId: z.string(),
  ownershipStartDate: z.string(),
  sections: z.array(
    z.object({
      heading: z.string(),
      paragraphs: z.array(z.string()),
      bullets: z.array(z.string()).optional(),
      citations: z.array(
        z.object({
          recordType: z.enum([
            "Vendor",
            "Activity",
            "Negotiation",
            "Decision",
            "Commitment",
            "Contract",
            "Document",
            "RiskObligation",
            "LifecycleStageRecord",
          ]),
          recordId: z.string(),
          label: z.string(),
          vendorId: z.string(),
        }),
      ),
    }),
  ),
});
