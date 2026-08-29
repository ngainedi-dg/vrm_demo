import { NextResponse } from "next/server";
import { reseedDatabase } from "@/lib/db/seed-data";

export async function POST() {
  await reseedDatabase();
  return NextResponse.json({ ok: true });
}
