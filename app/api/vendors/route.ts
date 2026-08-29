import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { vendors } from "@/lib/db/schema";
import { vendorBodySchema } from "@/lib/validation/apiSchemas";

export async function POST(request: Request) {
  const parsed = vendorBodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const [data] = await db.insert(vendors).values(parsed.data).returning();
  return NextResponse.json({ data });
}
