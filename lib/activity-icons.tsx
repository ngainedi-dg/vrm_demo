import {
  Users,
  Mail,
  Phone,
  StickyNote,
  Gavel,
  MessageSquareText,
  FileInput,
  FileText,
  ShieldAlert,
  CheckCircle2,
  Handshake,
  UserCog,
  CalendarClock,
  type LucideIcon,
} from "lucide-react";
import type { ActivityType } from "./types";

export const ACTIVITY_ICONS: Record<ActivityType, LucideIcon> = {
  Meeting: Users,
  Email: Mail,
  Call: Phone,
  "Internal note": StickyNote,
  Decision: Gavel,
  "Negotiation update": MessageSquareText,
  "Proposal received": FileInput,
  "Contract version": FileText,
  "Security finding": ShieldAlert,
  Approval: CheckCircle2,
  "Vendor commitment": Handshake,
  "Ownership change": UserCog,
  "Renewal event": CalendarClock,
};
