import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { negotiationItems } from "@/lib/db/schema";
import { negotiationBodySchema } from "@/lib/validation/apiSchemas";

export async function POST(request: Request) {
  const parsed = negotiationBodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const [data] = await db.insert(negotiationItems).values(parsed.data).returning();
  return NextResponse.json({ data });
}
