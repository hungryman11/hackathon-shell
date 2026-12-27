"use client";

/**
 * Generic CRUD resource pattern — copy this page for Cards / Calls /
 * Obligations in a hackathon clone and rename the resource.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button, Card, EmptyState, RiskBadge, StatusBadge } from "@/components/ui";
import type { CaseRecord, CaseStatus } from "@/lib/types";

const STATUSES: CaseStatus[] = ["open", "in_review", "escalated", "resolved"];
const emptyForm = { title: "", customer: "", category: "KYC / AML", risk: "medium", owner: "Demo User", dueDate: "2027-01-10", notes: "" };

export default function CasesPage() {
  const [cases, setCases] = useState<CaseRecord[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<CaseRecord | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/cases");
    const data = await res.json();
    setCases(data.cases || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(
    () =>
      cases.filter((c) => {
        const matchesQuery = `${c.title} ${c.customer} ${c.category}`.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = statusFilter === "all" || c.status === statusFilter;
        return matchesQuery && matchesStatus;
      }),
    [cases, query, statusFilter]
  );

  async function submitForm(e: React.FormEvent) {
    e.preventDefault();
    if (editing) {
      await fetch(`/api/cases/${editing}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      setMessage("Case updated — audit entry written.");
    } else {
      await fetch("/api/cases", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      setMessage("Case created — audit entry written.");
    }
    setForm(emptyForm);
    setEditing(null);
    load();
  }

  async function changeStatus(record: CaseRecord, status: CaseStatus) {
    await fetch(`/api/cases/${record.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, notes: record.notes }),
    });
    setMessage(`Status changed to ${status.replace("_", " ")} — audit entry written.`);
    load();
  }

  async function remove(record: CaseRecord) {
    if (!window.confirm(`Delete "${record.title}"? This writes an audit entry.`)) return;
    await fetch(`/api/cases/${record.id}`, { method: "DELETE" });
    setSelected(null);
    setMessage("Case deleted — audit entry written.");
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Cases</h1>
        <p className="mt-1 text-sm text-slate-400">Generic CRUD resource pattern. Create, edit, change status or delete — every action is audited.</p>
      </div>

      {message && <p className="rounded-md border border-accent/50 bg-accent/10 px-4 py-2 text-sm text-accent">{message}</p>}

      <Card>
        <h2 className="mb-3 font-semibold">{editing ? "Edit case" : "New case"}</h2>
        <form onSubmit={submitForm} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div><label>Title</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Verify source of funds" /></div>
          <div><label>Customer (fictional)</label><input required value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} placeholder="e.g. Example Ltd (fictional)" /></div>
          <div>
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {["KYC / AML", "Sanctions", "Obligation", "Cards", "General"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label>Risk</label>
            <select value={form.risk} onChange={(e) => setForm({ ...form, risk: e.target.value })}>
              {["low", "medium", "high"].map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div><label>Owner</label><input value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} /></div>
          <div><label>Due date</label><input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} /></div>
          <div className="sm:col-span-2 lg:col-span-3"><label>Notes / evidence</label><textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="What evidence supports this case?" /></div>
          <div className="flex gap-2">
            <Button type="submit">{editing ? "Save changes" : "Create case"}</Button>
            {editing && <Button variant="ghost" onClick={() => { setEditing(null); setForm(emptyForm); }}>Cancel</Button>}
          </div>
        </form>
      </Card>

      <div className="flex flex-wrap gap-3">
        <input className="max-w-sm" placeholder="Search title, customer, category..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="max-w-[180px]" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No cases match" body="Try a different search, or reset the demo data from the sidebar." />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-panel">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-slate-400">
              <tr><th className="px-4 py-3">Case</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Risk</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Due</th><th className="px-4 py-3">Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-line/60 last:border-0 hover:bg-panel2/60">
                  <td className="px-4 py-3">
                    <button className="text-left font-medium hover:text-accent" onClick={() => setSelected(c)}>{c.title}</button>
                    <p className="text-xs text-slate-400">{c.customer} · {c.id}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{c.category}</td>
                  <td className="px-4 py-3"><RiskBadge risk={c.risk} /></td>
                  <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                  <td className="px-4 py-3 text-slate-300">{c.dueDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      <select aria-label="Change status" className="!w-auto !px-2 !py-1 text-xs" value={c.status} onChange={(e) => changeStatus(c, e.target.value as CaseStatus)}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                      </select>
                      <Button variant="ghost" onClick={() => { setEditing(c.id); setForm({ title: c.title, customer: c.customer, category: c.category, risk: c.risk, owner: c.owner, dueDate: c.dueDate, notes: c.notes }); }}>Edit</Button>
                      <Button variant="danger" onClick={() => remove(c)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <Card>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">{selected.title}</h2>
              <p className="text-sm text-slate-400">{selected.customer} · {selected.category} · owner {selected.owner} · due {selected.dueDate}</p>
            </div>
            <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
          </div>
          <p className="mt-3 text-sm text-slate-200">{selected.notes || "No notes recorded."}</p>
          <p className="mt-3 text-xs text-slate-500">Record {selected.id} · created {new Date(selected.createdAt).toLocaleString()} · updated {new Date(selected.updatedAt).toLocaleString()}</p>
        </Card>
      )}
    </div>
  );
}
