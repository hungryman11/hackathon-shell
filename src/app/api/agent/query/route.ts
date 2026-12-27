import { NextResponse } from "next/server";
import { answerAgentQuery } from "@/lib/ai";
import { appendAudit } from "@/lib/store";

export const dynamic = "force-dynamic";

/** POST /api/agent/query { "question": "..." } -> cited, bounded answer. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const question = String(body.question || "").trim();
  if (!question) return NextResponse.json({ error: "question is required" }, { status: 400 });
  const result = await answerAgentQuery(question);
  appendAudit("agent.query", "public-agent", `External agent asked: "${question.slice(0, 120)}"`, "External agent (demo)");
  return NextResponse.json(result);
}
