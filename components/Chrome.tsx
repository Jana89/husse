"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export function Chrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const tabs = [
    { href: "/", label: "Network" },
    { href: "/store/pl", label: "Store" },
    { href: "/queues", label: "Workflow queues" },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Top band */}
      <header className="relative z-10 border-b hairline">
        <div className="mx-auto max-w-[1480px] px-8 pt-8 pb-6">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-3 text-2xs uppercase tracking-[0.22em] text-muted">
                <span>Husse</span>
                <span className="h-px w-6 bg-line" />
                <span>Operations Cockpit</span>
              </div>
              <h1 className="serif mt-2 text-[44px] leading-[1.02] tracking-tight">
                <span className="italic font-light">A single pane</span>{" "}
                <span className="font-medium">for the network.</span>
              </h1>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-2xs uppercase tracking-[0.18em] text-muted">Today</div>
                <div className="mono text-sm mt-1">Mon · 25 May 2026 · 11:54 CET</div>
              </div>
              <span className="flex items-center gap-2 rounded-full border hairline bg-paperdark/60 px-3 py-1.5">
                <span className="dot bg-moss pulse-soft" />
                <span className="text-xs">Live</span>
              </span>
            </div>
          </div>

          {/* Nav */}
          <nav className="mt-8 flex items-center gap-1">
            {tabs.map((t) => {
              const active = (t.href === "/" && pathname === "/") ||
                (t.href !== "/" && pathname?.startsWith(t.href.split("/").slice(0, 2).join("/")));
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={clsx(
                    "relative px-4 py-2 text-sm transition-colors",
                    active ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  {t.label}
                  {active && (
                    <span className="absolute -bottom-[1px] left-3 right-3 h-[2px] bg-ink" />
                  )}
                </Link>
              );
            })}
            <div className="ml-auto flex items-center gap-3 text-2xs uppercase tracking-[0.18em] text-muted">
              <span>Delivered by</span>
              <span className="text-ink">Scandiweb</span>
            </div>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[1480px] px-8 pb-24 pt-10">
        {children}
      </main>

      <footer className="relative z-10 border-t hairline">
        <div className="mx-auto max-w-[1480px] px-8 py-6 flex items-center justify-between text-2xs uppercase tracking-[0.18em] text-muted">
          <span>Husse Operations Cockpit · v0.1 · Concept</span>
          <span>Data sources · Magento OMS · Shopware · Ergonode PIM</span>
        </div>
      </footer>
    </div>
  );
}
