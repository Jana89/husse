"use client";
import clsx from "clsx";
import { QUEUES, CONFIG_DRIFT, ONBOARDING } from "@/data/mock";
import { Kicker, SectionHeader, StatDot, HairlineDivider, SeverityChip } from "@/components/UI";

export function QueuesView() {
  return (
    <div className="rise space-y-12">
      {/* Intro */}
      <section className="rise rise-1">
        <Kicker>Operational workflow queues</Kicker>
        <h2 className="serif mt-2 text-[40px] leading-[1.05] tracking-tight max-w-3xl">
          <span className="italic font-light">Everything that needs</span> <br />
          <span className="font-medium">action today.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted leading-relaxed">
          One unified inbox across the network — stuck orders, PIM errors, failed syncs,
          configuration drift, and active onboarding. Designed for the morning routine of
          Husse HQ operations.
        </p>
      </section>

      {/* Top counters */}
      <section className="rise rise-2 grid grid-cols-2 md:grid-cols-4 gap-px bg-line border hairline">
        {[
          { label: "Stuck orders", value: QUEUES.stuckOrders.length, hint: "across 6 stores" },
          { label: "PIM errors", value: QUEUES.pimErrors.length, hint: "across catalog" },
          { label: "Failed syncs (24h)", value: QUEUES.failedSyncs.length, hint: "after auto-retry" },
          { label: "Config drift", value: 4, hint: "stores off baseline" },
        ].map((k, i) => (
          <div key={k.label} className="bg-paperdark/40 p-5">
            <Kicker>{k.label}</Kicker>
            <div className="serif text-[44px] leading-none mt-3">{k.value}</div>
            <div className="text-xs text-muted mt-2">{k.hint}</div>
          </div>
        ))}
      </section>

      {/* Stuck orders */}
      <section className="rise rise-3">
        <SectionHeader
          eyebrow="Awaiting action"
          title={<><span className="italic font-light">Stuck</span> orders</>}
          meta={`${QUEUES.stuckOrders.length} orders held > 30 min`}
        />
        <div className="border hairline bg-paperdark/30 overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-5 py-3 text-2xs uppercase tracking-[0.18em] text-muted border-b hairline">
            <div className="col-span-2">Order</div>
            <div className="col-span-3">Store</div>
            <div className="col-span-2">Value</div>
            <div className="col-span-3">State</div>
            <div className="col-span-2 text-right">Age</div>
          </div>
          {QUEUES.stuckOrders.map((o, i) => (
            <div key={o.id} className={clsx("grid grid-cols-12 gap-4 px-5 py-3 items-center hover:bg-paperdark/60 transition-colors", i !== QUEUES.stuckOrders.length -1 && "border-b hairline")}>
              <div className="col-span-2 mono text-xs">{o.id}</div>
              <div className="col-span-3 text-sm flex items-center gap-2">
                <span>{o.flag}</span>
                <span>{o.store}</span>
              </div>
              <div className="col-span-2 mono text-sm">{o.value}</div>
              <div className="col-span-3 text-sm">{o.state}</div>
              <div className="col-span-2 mono text-xs text-right text-amber">{o.age}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PIM errors + Failed syncs */}
      <section className="rise rise-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <SectionHeader
            eyebrow="Catalog"
            title="PIM errors"
            meta={`${QUEUES.pimErrors.length} items`}
          />
          <div className="border hairline bg-paperdark/30">
            {QUEUES.pimErrors.map((p, i) => (
              <div key={p.id} className={clsx("px-4 py-3", i !== QUEUES.pimErrors.length -1 && "border-b hairline")}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm">{p.issue}</div>
                    <div className="mt-1 flex items-center gap-3 text-2xs">
                      <span className="mono text-muted">{p.sku}</span>
                      <span className="text-muted">·</span>
                      <span className="text-muted">{p.store}</span>
                    </div>
                  </div>
                  <StatDot status={p.severity as any} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader
            eyebrow="Last 24 hours"
            title="Failed syncs"
            meta="After automatic retry"
          />
          <div className="border hairline bg-paperdark/30">
            {QUEUES.failedSyncs.map((f, i) => (
              <div key={f.id} className={clsx("px-4 py-3", i !== QUEUES.failedSyncs.length -1 && "border-b hairline")}>
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">{f.pair}</div>
                  <span className="mono text-2xs text-muted">{f.at}</span>
                </div>
                <div className="mt-1 text-xs text-muted">{f.reason}</div>
                <div className="mt-2 flex items-center justify-between text-2xs">
                  <span className="mono text-muted">{f.id}</span>
                  <span className="text-amber">Retried {f.retries}×</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Configuration drift */}
      <section className="rise rise-5">
        <SectionHeader
          eyebrow="Across the network"
          title={<>Configuration <span className="italic font-light">drift</span></>}
          meta="Stores running off the baseline"
        />
        <div className="space-y-6">
          {CONFIG_DRIFT.map((c) => (
            <div key={c.area} className="border hairline bg-paperdark/30 p-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-sm font-medium">{c.area}</div>
                  <div className="mt-1 text-2xs text-muted">
                    Baseline · <span className="mono">{c.expected}</span>
                  </div>
                </div>
                <span className="text-2xs text-muted">
                  {c.stores.filter(s => !s.ok).length} drift · {c.stores.filter(s => s.ok).length} aligned
                </span>
              </div>
              <HairlineDivider className="my-4" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                {c.stores.map(s => (
                  <div key={s.country} className="flex items-center justify-between text-sm py-1">
                    <span>{s.country}</span>
                    <span className="flex items-center gap-2">
                      <span className={clsx("mono text-xs", s.ok ? "text-muted" : "text-clay")}>{s.value}</span>
                      <StatDot status={s.ok ? "ok" : "warn"} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Onboarding tracker */}
      <section className="rise rise-6">
        <SectionHeader
          eyebrow="New launches"
          title="Onboarding tracker"
          meta="Active store go-lives"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ONBOARDING.map((o) => (
            <div key={o.store} className="border hairline bg-paperdark/30 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{o.flag}</span>
                    <span className="text-base font-medium">{o.store}</span>
                  </div>
                  <div className="mt-2 text-2xs text-muted">
                    ETA · {o.eta} · {o.blockers} blocker{o.blockers !== 1 ? "s" : ""}
                  </div>
                </div>
                <div className="text-right">
                  <div className="serif text-3xl leading-none">{Math.round(o.progress * 100)}%</div>
                  <div className="text-2xs uppercase tracking-[0.18em] text-muted mt-1">complete</div>
                </div>
              </div>
              <div className="mt-4 h-1 bg-line">
                <div className="h-full bg-moss" style={{ width: `${o.progress * 100}%` }} />
              </div>
              <HairlineDivider className="my-4" />
              <div className="space-y-2">
                {o.items.map((i) => (
                  <div key={i.label} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2.5">
                      <span className={clsx(
                        "inline-flex items-center justify-center w-4 h-4 border hairline text-2xs",
                        i.done ? "bg-moss text-paper border-moss" : "bg-transparent text-muted"
                      )}>
                        {i.done ? "✓" : ""}
                      </span>
                      <span className={clsx(i.done && "text-muted line-through")}>{i.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
