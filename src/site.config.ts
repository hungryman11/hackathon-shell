/**
 * site.config.ts — THE single rebrand point for every hackathon clone.
 *
 * To turn this shell into a new hackathon product:
 *   1. Change name / tagline / description / accent below.
 *   2. Edit the landing copy (problem, steps, features).
 *   3. Rename the demo resource if needed (Cases -> Cards / Calls / Obligations).
 * Everything else (dashboard, audit log, webhooks, agent surface) rebrands itself.
 *
 * Example rebrand for a card product:
 *   name: "CardGate", tagline: "Compliance-first virtual cards",
 *   accent: "#38bdf8"
 */
export const site = {
  /** Product name shown in nav, landing hero and agent identity. */
  name: "Northgate Compliance",
  /** Short logo text (initials work well). */
  logoText: "N",
  tagline: "Every obligation owned. Every action audited.",
  description:
    "A compliance workspace for growing fintech teams: track obligations and cases, let an AI assistant draft the next step, and keep a human-approved audit trail for every decision.",
  /** Accent colour (hex). Used for highlights, badges and CTAs. */
  accent: "#34d399",
  /** Demo-mode banner text. Remove when real auth/data is wired. */
  demoBanner: "Demo mode — fictional data, no account needed. Changes reset with the demo data.",
  nav: [
    { label: "Overview", href: "/dashboard" },
    { label: "Cases", href: "/dashboard/cases" },
    { label: "AI Assistant", href: "/dashboard/assistant" },
    { label: "Audit Log", href: "/dashboard/audit" },
    { label: "Webhook Inbox", href: "/dashboard/webhooks" },
  ],
  landing: {
    problemTitle: "Compliance work lives in spreadsheets, inboxes and memory.",
    problemBody:
      "When a regulator, banking partner or auditor asks who approved what and why, small teams scramble. Obligations get missed, evidence gets lost, and AI tools make decisions nobody can explain afterwards.",
    steps: [
      { title: "Capture", body: "Every obligation, case or customer issue becomes a tracked record with an owner, a status and a due date." },
      { title: "Assist", body: "The AI assistant classifies, summarises and drafts the next action — with sources, never silently." },
      { title: "Approve & audit", body: "A human approves consequential actions. Every change writes an audit entry: who, what, when and the evidence." },
    ],
    features: [
      { title: "Case register", body: "Searchable, filterable records with status workflow, owners and risk levels." },
      { title: "Human-approved AI", body: "Structured AI suggestions that only take effect after a person approves them." },
      { title: "Audit trail by default", body: "Creates, edits, approvals and webhook events are logged automatically." },
      { title: "Agent-ready API", body: "A public agent identity and query endpoint so other agents can ask bounded, cited questions." },
      { title: "Webhook inbox", body: "Inbound events from cards, calls or partners land in one inspectable place." },
      { title: "Demo in one click", body: "Seeded fictional data and one-click reset, so judges never face an empty app." },
    ],
  },
} as const;
