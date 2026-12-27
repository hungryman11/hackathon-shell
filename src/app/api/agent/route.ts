import { NextResponse } from "next/server";
import { site } from "@/site.config";

export const dynamic = "force-dynamic";

/**
 * GET /api/agent — public agent identity/capabilities description.
 * Seeds the Open Agentic Web "Compliance Agent Passport" entry:
 * other agents can discover who this agent is, what it can answer,
 * its evidence sources and its escalation limits.
 */
export async function GET() {
  return NextResponse.json({
    agent: {
      name: `${site.name} Compliance Agent`,
      version: "0.1.0-demo",
      description: site.description,
      operator: "Demo operator (fictional)",
      jurisdictions: ["Demo jurisdiction"],
      capabilities: [
        { id: "classify-case", description: "Classify a compliance case (KYC/AML, sanctions, obligation, cards)." },
        { id: "draft-next-step", description: "Draft a bounded next action with citations for human approval." },
        { id: "audit-trail", description: "Every consequential action is recorded with actor, action and evidence." },
      ],
      evidenceSources: ["Internal policy library (fictional demo)", "Case records (fictional demo)"],
      limits: [
        "Not legal or regulatory advice.",
        "No customer data exposed.",
        "Consequential decisions require named human approval.",
      ],
      endpoints: {
        identity: "GET /api/agent",
        query: "POST /api/agent/query  { \"question\": \"...\" }",
      },
      humanEscalation: "Escalations route to the compliance lead and are written to the audit log.",
    },
  });
}
