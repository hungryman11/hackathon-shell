import { NextResponse } from "next/server";
import { resetDemoData } from "@/lib/store";

export const dynamic = "force-dynamic";

/** One-click demo reset. Remove or auth-gate before any real deployment. */
export async function POST() {
  resetDemoData();
  return NextResponse.json({ reset: true });
}
