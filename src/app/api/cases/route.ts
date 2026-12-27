import { NextResponse } from "next/server";
import { createCase, listCases } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ cases: listCases() });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body.title || !body.customer) {
    return NextResponse.json({ error: "title and customer are required" }, { status: 400 });
  }
  const record = createCase({
    title: String(body.title),
    customer: String(body.customer),
    category: String(body.category || "General"),
    status: body.status || "open",
    risk: body.risk || "medium",
    owner: String(body.owner || "Demo User"),
    dueDate: String(body.dueDate || new Date().toISOString().slice(0, 10)),
    notes: String(body.notes || ""),
  });
  return NextResponse.json({ case: record }, { status: 201 });
}
