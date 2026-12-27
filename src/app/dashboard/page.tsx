"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, RiskBadge, StatusBadge } from "@/components/ui";
import type { AuditEntry, CaseRecord } from "@/lib/types";

export default function OverviewPage() {
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [audit, setAudit] = useState<AuditEntry[]>([]);

  useEffect(() => {
    fetch("/api/cases").then((r) => r.json()).then((d) => setCases(d.cases || []));
    fetch("/api/audit").then((r) => r.json()).then((d) => setAudit(d.audit || []));
  }, []);

  const stats = [
    { label: "Open cases", value: cases.filter((c) => c.status === "open").length },
    { label: "In review", value: cases.filter((c) => c.status === "in_review").length },
    { label: "Escalated", value: cases.filter((c) => c.status === "escalated").length },
    { label: "Audit entries", value: audit.length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Compliance overview</h1>
        <p className="mt-1 text-sm text-slate-400">Fictional demo workspace. Every action you take here writes to the audit log.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <p className="text-sm text-slate-400">{s.label}</p>
            <p className="mt-1 text-3xl font-bold">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Recent cases</h2>
            <Link href="/dashboard/cases" className="text-sm text-accent">View all</Link>
          </div>
          <ul className="space-y-3">
            {cases.slice(0, 5).map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{c.title}</p>
                  <p className="text-xs text-slate-400">{c.customer} · due {c.dueDate}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <RiskBadge risk={c.risk} />
                  <StatusBadge status={c.status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Latest audit entries</h2>
            <Link href="/dashboard/audit" className="text-sm text-accent">Full audit log</Link>
          </div>
          <ul className="space-y-3">
            {audit.slice(0, 5).map((a) => (
              <li key={a.id} className="border-b border-line pb-3 last:border-0">
                <p className="text-sm"><span className="font-medium text-accent">{a.action}</span> <span className="text-slate-400">on {a.subject}</span></p>
                <p className="text-xs text-slate-400">{a.actor} · {new Date(a.at).toLocaleString()}</p>
                <p className="mt-1 text-sm text-slate-300">{a.evidence}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
