"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/site.config";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function resetDemo() {
    await fetch("/api/demo/reset", { method: "POST" });
    router.refresh();
    window.location.reload();
  }

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-panel p-5 md:flex">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent font-bold text-ink">{site.logoText}</span>
          <span className="font-semibold leading-tight">{site.name}</span>
        </Link>
        <nav className="mt-8 flex flex-col gap-1">
          {site.nav.map((item) => {
            const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm ${active ? "bg-panel2 font-semibold text-accent" : "text-slate-300 hover:bg-panel2"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto space-y-3">
          <p className="rounded-md border border-line bg-panel2 p-3 text-xs text-slate-400">{site.demoBanner}</p>
          <button onClick={resetDemo} className="w-full rounded-md border border-line px-3 py-2 text-sm text-slate-200 hover:border-accent/60">
            Reset demo data
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-line bg-panel px-5 py-4">
          <div>
            <p className="font-semibold md:hidden">{site.name}</p>
            <p className="hidden text-sm text-slate-400 md:block">{site.tagline}</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden rounded-full border border-accent/50 px-3 py-1 text-accent sm:inline">Demo mode</span>
            <span className="text-slate-300">Demo User · Compliance Lead</span>
          </div>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b border-line px-5 py-3 md:hidden">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-full border border-line px-3 py-1 text-sm">
              {item.label}
            </Link>
          ))}
        </nav>
        <main className="mx-auto max-w-6xl p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
