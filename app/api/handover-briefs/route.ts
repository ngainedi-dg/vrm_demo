import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { handoverBriefs } from "@/lib/db/schema";
import { handoverBriefBodySchema } from "@/lib/validation/apiSchemas";

export async function POST(request: Request) {
  const parsed = handoverBriefBodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const [data] = await db
    .insert(handoverBriefs)
    .values(parsed.data)
    .onConflictDoUpdate({
      target: handoverBriefs.vendorId,
      set: parsed.data,
    })
    .returning();
  return NextResponse.json({ data });
}
