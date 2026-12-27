/**
 * Provider-agnostic AI layer.
 *
 * Phase 1: deterministic MOCK responses — no API key needed, demo always works.
 * Phase 2: set AI_PROVIDER + AI_API_KEY + AI_MODEL in .env.local and implement
 * the marked branch for your provider (OpenAI / Anthropic / AWS Bedrock...).
 * Callers only use `askAssistant()` and `answerAgentQuery()`, so swapping
 * providers never touches UI code.
 *
 * Design rule for Isaac's products: AI suggests, a human approves, the audit
 * log records both. Suggestions therefore include a structured `suggestedAction`.
 */

export interface AssistantReply {
  answer: string;
  classification: string;
  citations: string[];
  suggestedAction: { label: string; subject: string; evidence: string } | null;
  provider: string;
}

function provider(): string {
  return process.env.AI_PROVIDER || "mock";
}

/** Deterministic mock so demos are repeatable and screenshots are stable. */
function mockReply(prompt: string): AssistantReply {
  const p = prompt.toLowerCase();
  if (p.includes("sanction")) {
    return {
      answer:
        "This looks like a sanctions-screening alert. Recommended path: disambiguate with date of birth and nationality, document the match rationale, and only clear the alert with a second reviewer if the score stays above your threshold.",
      classification: "Sanctions",
      citations: ["Internal policy: Screening & Alert Handling v1 (fictional)", "Case notes on file"],
      suggestedAction: { label: "Escalate case-002 for second review", subject: "case-002", evidence: "AI suggestion: sanctions alert needs second reviewer before clearance." },
      provider: "mock",
    };
  }
  if (p.includes("kyc") || p.includes("document") || p.includes("address")) {
    return {
      answer:
        "This is a KYC document gap. Recommended path: send a clear request naming the exact document and acceptable formats, apply proportionate account limits until it arrives, and log each reminder as evidence.",
      classification: "KYC / AML",
      citations: ["Internal policy: Customer Due Diligence v1 (fictional)"],
      suggestedAction: { label: "Mark case-004 escalated and log reminder", subject: "case-004", evidence: "AI suggestion: third KYC reminder; limits applied pending proof of address." },
      provider: "mock",
    };
  }
  return {
    answer:
      "Summary: I can classify the issue, draft the next step and cite the policy basis. In demo mode this is a deterministic mock reply — wire a real provider in lib/ai.ts (AI_PROVIDER / AI_API_KEY) for live answers. Any consequential step still needs your approval below.",
    classification: "General",
    citations: ["Demo knowledge base (fictional)"],
    suggestedAction: { label: "Log this review to the audit trail", subject: "assistant", evidence: `AI review requested: "${prompt.slice(0, 120)}"` },
    provider: "mock",
  };
}

export async function askAssistant(prompt: string): Promise<AssistantReply> {
  const p = provider();
  if (p === "mock" || !process.env.AI_API_KEY) return mockReply(prompt);
  // TODO Phase 2: call the configured provider here and map its structured
  // JSON output to AssistantReply. Keep the human-approval contract.
  return { ...mockReply(prompt), provider: `${p} (not wired yet — mock fallback)` };
}

/** Bounded, cited answer for the public agent surface (/api/agent/query). */
export async function answerAgentQuery(question: string) {
  const reply = await askAssistant(question);
  return {
    answer: reply.answer,
    classification: reply.classification,
    citations: reply.citations,
    confidence: "medium" as const,
    bounds: "Demo knowledge only. Not legal or regulatory advice. No customer data is exposed by this endpoint.",
    humanEscalation: {
      required: true,
      reason: "Consequential compliance decisions require a named human approver.",
      route: "POST /api/agent/query with escalate=true, or contact the compliance lead via the dashboard audit log.",
    },
    provider: reply.provider,
  };
}
