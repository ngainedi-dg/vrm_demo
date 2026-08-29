import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";

export async function GET() {
  const [
    users,
    vendors,
    vendorContacts,
    internalAssignments,
    lifecycleStageRecords,
    activities,
    negotiationItems,
    decisions,
    commitments,
    contracts,
    documents,
    riskObligations,
    handoverBriefs,
  ] = await Promise.all([
    db.select().from(schema.users),
    db.select().from(schema.vendors),
    db.select().from(schema.vendorContacts),
    db.select().from(schema.internalAssignments),
    db.select().from(schema.lifecycleStageRecords),
    db.select().from(schema.activities),
    db.select().from(schema.negotiationItems),
    db.select().from(schema.decisions),
    db.select().from(schema.commitments),
    db.select().from(schema.contracts),
    db.select().from(schema.documents),
    db.select().from(schema.riskObligations),
    db.select().from(schema.handoverBriefs),
  ]);

  return NextResponse.json({
    users,
    vendors,
    vendorContacts,
    internalAssignments,
    lifecycleStageRecords,
    activities,
    negotiationItems,
    decisions,
    commitments,
    contracts,
    documents,
    riskObligations,
    handoverBriefs,
  });
}
