export { USERS, CURRENT_USER, userById, userName } from "./users";
export { VENDORS, vendorById } from "./vendors";
export { VENDOR_CONTACTS, contactsForVendor } from "./vendorContacts";
export { INTERNAL_ASSIGNMENTS, assignmentsForVendor, currentAssignee } from "./internalAssignments";
export { LIFECYCLE_STAGE_RECORDS, stagesForVendor } from "./lifecycleStageRecords";
export { ACTIVITIES, activitiesForVendor } from "./activities";
export { NEGOTIATION_ITEMS, negotiationsForVendor, negotiationById } from "./negotiationItems";
export { DECISIONS, decisionsForVendor } from "./decisions";
export { COMMITMENTS, commitmentsForVendor } from "./commitments";
export { CONTRACTS, contractById, contractsForVendor } from "./contracts";
export { DOCUMENTS, documentsForVendor } from "./documents";
export { RISK_OBLIGATIONS, risksForVendor } from "./riskObligations";

// Bump this whenever the shape or content of seed data changes so persisted
// localStorage state is discarded and re-seeded instead of going stale.
export const SEED_VERSION = "2026-08-25.1";
