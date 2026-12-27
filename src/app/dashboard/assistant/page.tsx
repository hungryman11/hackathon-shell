"use client";

import { useState } from "react";
import { Button, Card } from "@/components/ui";
import type { AssistantReply } from "@/lib/ai";

interface Turn { role: "user" | "assistant"; text: string; reply?: AssistantReply; decided?: string }

const EXAMPLES = [
  "A sanctions screening alert has an 82% name match. What should we do?",
  "A customer still has not sent proof of address after three reminders.",
  "Summarise what a compliance lead should check before approving a card limit exception.",
];

export default function AssistantPage() {
  const [prompt, setPrompt] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    setBusy(true);
    setTurns((t) => [...t, { role: "user", text: question }]);
    setPrompt("");
    const res = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: question }) });
    const reply = (await res.json()) as AssistantReply;
    setTurns((t) => [...t, { role: "assistant", text: reply.answer, reply }]);
    setBusy(false);
  }

  async function decide(index: number, approved: boolean) {
    const turn = turns[index];
    const action = turn.reply?.suggestedAction;
    if (!action) return;
    await fetch("/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: approved ? "ai.suggestion_approved" : "ai.suggestion_rejected",
        subject: action.subject,
        evidence: `${approved ? "Approved" : "Rejected"}: ${action.label}. ${action.evidence}`,
      }),
    });
    setTurns((t) => t.map((item, i) => (i === index ? { ...item, decided: approved ? "Approved — written to audit log." : "Rejected — written to audit log." } : item)));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI Assistant</h1>
        <p className="mt-1 text-sm text-slate-400">
          AI suggests, a human approves, the audit log records both. Demo mode uses deterministic mock replies until an AI provider is wired in <code>lib/ai.ts</code>.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map((example) => (
          <button key={example} onClick={() => ask(example)} className="rounded-full border border-line bg-panel px-3 py-1.5 text-left text-xs text-slate-300 hover:border-accent/60">
            {example}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {turns.length === 0 && (
          <Card><p className="text-sm text-slate-400">Ask a question or pick an example above. Suggested actions will appear here for your approval — nothing takes effect automatically.</p></Card>
        )}
        {turns.map((turn, i) => (
          <Card key={i} className={turn.role === "user" ? "border-accent/40" : ""}>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{turn.role === "user" ? "You" : `Assistant · ${turn.reply?.classification} · provider: ${turn.reply?.provider}`}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-100">{turn.text}</p>
            {turn.reply && (
              <>
                <p className="mt-3 text-xs text-slate-400">Citations: {turn.reply.citations.join(" · ")}</p>
                {turn.reply.suggestedAction && !turn.decided && (
                  <div className="mt-4 rounded-lg border border-line bg-panel2 p-4">
                    <p className="text-sm font-medium">Suggested action (needs human approval)</p>
                    <p className="mt-1 text-sm text-slate-300">{turn.reply.suggestedAction.label}</p>
                    <div className="mt-3 flex gap-2">
                      <Button onClick={() => decide(i, true)}>Approve</Button>
                      <Button variant="danger" onClick={() => decide(i, false)}>Reject</Button>
                    </div>
                  </div>
                )}
                {turn.decided && <p className="mt-3 text-sm text-accent">{turn.decided}</p>}
              </>
            )}
          </Card>
        ))}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); ask(prompt); }}
        className="flex gap-2"
      >
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ask about a case, obligation or policy..." />
        <Button type="submit" disabled={busy}>{busy ? "Thinking..." : "Ask"}</Button>
      </form>
    </div>
  );
}
