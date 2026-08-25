// Vendor360 domain model. All entities are plain, serializable data —
// no class instances — so they can round-trip through localStorage untouched.

// ---------- Shared enums / unions ----------

export type Criticality = "Low" | "Medium" | "High" | "Critical";
export type RiskLevel = "Low" | "Medium" | "Medium-High" | "High" | "Critical";
export type RelationshipHealth =
  | "Good"
  | "Good with concerns"
  | "At risk"
  | "Critical";

export type VendorCategory =
  | "Software/SaaS"
  | "Data providers"
  | "Consulting"
  | "Cloud/infrastructure"
  | "Professional services"
  | "Security providers";

export const VENDOR_CATEGORIES: VendorCategory[] = [
  "Software/SaaS",
  "Data providers",
  "Consulting",
  "Cloud/infrastructure",
  "Professional services",
  "Security providers",
];

export type LifecycleStage =
  | "Need identified"
  | "Vendor evaluation"
  | "Commercial negotiation"
  | "Security and privacy review"
  | "Legal review"
  | "Approval"
  | "Contract executed"
  | "Active"
  | "Renewal or termination";

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  "Need identified",
  "Vendor evaluation",
  "Commercial negotiation",
  "Security and privacy review",
  "Legal review",
  "Approval",
  "Contract executed",
  "Active",
  "Renewal or termination",
];

export type LifecycleStatus = "Completed" | "Current" | "Future" | "Blocked";

export type ActivityType =
  | "Meeting"
  | "Email"
  | "Call"
  | "Internal note"
  | "Decision"
  | "Negotiation update"
  | "Proposal received"
  | "Contract version"
  | "Security finding"
  | "Approval"
  | "Vendor commitment"
  | "Ownership change"
  | "Renewal event";

export const ACTIVITY_TYPES: ActivityType[] = [
  "Meeting",
  "Email",
  "Call",
  "Internal note",
  "Decision",
  "Negotiation update",
  "Proposal received",
  "Contract version",
  "Security finding",
  "Approval",
  "Vendor commitment",
  "Ownership change",
  "Renewal event",
];

export type Visibility = "Internal" | "Shared";

export type NegotiationCategory =
  | "Pricing and discounts"
  | "Price escalation"
  | "Contract term"
  | "Renewal"
  | "Termination"
  | "Minimum commitment"
  | "SLA and service credits"
  | "Data ownership and usage"
  | "Data retention and deletion"
  | "Security and privacy"
  | "Audit rights"
  | "Liability and indemnification"
  | "Insurance"
  | "Implementation support"
  | "Product roadmap"
  | "Staffing and rates";

export const NEGOTIATION_CATEGORIES: NegotiationCategory[] = [
  "Pricing and discounts",
  "Price escalation",
  "Contract term",
  "Renewal",
  "Termination",
  "Minimum commitment",
  "SLA and service credits",
  "Data ownership and usage",
  "Data retention and deletion",
  "Security and privacy",
  "Audit rights",
  "Liability and indemnification",
  "Insurance",
  "Implementation support",
  "Product roadmap",
  "Staffing and rates",
];

export type NegotiationStatus =
  | "Open"
  | "Agreed"
  | "Deferred"
  | "Rejected"
  | "Withdrawn";

export const NEGOTIATION_STATUSES: NegotiationStatus[] = [
  "Open",
  "Agreed",
  "Deferred",
  "Rejected",
  "Withdrawn",
];

export type Priority = "Low" | "Medium" | "High";

export type CommitmentParty = "Verisk" | "Vendor";
export type CommitmentStatus = "Open" | "Completed" | "Overdue" | "Waived";

export type ContractType =
  | "Master agreement"
  | "Order form"
  | "SOW"
  | "Amendment"
  | "DPA";
export type ContractStatus =
  | "Draft"
  | "Executed"
  | "Active"
  | "Expired"
  | "Terminated";
export type RenewalType =
  | "Auto-renew"
  | "Manual renewal"
  | "Evergreen"
  | "Fixed term, no auto-renew";

export type DocumentType =
  | "RFI/RFP"
  | "Proposal"
  | "Pricing sheet"
  | "Security assessment"
  | "Data-processing agreement"
  | "Contract redline"
  | "Final agreement"
  | "SLA"
  | "Meeting notes"
  | "Renewal proposal";

export const DOCUMENT_TYPES: DocumentType[] = [
  "RFI/RFP",
  "Proposal",
  "Pricing sheet",
  "Security assessment",
  "Data-processing agreement",
  "Contract redline",
  "Final agreement",
  "SLA",
  "Meeting notes",
  "Renewal proposal",
];

export type RiskType = "Risk" | "Contract obligation" | "Operational follow-up";
export type RiskStatus =
  | "Open"
  | "Monitoring"
  | "Mitigated"
  | "Completed"
  | "Accepted"
  | "Overdue";
export type Severity = "Low" | "Medium" | "High" | "Critical";

// ---------- Citation (used by HandoverBrief) ----------

export type CitationRecordType =
  | "Vendor"
  | "Activity"
  | "Negotiation"
  | "Decision"
  | "Commitment"
  | "Contract"
  | "Document"
  | "RiskObligation"
  | "LifecycleStageRecord";

export interface Citation {
  recordType: CitationRecordType;
  recordId: string;
  label: string;
  vendorId: string;
}

// ---------- Entities ----------

export interface User {
  id: string;
  name: string;
  title: string;
  email: string;
  avatarInitials: string;
}

export type VendorContactRole =
  | "Vendor account executive"
  | "Vendor customer-success/delivery lead"
  | "Vendor security contact"
  | "Vendor legal contact"
  | "Other";

export interface VendorContact {
  id: string;
  vendorId: string;
  name: string;
  role: VendorContactRole;
  email?: string;
  phone?: string;
}

export type InternalAssignmentRole =
  | "Business owner"
  | "Procurement owner"
  | "Legal contact"
  | "Security contact"
  | "Previous owner";

export interface InternalAssignment {
  id: string;
  vendorId: string;
  userId: string;
  role: InternalAssignmentRole;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
}

export interface AlternativeConsidered {
  name: string;
  summary: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  lifecycleStage: LifecycleStage;
  criticality: Criticality;
  riskLevel: RiskLevel;
  relationshipHealth: RelationshipHealth;
  annualValue: number;
  totalContractValue?: number;
  renewalDate: string;
  renewalNoticeDays: number;
  contractStartDate: string;
  contractEndDate: string;

  // "What Verisk buys"
  productsServices: string[];
  businessUnitsSupported: string[];
  dataSystemsInvolved: string;
  relationshipDescription: string;

  // "Relationship context"
  originalBusinessNeed: string;
  whySelected: string;
  alternativesConsidered: AlternativeConsidered[];
  strategicImportance: string;
  knownDependencies: string;

  // Commercial summary source of truth lives on Contract; this just points to it.
  primaryContractId: string;

  createdAt: string;
  updatedAt: string;
}

export interface LifecycleStageRecord {
  id: string;
  vendorId: string;
  stage: LifecycleStage;
  ownerUserId: string;
  startDate?: string;
  completionDate?: string;
  status: LifecycleStatus;
  summary: string;
  blockingIssue?: string;
  relatedActivityIds: string[];
  order: number;
}

export interface Activity {
  id: string;
  vendorId: string;
  type: ActivityType;
  title: string;
  summary: string;
  occurredAt: string;
  internalParticipants: string[];
  vendorParticipants: string[];
  sourceOrDocumentId?: string;
  relatedLifecycleStage?: LifecycleStage;
  relatedNegotiationId?: string;
  visibility: Visibility;
  isImportant?: boolean;
  followUpAction?: string;
  followUpOwnerUserId?: string;
  followUpDueDate?: string;
  createdByUserId: string;
  relatedDecisionId?: string;
  relatedCommitmentId?: string;
  relatedRiskId?: string;
  relatedContractId?: string;
}

export interface NegotiationItem {
  id: string;
  vendorId: string;
  topic: string;
  category: NegotiationCategory;
  veriskInitialPosition: string;
  vendorInitialPosition: string;
  latestPosition: string;
  finalOutcome?: string;
  concessionByVerisk?: string;
  concessionByVendor?: string;
  rationale: string;
  ownerUserId: string;
  status: NegotiationStatus;
  priority: Priority;
  openedDate: string;
  resolvedDate?: string;
  contractDocumentRef?: string;
  relatedActivityIds: string[];
  renewalImplication?: string;
  revisitAtRenewal: boolean;
  isConfidential: boolean;
}

export interface Decision {
  id: string;
  vendorId: string;
  date: string;
  title: string;
  decision: string;
  rationale: string;
  alternativesConsidered?: string;
  participants: string[];
  decisionOwnerUserId: string;
  supportingSourceId?: string;
  relatedNegotiationId?: string;
  reviewAtRenewal: boolean;
}

export interface Commitment {
  id: string;
  vendorId: string;
  madeBy: CommitmentParty;
  date: string;
  description: string;
  context: string;
  followUpOwnerUserId: string;
  dueDate: string;
  status: CommitmentStatus;
  evidenceOrSource?: string;
  relatedNegotiationId?: string;
  relatedActivityId?: string;
  renewalRelevance?: string;
  isContractual: boolean;
  completedDate?: string;
}

export interface Contract {
  id: string;
  vendorId: string;
  title: string;
  type: ContractType;
  status: ContractStatus;
  startDate: string;
  endDate: string;
  renewalType: RenewalType;
  noticePeriodDays: number;
  annualValue: number;
  totalValue: number;
  businessOwnerUserId: string;
  contractOwnerUserId: string;
  currentVersion: string;
  paymentTerms: string;
  priceEscalationRule: string;
  terminationNoticePeriod: string;
}

export interface Document {
  id: string;
  vendorId: string;
  relatedContractId?: string;
  title: string;
  type: DocumentType;
  version: string;
  date: string;
  uploadedByUserId: string;
  tags: string[];
}

export interface RiskObligation {
  id: string;
  vendorId: string;
  type: RiskType;
  category: string;
  title: string;
  description: string;
  severity: Severity;
  ownerUserId: string;
  dueOrReviewDate?: string;
  status: RiskStatus;
  source?: string;
  mitigationOrAction: string;
  evidence?: string;
  renewalRelevance?: string;
}

export interface HandoverBriefSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  citations: Citation[];
}

export interface HandoverBrief {
  id: string;
  vendorId: string;
  generatedAt: string;
  newOwnerUserId: string;
  ownershipStartDate: string;
  sections: HandoverBriefSection[];
}
