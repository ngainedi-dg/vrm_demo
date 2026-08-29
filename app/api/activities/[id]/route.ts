import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { activities } from "@/lib/db/schema";
import { activityPatchSchema } from "@/lib/validation/apiSchemas";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parsed = activityPatchSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const [data] = await db.update(activities).set(parsed.data).where(eq(activities.id, id)).returning();
  if (!data) {
    return NextResponse.json({ error: `Activity ${id} not found` }, { status: 404 });
  }
  return NextResponse.json({ data });
}
