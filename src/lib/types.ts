/** Shared domain types for the shell. Rename/extend per hackathon. */

export type CaseStatus = "open" | "in_review" | "escalated" | "resolved";
export type RiskLevel = "low" | "medium" | "high";

export interface CaseRecord {
  id: string;
  title: string;
  customer: string; // fictional demo names only
  category: string;
  status: CaseStatus;
  risk: RiskLevel;
  owner: string;
  dueDate: string; // ISO date
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditEntry {
  id: string;
  at: string; // ISO timestamp
  actor: string; // who
  action: string; // what
  subject: string; // record id / area affected
  evidence: string; // why / supporting note
}

export interface WebhookEvent {
  id: string;
  at: string;
  source: string;
  type: string;
  payload: Record<string, unknown>;
}
