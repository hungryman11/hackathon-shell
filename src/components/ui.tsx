/** Hand-written shadcn-style primitives (no extra dependencies). */
import type { CaseStatus, RiskLevel } from "@/lib/types";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-panel p-5 shadow-sm ${className}`}>{children}</div>;
}

export function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const styles = {
    primary: "bg-accent text-ink hover:brightness-110 font-semibold",
    ghost: "border border-line bg-panel2 text-slate-200 hover:border-accent/60",
    danger: "border border-red-500/50 bg-red-500/10 text-red-300 hover:bg-red-500/20",
  }[variant];
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`rounded-md px-4 py-2 text-sm transition disabled:opacity-50 ${styles}`}>
      {children}
    </button>
  );
}

const statusStyles: Record<CaseStatus, string> = {
  open: "bg-sky-500/15 text-sky-300 border-sky-500/40",
  in_review: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  escalated: "bg-red-500/15 text-red-300 border-red-500/40",
  resolved: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
};

export function StatusBadge({ status }: { status: CaseStatus }) {
  return <span className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${statusStyles[status]}`}>{status.replace("_", " ")}</span>;
}

const riskStyles: Record<RiskLevel, string> = {
  low: "text-slate-300",
  medium: "text-amber-300",
  high: "text-red-300",
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return <span className={`text-xs font-semibold uppercase tracking-wide ${riskStyles[risk]}`}>{risk}</span>;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-panel p-10 text-center">
      <p className="font-semibold text-slate-200">{title}</p>
      <p className="mt-1 text-sm text-slate-400">{body}</p>
    </div>
  );
}
