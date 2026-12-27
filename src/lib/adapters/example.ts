/**
 * Sponsor adapter pattern — copy this file per hackathon integration
 * (e.g. vibed-cards.ts, twilio-voice.ts, solana.ts, aws.ts).
 *
 * Rules that keep demos alive:
 *  1. Every adapter has a MOCK mode used when its API key env var is absent,
 *     so the demo works before sandbox keys arrive and if the sponsor API is down.
 *  2. Keys come from environment variables only — never commit secrets.
 *  3. Adapter results that change state should appendAudit() in the caller,
 *     so the audit trail covers external actions too.
 */

export interface AdapterResult<T> {
  ok: boolean;
  mode: "mock" | "sandbox" | "live";
  data: T;
}

const apiKey = () => process.env.EXAMPLE_SANDBOX_API_KEY;

export async function exampleCreateResource(name: string): Promise<AdapterResult<{ id: string; name: string }>> {
  if (!apiKey()) {
    // Mock mode: deterministic fake success for demos/screenshots.
    return { ok: true, mode: "mock", data: { id: `example_demo_${name.toLowerCase().replace(/\s+/g, "_")}`, name } };
  }
  // TODO Phase 2: real sandbox call, e.g.
  // const res = await fetch("https://sandbox.example.com/resources", {
  //   method: "POST",
  //   headers: { Authorization: `Bearer ${apiKey()}`, "Content-Type": "application/json" },
  //   body: JSON.stringify({ name }),
  // });
  // if (!res.ok) throw new Error(`Example API ${res.status}`);
  // return { ok: true, mode: "sandbox", data: await res.json() };
  return { ok: true, mode: "sandbox", data: { id: "not-wired-yet", name } };
}
