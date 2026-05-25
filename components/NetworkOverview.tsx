"use client";
import Link from "next/link";
import clsx from "clsx";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { STORES, NETWORK_ORDERS_14D, NETWORK_KPIS, SYNC_HEALTH, ANOMALIES } from "@/data/mock";
import { Kicker, StatTile, StatDot, SectionHeader, SeverityChip, HairlineDivider } from "@/components/UI";

const REGIONS: Array<typeof STORES[number]["region"]> = [
  "Nordics", "Western Europe", "Central & Eastern Europe", "Southern Europe", "Americas", "Asia & Pacific",
];

function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(n);
}

function ChartTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink text-paper px-3 py-2 text-xs">
      <div className="mono">{payload[0].payload.d}</div>
      <div className="mt-1">Orders <span className="mono ml-2">{payload[0].value}</span></div>
      <div className="text-paperdark/70">Prev week <span className="mono ml-2">{payload[1]?.value}</span></div>
    </div>
  );
}

export function NetworkOverview() {
  const ordersDelta = NETWORK_KPIS.ordersToday - NETWORK_KPIS.orders7dAvg;
  const ordersDeltaPct = ((ordersDelta / NETWORK_KPIS.orders7dAvg) * 100);
  const gmvDelta = NETWORK_KPIS.gmvTodayEUR - NETWORK_KPIS.gmv7dAvgEUR;
  const gmvDeltaPct = ((gmvDelta / NETWORK_KPIS.gmv7dAvgEUR) * 100);

  return (
    <div className="rise space-y-12">
      {/* KPI band */}
      <section className="rise rise-1">
        <SectionHeader
          eyebrow="Today · across the network"
          title={<><span className="italic font-light">Network</span> at a glance</>}
          meta={<>Refreshed moments ago · live data from {NETWORK_KPIS.storesLive} stores</>}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border hairline">
          <StatTile
            label="Orders today"
            value={NETWORK_KPIS.ordersToday.toLocaleString()}
            delta={{ value: `${ordersDeltaPct >= 0 ? "+" : ""}${ordersDeltaPct.toFixed(1)}%`, positive: ordersDeltaPct >= 0 }}
            hint={`vs ${NETWORK_KPIS.orders7dAvg.toLocaleString()} 7d avg`}
            emphasis
          />
          <StatTile
            label="GMV today (EUR)"
            value={`€${fmtCurrency(NETWORK_KPIS.gmvTodayEUR)}`}
            delta={{ value: `${gmvDeltaPct >= 0 ? "+" : ""}${gmvDeltaPct.toFixed(1)}%`, positive: gmvDeltaPct >= 0 }}
            hint={`vs €${fmtCurrency(NETWORK_KPIS.gmv7dAvgEUR)} 7d avg`}
          />
          <StatTile
            label="Stores needing attention"
            value={`${NETWORK_KPIS.storesWarn + NETWORK_KPIS.storesCrit}`}
            hint={`${NETWORK_KPIS.storesCrit} critical · ${NETWORK_KPIS.storesWarn} warning`}
          />
          <StatTile
            label="Operational queue"
            value={`${NETWORK_KPIS.stuckOrders + NETWORK_KPIS.pimErrors + NETWORK_KPIS.syncFailures24h}`}
            hint={`${NETWORK_KPIS.stuckOrders} stuck orders · ${NETWORK_KPIS.pimErrors} PIM errors · ${NETWORK_KPIS.syncFailures24h} sync failures`}
          />
        </div>
      </section>

      {/* Orders chart + Anomalies */}
      <section className="rise rise-2 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <SectionHeader
            eyebrow="Last 14 days"
            title="Network orders, daily"
            meta="Solid · this period   ·   Dotted · previous period"
          />
          <div className="border hairline bg-paperdark/30 p-6">
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={NETWORK_ORDERS_14D} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="ord" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3F5841" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#3F5841" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#D9D3C2" strokeDasharray="0" vertical={false} />
                  <XAxis dataKey="d" stroke="#6B6759" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B6759" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={40} />
                  <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#161613", strokeWidth: 1 }} />
                  <Area type="monotone" dataKey="orders" stroke="#3F5841" strokeWidth={2} fill="url(#ord)" />
                  <Area type="monotone" dataKey="prev" stroke="#6B6759" strokeWidth={1.2} strokeDasharray="3 4" fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div>
          <SectionHeader
            eyebrow="Right now"
            title="What needs attention"
            meta={`${ANOMALIES.length} active signals`}
          />
          <div className="border hairline bg-paperdark/30">
            {ANOMALIES.map((a, i) => (
              <div key={a.id} className={clsx("p-4 flex gap-3", i !== ANOMALIES.length - 1 && "border-b hairline")}>
                <div className="pt-1">
                  <StatDot status={a.severity as any} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{a.flag}</span>
                    <span className="text-sm font-medium">{a.store}</span>
                    <span className="text-2xs text-muted mono ml-auto">{a.time}</span>
                  </div>
                  <div className="mt-1 text-sm leading-snug">{a.title}</div>
                  <div className="mt-1 text-xs text-muted leading-snug">{a.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store grid */}
      <section className="rise rise-3">
        <SectionHeader
          eyebrow={`${STORES.length} stores · ${STORES.filter(s => s.platform === "Shopware").length} Shopware · ${STORES.filter(s => s.platform === "Magento").length} Magento`}
          title={<>Store <span className="italic font-light">health</span></>}
          meta="Click any store for the operational view"
        />
        <div className="space-y-8">
          {REGIONS.map((region) => {
            const stores = STORES.filter(s => s.region === region);
            return (
              <div key={region}>
                <div className="mb-3 flex items-baseline gap-4">
                  <Kicker>{region}</Kicker>
                  <HairlineDivider className="flex-1" />
                  <span className="text-2xs text-muted mono">{stores.length} stores</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-line border hairline">
                  {stores.map((s) => {
                    const delta = s.ordersToday - s.orders7dAvg;
                    const deltaPct = ((delta / s.orders7dAvg) * 100);
                    return (
                      <Link
                        key={s.id}
                        href={`/store/${s.id}`}
                        className="group bg-paperdark/30 p-4 hover:bg-paper transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-base">{s.flag}</span>
                            <span className="text-sm font-medium truncate">{s.country}</span>
                          </div>
                          <StatDot status={s.health} />
                        </div>
                        <div className="mt-3 flex items-end justify-between">
                          <div>
                            <div className="serif text-3xl leading-none">{s.ordersToday}</div>
                            <div className="text-2xs uppercase tracking-[0.18em] text-muted mt-1">orders today</div>
                          </div>
                          <div className="text-right">
                            <div className={clsx("mono text-xs", deltaPct >= 0 ? "text-moss" : "text-clay")}>
                              {deltaPct >= 0 ? "+" : ""}{deltaPct.toFixed(0)}%
                            </div>
                            <div className="text-2xs text-muted mt-1">vs 7d</div>
                          </div>
                        </div>
                        <HairlineDivider className="my-3" />
                        <div className="flex items-center justify-between text-2xs text-muted">
                          <span>{s.platform}</span>
                          <span className="mono">
                            sync {s.lastSyncMinutes < 60
                              ? `${s.lastSyncMinutes}m`
                              : `${(s.lastSyncMinutes/60).toFixed(1)}h`}
                          </span>
                        </div>
                        {s.note && (
                          <div className="mt-2 text-2xs text-clay leading-snug">{s.note}</div>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sync health */}
      <section className="rise rise-4">
        <SectionHeader
          eyebrow="Cross-system pulse"
          title={<>Sync <span className="italic font-light">health</span></>}
          meta="Magento OMS · Shopware · Ergonode PIM"
        />
        <div className="border hairline bg-paperdark/30">
          {SYNC_HEALTH.map((s, i) => (
            <div key={s.pair} className={clsx("px-5 py-4 grid grid-cols-12 gap-4 items-center", i !== SYNC_HEALTH.length - 1 && "border-b hairline")}>
              <div className="col-span-5 flex items-center gap-3">
                <StatDot status={s.status as any} />
                <span className="text-sm">{s.pair}</span>
              </div>
              <div className="col-span-2 text-xs">
                <span className="text-muted">Last </span>
                <span className="mono">{s.last}</span>
              </div>
              <div className="col-span-2 text-xs">
                <span className="text-muted">Lag </span>
                <span className="mono">{s.lagSec < 60 ? `${s.lagSec}s` : `${Math.round(s.lagSec/60)} min`}</span>
              </div>
              <div className="col-span-2 text-xs">
                <span className="text-muted">24h events </span>
                <span className="mono">{s.events24h.toLocaleString()}</span>
              </div>
              <div className="col-span-1 text-right">
                <SeverityChip s={s.status === "ok" ? "ok" : s.status === "warn" ? "warn" : "crit"} />
              </div>
              {s.note && (
                <div className="col-span-12 -mt-1 text-2xs text-amber pl-6">{s.note}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
