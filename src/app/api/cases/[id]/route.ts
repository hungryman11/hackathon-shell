import { NextResponse } from "next/server";
import { deleteCase, updateCase } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const updated = updateCase(id, body);
  if (!updated) return NextResponse.json({ error: "case not found" }, { status: 404 });
  return NextResponse.json({ case: updated });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!deleteCase(id)) return NextResponse.json({ error: "case not found" }, { status: 404 });
  return NextResponse.json({ deleted: id });
}
