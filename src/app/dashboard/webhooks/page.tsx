"use client";

import { useCallback, useEffect, useState } from "react";
import { Button, Card, EmptyState } from "@/components/ui";
import type { WebhookEvent } from "@/lib/types";

export default function WebhooksPage() {
  const [events, setEvents] = useState<WebhookEvent[]>([]);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/webhooks");
    const data = await res.json();
    setEvents(data.webhooks || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function simulate() {
    const samples = [
      { source: "cards-sandbox", payload: { type: "card.topup.succeeded", cardId: "card_demo_456", amountUsdc: 500, customer: "Kite & Co Studios (fictional)" } },
      { source: "voice-sandbox", payload: { type: "call.completed", callId: "call_demo_789", outcome: "document_promised", customer: "Blueharbor Trading (fictional)" } },
      { source: "partner-sandbox", payload: { type: "kyc.document.received", document: "proof_of_address", customer: "Adaeze Freight Ltd (fictional)" } },
    ];
    const sample = samples[Math.floor(Math.random() * samples.length)];
    await fetch(`/api/webhooks/${sample.source}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(sample.payload) });
    setMessage(`Simulated ${sample.payload.type} from ${sample.source} — also written to the audit log.`);
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Webhook Inbox</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Inbound events from sponsor APIs land at <code>POST /api/webhooks/[source]</code> and are stored here for inspection. Phase 2 adds signature verification per sponsor.
          </p>
        </div>
        <Button onClick={simulate}>Simulate event</Button>
      </div>

      {message && <p className="rounded-md border border-accent/50 bg-accent/10 px-4 py-2 text-sm text-accent">{message}</p>}

      {events.length === 0 ? (
        <EmptyState title="No webhook events yet" body="Use Simulate event, or POST to /api/webhooks/cards-sandbox." />
      ) : (
        <div className="space-y-3">
          {events.map((event) => (
            <Card key={event.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium"><span className="text-accent">{event.type}</span> <span className="text-slate-400">from {event.source}</span></p>
                <p className="text-xs text-slate-500">{event.id} · {new Date(event.at).toLocaleString()}</p>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-md bg-ink p-3 text-xs text-slate-300">{JSON.stringify(event.payload, null, 2)}</pre>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
