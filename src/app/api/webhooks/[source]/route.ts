import { NextResponse } from "next/server";
import { recordWebhook } from "@/lib/store";

export const dynamic = "force-dynamic";

/**
 * POST /api/webhooks/[source]
 * e.g. POST /api/webhooks/cards-sandbox  { "type": "card.topup.succeeded", ... }
 * Phase 2: verify sponsor signatures here before recording.
 */
export async function POST(req: Request, { params }: { params: Promise<{ source: string }> }) {
  const { source } = await params;
  const payload = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const event = recordWebhook(source, payload);
  return NextResponse.json({ received: true, eventId: event.id }, { status: 202 });
}
