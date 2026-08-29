// Drizzle schema mirroring the domain model in lib/types/index.ts.
// Enum-like unions are stored as plain text (validated at the app boundary via
// lib/validation/*), and dates stay ISO text strings to match lib/dates.ts,
// which already treats every date in the app as an ISO string.

import { pgTable, text, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import type { AlternativeConsidered, HandoverBriefSection } from "@/lib/types";

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  title: text("title").notNull(),
  email: text("email").notNull(),
  avatarInitials: text("avatar_initials").notNull(),
});

export const vendors = pgTable("vendors", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  lifecycleStage: text("lifecycle_stage").notNull(),
  criticality: text("criticality").notNull(),
  riskLevel: text("risk_level").notNull(),
  relationshipHealth: text("relationship_health").notNull(),
  annualValue: integer("annual_value").notNull(),
  totalContractValue: integer("total_contract_value"),
  renewalDate: text("renewal_date").notNull(),
  renewalNoticeDays: integer("renewal_notice_days").notNull(),
  contractStartDate: text("contract_start_date").notNull(),
  contractEndDate: text("contract_end_date").notNull(),
  productsServices: jsonb("products_services").$type<string[]>().notNull(),
  businessUnitsSupported: jsonb("business_units_supported").$type<string[]>().notNull(),
  dataSystemsInvolved: text("data_systems_involved").notNull(),
  relationshipDescription: text("relationship_description").notNull(),
  originalBusinessNeed: text("original_business_need").notNull(),
  whySelected: text("why_selected").notNull(),
  alternativesConsidered: jsonb("alternatives_considered").$type<AlternativeConsidered[]>().notNull(),
  strategicImportance: text("strategic_importance").notNull(),
  knownDependencies: text("known_dependencies").notNull(),
  primaryContractId: text("primary_contract_id").notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const vendorContacts = pgTable("vendor_contacts", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  email: text("email"),
  phone: text("phone"),
});

export const internalAssignments = pgTable("internal_assignments", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  userId: text("user_id").notNull(),
  role: text("role").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  isCurrent: boolean("is_current").notNull(),
});

export const lifecycleStageRecords = pgTable("lifecycle_stage_records", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  stage: text("stage").notNull(),
  ownerUserId: text("owner_user_id").notNull(),
  startDate: text("start_date"),
  completionDate: text("completion_date"),
  status: text("status").notNull(),
  summary: text("summary").notNull(),
  blockingIssue: text("blocking_issue"),
  relatedActivityIds: jsonb("related_activity_ids").$type<string[]>().notNull(),
  order: integer("order").notNull(),
});

export const activities = pgTable("activities", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  type: text("type").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  occurredAt: text("occurred_at").notNull(),
  internalParticipants: jsonb("internal_participants").$type<string[]>().notNull(),
  vendorParticipants: jsonb("vendor_participants").$type<string[]>().notNull(),
  sourceOrDocumentId: text("source_or_document_id"),
  relatedLifecycleStage: text("related_lifecycle_stage"),
  relatedNegotiationId: text("related_negotiation_id"),
  visibility: text("visibility").notNull(),
  isImportant: boolean("is_important"),
  followUpAction: text("follow_up_action"),
  followUpOwnerUserId: text("follow_up_owner_user_id"),
  followUpDueDate: text("follow_up_due_date"),
  createdByUserId: text("created_by_user_id").notNull(),
  relatedDecisionId: text("related_decision_id"),
  relatedCommitmentId: text("related_commitment_id"),
  relatedRiskId: text("related_risk_id"),
  relatedContractId: text("related_contract_id"),
});

export const negotiationItems = pgTable("negotiation_items", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  topic: text("topic").notNull(),
  category: text("category").notNull(),
  veriskInitialPosition: text("verisk_initial_position").notNull(),
  vendorInitialPosition: text("vendor_initial_position").notNull(),
  latestPosition: text("latest_position").notNull(),
  finalOutcome: text("final_outcome"),
  concessionByVerisk: text("concession_by_verisk"),
  concessionByVendor: text("concession_by_vendor"),
  rationale: text("rationale").notNull(),
  ownerUserId: text("owner_user_id").notNull(),
  status: text("status").notNull(),
  priority: text("priority").notNull(),
  openedDate: text("opened_date").notNull(),
  resolvedDate: text("resolved_date"),
  contractDocumentRef: text("contract_document_ref"),
  relatedActivityIds: jsonb("related_activity_ids").$type<string[]>().notNull(),
  renewalImplication: text("renewal_implication"),
  revisitAtRenewal: boolean("revisit_at_renewal").notNull(),
  isConfidential: boolean("is_confidential").notNull(),
});

export const decisions = pgTable("decisions", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  date: text("date").notNull(),
  title: text("title").notNull(),
  decision: text("decision").notNull(),
  rationale: text("rationale").notNull(),
  alternativesConsidered: text("alternatives_considered"),
  participants: jsonb("participants").$type<string[]>().notNull(),
  decisionOwnerUserId: text("decision_owner_user_id").notNull(),
  supportingSourceId: text("supporting_source_id"),
  relatedNegotiationId: text("related_negotiation_id"),
  reviewAtRenewal: boolean("review_at_renewal").notNull(),
});

export const commitments = pgTable("commitments", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  madeBy: text("made_by").notNull(),
  date: text("date").notNull(),
  description: text("description").notNull(),
  context: text("context").notNull(),
  followUpOwnerUserId: text("follow_up_owner_user_id").notNull(),
  dueDate: text("due_date").notNull(),
  status: text("status").notNull(),
  evidenceOrSource: text("evidence_or_source"),
  relatedNegotiationId: text("related_negotiation_id"),
  relatedActivityId: text("related_activity_id"),
  renewalRelevance: text("renewal_relevance"),
  isContractual: boolean("is_contractual").notNull(),
  completedDate: text("completed_date"),
});

export const contracts = pgTable("contracts", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  status: text("status").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  renewalType: text("renewal_type").notNull(),
  noticePeriodDays: integer("notice_period_days").notNull(),
  annualValue: integer("annual_value").notNull(),
  totalValue: integer("total_value").notNull(),
  businessOwnerUserId: text("business_owner_user_id").notNull(),
  contractOwnerUserId: text("contract_owner_user_id").notNull(),
  currentVersion: text("current_version").notNull(),
  paymentTerms: text("payment_terms").notNull(),
  priceEscalationRule: text("price_escalation_rule").notNull(),
  terminationNoticePeriod: text("termination_notice_period").notNull(),
});

export const documents = pgTable("documents", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  relatedContractId: text("related_contract_id"),
  title: text("title").notNull(),
  type: text("type").notNull(),
  version: text("version").notNull(),
  date: text("date").notNull(),
  uploadedByUserId: text("uploaded_by_user_id").notNull(),
  tags: jsonb("tags").$type<string[]>().notNull(),
});

export const riskObligations = pgTable("risk_obligations", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull(),
  type: text("type").notNull(),
  category: text("category").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  severity: text("severity").notNull(),
  ownerUserId: text("owner_user_id").notNull(),
  dueOrReviewDate: text("due_or_review_date"),
  status: text("status").notNull(),
  source: text("source"),
  mitigationOrAction: text("mitigation_or_action").notNull(),
  evidence: text("evidence"),
  renewalRelevance: text("renewal_relevance"),
});

export const handoverBriefs = pgTable("handover_briefs", {
  id: text("id").primaryKey(),
  vendorId: text("vendor_id").notNull().unique(),
  generatedAt: text("generated_at").notNull(),
  newOwnerUserId: text("new_owner_user_id").notNull(),
  ownershipStartDate: text("ownership_start_date").notNull(),
  sections: jsonb("sections").$type<HandoverBriefSection[]>().notNull(),
});
