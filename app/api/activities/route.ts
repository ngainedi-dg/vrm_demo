import { NextResponse } from "next/server";
import { db } from "@/lib/db/client";
import { activities } from "@/lib/db/schema";
import { activityBodySchema } from "@/lib/validation/apiSchemas";

export async function POST(request: Request) {
  const parsed = activityBodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.message }, { status: 400 });
  }

  const [data] = await db.insert(activities).values(parsed.data).returning();
  return NextResponse.json({ data });
}
