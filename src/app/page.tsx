import Link from "next/link";
import { site } from "@/site.config";
import { Card } from "@/components/ui";

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-6xl px-6">
      <header className="flex items-center justify-between py-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent font-bold text-ink">{site.logoText}</span>
          <span className="font-semibold">{site.name}</span>
        </div>
        <Link href="/dashboard" className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink hover:brightness-110">
          Open live demo
        </Link>
      </header>

      <section className="py-16 text-center sm:py-24">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">{site.tagline}</p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{site.name}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">{site.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard" className="rounded-md bg-accent px-6 py-3 font-semibold text-ink hover:brightness-110">
            Try the demo workspace
          </Link>
          <Link href="/dashboard/assistant" className="rounded-md border border-line bg-panel px-6 py-3 font-semibold hover:border-accent/60">
            See human-approved AI
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-500">{site.demoBanner}</p>
      </section>

      <section className="py-10">
        <h2 className="text-2xl font-bold">{site.landing.problemTitle}</h2>
        <p className="mt-3 max-w-3xl text-slate-300">{site.landing.problemBody}</p>
      </section>

      <section className="grid gap-4 py-10 sm:grid-cols-3">
        {site.landing.steps.map((step, i) => (
          <Card key={step.title}>
            <p className="text-sm font-bold text-accent">Step {i + 1}</p>
            <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{step.body}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {site.landing.features.map((feature) => (
          <Card key={feature.title}>
            <h3 className="font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{feature.body}</p>
          </Card>
        ))}
      </section>

      <section className="py-14 text-center">
        <h2 className="text-2xl font-bold">Judges: start with the seeded workspace.</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">
          Cases, AI suggestions with human approval, webhook events and the full audit trail are already populated with fictional data.
        </p>
        <Link href="/dashboard" className="mt-6 inline-block rounded-md bg-accent px-6 py-3 font-semibold text-ink hover:brightness-110">
          Open the dashboard
        </Link>
      </section>

      <footer className="border-t border-line py-8 text-sm text-slate-500">
        {site.name} — hackathon shell demo. Fictional data only; not legal or regulatory advice.
      </footer>
    </main>
  );
}
