# Hackathon Shell

A reusable Next.js shell for shipping hackathon products fast: landing page,
dashboard, generic CRUD resource, human-approved AI assistant, audit log,
webhook inbox and a public agent surface — running in **demo mode with zero
external accounts or API keys**.

The shell is infrastructure, not the submitted product. For each hackathon,
build the sponsor integration + one differentiated workflow on top, and check
that event's rules on pre-existing/boilerplate code.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start          # serve the production build
```

No `.env` file is required for demo mode. Data is fictional, in-memory and
resets on restart or via **Reset demo data** in the dashboard sidebar.

## Clone → rebrand → deploy in under an hour

1. **Clone/copy** this folder to a new repo for the hackathon.
2. **Rebrand** in `src/site.config.ts` only: name, logo text, tagline,
   description, accent colour, landing copy, nav labels.
3. **Rename the resource** if needed: `Cases` → `Cards` / `Calls` /
   `Obligations` (page in `src/app/dashboard/cases`, API in `src/app/api/cases`,
   types in `src/lib/types.ts`, seed data in `src/lib/store.ts`).
4. **Replace seed data** in `src/lib/store.ts` with fictional data for the new
   product story. Never use real customer data in a hackathon demo.
5. **Add the sponsor adapter** (see below) and the one differentiated workflow.
6. **Deploy** to Vercel: import the GitHub repo, accept the Next.js defaults,
   add any env vars, deploy. You get a public judge URL plus preview URLs per
   branch. (Deployment is a Phase 2 step — nothing here deploys itself.)
7. **Record the demo** against the seeded workspace; judges should never face
   an empty app or a sign-up wall.

## What's inside

| Route | Purpose |
|---|---|
| `/` | Landing page (hero, problem, how it works, features, demo CTA) |
| `/dashboard` | Overview: stat cards, recent cases, latest audit entries |
| `/dashboard/cases` | Generic CRUD resource: search/filter, create, edit, status workflow, delete, detail view |
| `/dashboard/assistant` | AI chat with citations + human approve/reject (writes to audit log) |
| `/dashboard/audit` | Audit log: who / what / when / evidence for every action |
| `/dashboard/webhooks` | Webhook inbox + simulate-event button |
| `GET /api/agent` | Public agent identity/capabilities JSON |
| `POST /api/agent/query` | Cited, bounded agent answer with human-escalation field |
| `POST /api/webhooks/[source]` | Receive sponsor webhook events |
| `POST /api/demo/reset` | Reset fictional demo data (remove/auth-gate in production) |

## Environment variables

Copy `.env.example` to `.env.local`. All are optional in demo mode.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (Phase 2 persistence/auth) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (browser-safe, RLS protected) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase key — never expose to the browser |
| `AI_PROVIDER` | `mock` (default) / `openai` / `anthropic` / `bedrock` |
| `AI_API_KEY` | AI provider key, server-side only |
| `AI_MODEL` | Model name for the chosen provider |
| `*_SANDBOX_API_KEY` etc. | Sponsor adapter keys, sandbox only, per hackathon |

Never commit real secrets. `.env*` is gitignored except `.env.example`.

## Swap the demo store for Supabase (Phase 2)

All data access goes through `src/lib/store.ts`. Its exported functions
(`listCases`, `createCase`, `updateCase`, `deleteCase`, `appendAudit`,
`listAudit`, `recordWebhook`, `listWebhooks`, `resetDemoData`) are the contract.

1. Create a Supabase project; create tables `cases`, `audit_entries`,
   `webhook_events` mirroring `src/lib/types.ts`.
2. Enable row-level security; add policies for the demo/authenticated roles.
3. Install `@supabase/supabase-js`, create a server client from env vars.
4. Reimplement each store function with Supabase queries (make them `async`
   and `await` them in route handlers).
5. Add Supabase Auth (email/Google) and protect `/dashboard` routes; keep a
   seeded demo account for judges if the rules allow.

## Wire a real AI provider (Phase 2)

`src/lib/ai.ts` is provider-agnostic. Implement the marked branch in
`askAssistant()` for your provider, returning the same `AssistantReply` shape
(answer, classification, citations, suggestedAction). The human-approval UI
and audit logging keep working unchanged.

## Add a sponsor adapter

Copy `src/lib/adapters/example.ts` to e.g. `vibed-cards.ts` or
`twilio-voice.ts`:

- Mock mode when the sandbox key env var is absent (demo always works).
- Sandbox keys from env vars only; no live keys, no real money in hackathons.
- Call `appendAudit()` for any adapter action that changes state.
- Point sponsor webhooks at `POST /api/webhooks/[source]` and add signature
  verification in `src/app/api/webhooks/[source]/route.ts`.

## Submission checklist

- [ ] Rules checked: eligibility, pre-existing code/boilerplate, open-source
      requirement, demo video length, deadline timezone.
- [ ] Sponsor technology genuinely used and visible in the demo.
- [ ] Public demo URL works logged-out; seeded data present; reset works.
- [ ] No real customer data, no GAITECH core IP, no secrets in repo/history.
- [ ] README updated for this product: problem, solution, architecture,
      how to run, what's mock vs live.
- [ ] Demo video: problem (20s) → workflow (60s) → audit/trust moment (20s)
      → close (10s). Speak it yourself if rules require.
- [ ] Screenshots: landing, dashboard, core workflow, audit log.
- [ ] Submission answers drafted before the final hour; submit early, then
      keep improving if the platform allows edits.
