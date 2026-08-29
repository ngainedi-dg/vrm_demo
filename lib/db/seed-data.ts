// Shared truncate-and-reseed logic, used by both the one-off local seed
// script (scripts/seed.ts) and the in-app "Reset Demo Data" action, which
// needs a server-side equivalent now that Neon (not localStorage) holds state.

import { db } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import {
  ACTIVITIES,
  COMMITMENTS,
  CONTRACTS,
  DECISIONS,
  DOCUMENTS,
  INTERNAL_ASSIGNMENTS,
  LIFECYCLE_STAGE_RECORDS,
  NEGOTIATION_ITEMS,
  RISK_OBLIGATIONS,
  USERS,
  VENDORS,
  VENDOR_CONTACTS,
} from "@/lib/seed";

const TABLES = [
  schema.riskObligations,
  schema.documents,
  schema.contracts,
  schema.commitments,
  schema.decisions,
  schema.negotiationItems,
  schema.activities,
  schema.lifecycleStageRecords,
  schema.internalAssignments,
  schema.vendorContacts,
  schema.handoverBriefs,
  schema.vendors,
  schema.users,
];

export async function reseedDatabase(): Promise<void> {
  for (const table of TABLES) {
    await db.delete(table);
  }

  await db.insert(schema.users).values(USERS);
  await db.insert(schema.vendors).values(VENDORS);
  await db.insert(schema.vendorContacts).values(VENDOR_CONTACTS);
  await db.insert(schema.internalAssignments).values(INTERNAL_ASSIGNMENTS);
  await db.insert(schema.lifecycleStageRecords).values(LIFECYCLE_STAGE_RECORDS);
  await db.insert(schema.activities).values(ACTIVITIES);
  await db.insert(schema.negotiationItems).values(NEGOTIATION_ITEMS);
  await db.insert(schema.decisions).values(DECISIONS);
  await db.insert(schema.commitments).values(COMMITMENTS);
  await db.insert(schema.contracts).values(CONTRACTS);
  await db.insert(schema.documents).values(DOCUMENTS);
  await db.insert(schema.riskObligations).values(RISK_OBLIGATIONS);
}
