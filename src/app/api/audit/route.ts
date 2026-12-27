import { NextResponse } from "next/server";
import { appendAudit, listAudit } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ audit: listAudit() });
}

/** Used by the AI assistant approve/reject step and other UI actions. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body.action || !body.subject) {
    return NextResponse.json({ error: "action and subject are required" }, { status: 400 });
  }
  const entry = appendAudit(String(body.action), String(body.subject), String(body.evidence || ""));
  return NextResponse.json({ entry }, { status: 201 });
}
