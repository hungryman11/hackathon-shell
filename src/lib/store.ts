/**
 * Demo store — in-memory, seeded with fictional data.
 *
 * WHY: Phase 1 must run with zero external accounts or API keys.
 * PHASE 2: replace this module's internals with Supabase queries.
 * The exported function signatures are the contract — route handlers and
 * pages only call these functions, so swapping the backend touches one file.
 *
 * Note: in-memory state resets on server restart / redeploy. That is fine
 * for demos; it is NOT production persistence.
 */
import type { AuditEntry, CaseRecord, WebhookEvent } from "./types";

interface DemoDb {
  cases: CaseRecord[];
  audit: AuditEntry[];
  webhooks: WebhookEvent[];
  seq: number;
}

const DEMO_ACTOR = "Demo User (Compliance Lead)";

function seed(): DemoDb {
  const now = new Date().toISOString();
  const cases: CaseRecord[] = [
    { id: "case-001", title: "Verify source of funds for high-value transfer", customer: "Adaeze Freight Ltd (fictional)", category: "KYC / AML", status: "in_review", risk: "high", owner: "Demo User", dueDate: "2027-01-05", notes: "Customer provided invoices; awaiting bank statement match.", createdAt: now, updatedAt: now },
    { id: "case-002", title: "Sanctions screening alert — name similarity", customer: "Blueharbor Trading (fictional)", category: "Sanctions", status: "open", risk: "medium", owner: "Unassigned", dueDate: "2027-01-03", notes: "Fuzzy match score 82%. Needs date-of-birth disambiguation.", createdAt: now, updatedAt: now },
    { id: "case-003", title: "Quarterly obligation evidence pack", customer: "Internal — Northgate (fictional)", category: "Obligation", status: "open", risk: "low", owner: "Demo User", dueDate: "2027-01-10", notes: "Collect control test results and sign-offs.", createdAt: now, updatedAt: now },
    { id: "case-004", title: "Missing KYC document — proof of address", customer: "Kite & Co Studios (fictional)", category: "KYC / AML", status: "escalated", risk: "medium", owner: "Demo User", dueDate: "2027-01-02", notes: "Third reminder sent. Account limits applied until received.", createdAt: now, updatedAt: now },
    { id: "case-005", title: "Card spend limit exception request", customer: "Marlin Remote Team (fictional)", category: "Cards", status: "resolved", risk: "low", owner: "Demo User", dueDate: "2026-12-30", notes: "Approved with merchant-category controls. See audit log.", createdAt: now, updatedAt: now },
    { id: "case-006", title: "New jurisdiction licensing checklist", customer: "Internal — Northgate (fictional)", category: "Obligation", status: "in_review", risk: "high", owner: "Demo User", dueDate: "2027-01-15", notes: "Map local obligations to existing controls before launch decision.", createdAt: now, updatedAt: now },
  ];
  const audit: AuditEntry[] = [
    { id: "audit-001", at: now, actor: "System", action: "demo.seeded", subject: "demo-data", evidence: "Fictional demo dataset loaded." },
    { id: "audit-002", at: now, actor: DEMO_ACTOR, action: "case.status_changed", subject: "case-005", evidence: "Approved with merchant-category controls; limit exception documented." },
  ];
  const webhooks: WebhookEvent[] = [
    { id: "evt-001", at: now, source: "cards-sandbox", type: "card.topup.succeeded", payload: { cardId: "card_demo_123", amountUsdc: 250, customer: "Marlin Remote Team (fictional)" } },
  ];
  return { cases, audit, webhooks, seq: 100 };
}

// Survive Next.js hot-reloads in dev by stashing state on globalThis.
const g = globalThis as unknown as { __shellDb?: DemoDb };
function db(): DemoDb {
  if (!g.__shellDb) g.__shellDb = seed();
  return g.__shellDb;
}

function nextId(prefix: string): string {
  const d = db();
  d.seq += 1;
  return `${prefix}-${d.seq}`;
}

export function appendAudit(action: string, subject: string, evidence: string, actor = DEMO_ACTOR): AuditEntry {
  const entry: AuditEntry = { id: nextId("audit"), at: new Date().toISOString(), actor, action, subject, evidence };
  db().audit.unshift(entry);
  return entry;
}

/* ---------------- Cases (generic CRUD resource pattern) ---------------- */

export function listCases(): CaseRecord[] {
  return [...db().cases].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function createCase(input: Omit<CaseRecord, "id" | "createdAt" | "updatedAt">): CaseRecord {
  const now = new Date().toISOString();
  const record: CaseRecord = { ...input, id: nextId("case"), createdAt: now, updatedAt: now };
  db().cases.unshift(record);
  appendAudit("case.created", record.id, `Created "${record.title}" for ${record.customer}.`);
  return record;
}

export function updateCase(id: string, patch: Partial<Omit<CaseRecord, "id" | "createdAt">>): CaseRecord | null {
  const record = db().cases.find((c) => c.id === id);
  if (!record) return null;
  const before = record.status;
  Object.assign(record, patch, { updatedAt: new Date().toISOString() });
  if (patch.status && patch.status !== before) {
    appendAudit("case.status_changed", id, `Status ${before} -> ${patch.status}. ${patch.notes ?? ""}`.trim());
  } else {
    appendAudit("case.updated", id, `Updated "${record.title}".`);
  }
  return record;
}

export function deleteCase(id: string): boolean {
  const d = db();
  const idx = d.cases.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  const [removed] = d.cases.splice(idx, 1);
  appendAudit("case.deleted", id, `Deleted "${removed.title}".`);
  return true;
}

/* ---------------- Audit & webhooks ---------------- */

export function listAudit(): AuditEntry[] {
  return [...db().audit];
}

export function listWebhooks(): WebhookEvent[] {
  return [...db().webhooks];
}

export function recordWebhook(source: string, payload: Record<string, unknown>): WebhookEvent {
  const type = typeof payload.type === "string" ? payload.type : "event.received";
  const event: WebhookEvent = { id: nextId("evt"), at: new Date().toISOString(), source, type, payload };
  db().webhooks.unshift(event);
  appendAudit("webhook.received", event.id, `${source} sent ${type}.`, "System (webhook)");
  return event;
}

export function resetDemoData(): void {
  g.__shellDb = seed();
  appendAudit("demo.reset", "demo-data", "Demo data reset to the fictional seed dataset.");
}
