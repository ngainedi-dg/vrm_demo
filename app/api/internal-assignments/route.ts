import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { internalAssignments } from "@/lib/db/schema";
import { internalAssignmentBodySchema } from "@/lib/validation/apiSchemas";

export async function POST(request: Request) {
  const parsed = internalAssignmentBodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const [data] = await db.insert(internalAssignments).values(parsed.data).returning();
  return NextResponse.json({ data });
}
