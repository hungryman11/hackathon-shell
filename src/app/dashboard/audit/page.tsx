"use client";

import { useEffect, useState } from "react";
import { EmptyState } from "@/components/ui";
import type { AuditEntry } from "@/lib/types";

export default function AuditPage() {
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/audit").then((r) => r.json()).then((d) => setAudit(d.audit || []));
  }, []);

  const filtered = audit.filter((a) => `${a.actor} ${a.action} ${a.subject} ${a.evidence}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Audit Log</h1>
        <p className="mt-1 text-sm text-slate-400">Who did what, when, and the evidence. Case changes, AI approvals, webhook events and agent queries all land here automatically.</p>
      </div>
      <input className="max-w-sm" placeholder="Search actor, action, subject, evidence..." value={query} onChange={(e) => setQuery(e.target.value)} />
      {filtered.length === 0 ? (
        <EmptyState title="No audit entries match" body="Actions taken in this demo will appear here." />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-panel">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-slate-400">
              <tr><th className="px-4 py-3">When</th><th className="px-4 py-3">Actor</th><th className="px-4 py-3">Action</th><th className="px-4 py-3">Subject</th><th className="px-4 py-3">Evidence</th></tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-b border-line/60 last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 text-slate-400">{new Date(a.at).toLocaleString()}</td>
                  <td className="px-4 py-3">{a.actor}</td>
                  <td className="px-4 py-3 font-medium text-accent">{a.action}</td>
                  <td className="px-4 py-3 text-slate-300">{a.subject}</td>
                  <td className="px-4 py-3 text-slate-300">{a.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
