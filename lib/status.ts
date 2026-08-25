import { daysUntil } from "./dates";
import type {
  CommitmentStatus,
  ContractStatus,
  LifecycleStatus,
  NegotiationStatus,
  RelationshipHealth,
  RiskLevel,
  RiskStatus,
  Severity,
} from "./types";

export type StatusTone = "success" | "warning" | "danger" | "neutral" | "brand";

export function relationshipHealthTone(health: RelationshipHealth): StatusTone {
  switch (health) {
    case "Good":
      return "success";
    case "Good with concerns":
      return "warning";
    case "At risk":
    case "Critical":
      return "danger";
  }
}

export function riskLevelTone(level: RiskLevel | Severity): StatusTone {
  switch (level) {
    case "Low":
      return "success";
    case "Medium":
      return "warning";
    case "Medium-High":
    case "High":
    case "Critical":
      return "danger";
  }
}

export function negotiationStatusTone(status: NegotiationStatus): StatusTone {
  switch (status) {
    case "Agreed":
      return "success";
    case "Open":
      return "brand";
    case "Deferred":
      return "warning";
    case "Rejected":
    case "Withdrawn":
      return "neutral";
  }
}

export function commitmentStatusTone(status: CommitmentStatus): StatusTone {
  switch (status) {
    case "Completed":
      return "success";
    case "Open":
      return "brand";
    case "Overdue":
      return "danger";
    case "Waived":
      return "neutral";
  }
}

export function riskStatusTone(status: RiskStatus): StatusTone {
  switch (status) {
    case "Mitigated":
    case "Completed":
      return "success";
    case "Monitoring":
      return "warning";
    case "Overdue":
      return "danger";
    case "Open":
      return "brand";
    case "Accepted":
      return "neutral";
  }
}

export function contractStatusTone(status: ContractStatus): StatusTone {
  switch (status) {
    case "Active":
    case "Executed":
      return "success";
    case "Draft":
      return "brand";
    case "Expired":
    case "Terminated":
      return "neutral";
  }
}

export function lifecycleStatusTone(status: LifecycleStatus): StatusTone {
  switch (status) {
    case "Completed":
      return "success";
    case "Current":
      return "brand";
    case "Blocked":
      return "danger";
    case "Future":
      return "neutral";
  }
}

/** >90 days = neutral, 30-90 = warning, <30 or overdue = danger. */
export function renewalUrgencyTone(renewalDateIso: string): StatusTone {
  const days = daysUntil(renewalDateIso);
  if (days < 30) return "danger";
  if (days <= 90) return "warning";
  return "neutral";
}

export function isCommitmentOverdue(status: CommitmentStatus, dueDate: string): boolean {
  return status === "Overdue" || (status === "Open" && daysUntil(dueDate) < 0);
}

export function isRiskOverdue(status: RiskStatus, dueOrReviewDate?: string): boolean {
  if (status === "Overdue") return true;
  if (!dueOrReviewDate) return false;
  return (status === "Open" || status === "Monitoring") && daysUntil(dueOrReviewDate) < 0;
}

/** Tailwind class triples for each tone: background tint, text, border. */
export const TONE_CLASSES: Record<StatusTone, string> = {
  success: "bg-success-bg text-success border-success-border",
  warning: "bg-warning-bg text-warning border-warning-border",
  danger: "bg-danger-bg text-danger border-danger-border",
  neutral: "bg-neutral-bg text-neutral-tone border-neutral-border",
  brand: "bg-brand-tint text-brand border-brand-tint-strong",
};
