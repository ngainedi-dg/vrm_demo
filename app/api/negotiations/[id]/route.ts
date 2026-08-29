import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { negotiationItems } from "@/lib/db/schema";
import { negotiationPatchSchema } from "@/lib/validation/apiSchemas";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parsed = negotiationPatchSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const [data] = await db
    .update(negotiationItems)
    .set(parsed.data)
    .where(eq(negotiationItems.id, id))
    .returning();
  if (!data) {
    return NextResponse.json({ error: `Negotiation ${id} not found` }, { status: 404 });
  }
  return NextResponse.json({ data });
}
