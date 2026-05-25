"use client";
import clsx from "clsx";

export function StatDot({ status }: { status: "ok" | "warn" | "crit" }) {
  const cls = status === "ok" ? "bg-moss" : status === "warn" ? "bg-amber" : "bg-clay";
  return <span className={clsx("dot", cls, status === "crit" && "pulse-soft")} />;
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <div className="text-2xs uppercase tracking-[0.22em] text-muted">{children}</div>;
}

export function HairlineDivider({ className }: { className?: string }) {
  return <div className={clsx("h-px bg-line", className)} />;
}

export function StatTile({
  label,
  value,
  delta,
  hint,
  emphasis,
}: {
  label: string;
  value: string;
  delta?: { value: string; positive?: boolean };
  hint?: string;
  emphasis?: boolean;
}) {
  return (
    <div className={clsx(
      "p-5 border hairline",
      emphasis ? "bg-ink text-paper" : "bg-paperdark/40"
    )}>
      <div className={clsx(
        "text-2xs uppercase tracking-[0.22em]",
        emphasis ? "text-paperdark/70" : "text-muted"
      )}>
        {label}
      </div>
      <div className={clsx("serif mt-3 leading-none", emphasis ? "text-[44px]" : "text-[40px]")}>
        {value}
      </div>
      {(delta || hint) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {delta && (
            <span className={clsx(
              "mono",
              delta.positive ? "text-moss" : "text-clay",
              emphasis && delta.positive && "text-[#a8c8a3]",
              emphasis && !delta.positive && "text-[#e9a995]"
            )}>
              {delta.value}
            </span>
          )}
          {hint && <span className={clsx(emphasis ? "text-paperdark/70" : "text-muted")}>{hint}</span>}
        </div>
      )}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: React.ReactNode;
  meta?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-6">
      <div>
        <Kicker>{eyebrow}</Kicker>
        <h2 className="serif mt-1 text-3xl tracking-tight">{title}</h2>
      </div>
      {meta && <div className="text-xs text-muted">{meta}</div>}
    </div>
  );
}

export function SeverityChip({ s }: { s: "crit" | "warn" | "info" | "ok" }) {
  const map = {
    crit: { dot: "bg-clay", label: "Critical", text: "text-clay" },
    warn: { dot: "bg-amber", label: "Warning", text: "text-amber" },
    info: { dot: "bg-muted", label: "Info", text: "text-muted" },
    ok:   { dot: "bg-moss", label: "OK", text: "text-moss" },
  } as const;
  const m = map[s];
  return (
    <span className="inline-flex items-center gap-1.5 text-2xs uppercase tracking-[0.18em]">
      <span className={clsx("dot", m.dot)} />
      <span className={m.text}>{m.label}</span>
    </span>
  );
}
