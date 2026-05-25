"use client";
import Link from "next/link";
import clsx from "clsx";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Line, ComposedChart } from "recharts";
import { STORES, STORE_DETAIL } from "@/data/mock";
import { Kicker, StatDot, SectionHeader, HairlineDivider, SeverityChip } from "@/components/UI";

function TooltipBox({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink text-paper px-3 py-2 text-xs">
      <div className="mono">{payload[0].payload.d}</div>
      <div className="mt-1">Today <span className="mono ml-2">{payload[0].value}</span></div>
      <div className="text-paperdark/70">Last wk <span className="mono ml-2">{payload[1]?.value}</span></div>
    </div>
  );
}

export function StoreDetail({ id }: { id: string }) {
  const store = STORES.find(s => s.id === id);
  if (!store) {
    return (
      <div className="py-20 text-center">
        <div className="serif text-3xl">Store not found</div>
        <Link href="/" className="under text-sm mt-4 inline-block">← Back to network</Link>
      </div>
    );
  }

  // Use Poland's detail data as a template; for other stores fall back to PL data shape.
  const detail = STORE_DETAIL.pl;

  const ordersDelta = store.ordersToday - store.orders7dAvg;
  const ordersDeltaPct = (ordersDelta / store.orders7dAvg) * 100;

  // store switcher
  const otherStores = STORES.filter(s => s.id !== store.id).slice(0, 6);

  return (
    <div className="rise space-y-12">
      {/* Header band */}
      <section className="rise rise-1">
        <Link href="/" className="text-2xs uppercase tracking-[0.22em] text-muted hover:text-ink under">
          ← Network
        </Link>
        <div className="mt-4 flex items-end justify-between gap-6 flex-wrap">
          <div className="flex items-end gap-5">
            <div className="text-[64px] leading-none">{store.flag}</div>
            <div>
              <Kicker>{store.region} · {store.platform}</Kicker>
              <h2 className="serif mt-1 text-5xl tracking-tight">
                <span className="italic font-light">Husse </span>
                <span className="font-medium">{store.country}</span>
              </h2>
              <div className="mt-3 flex items-center gap-3">
                <StatDot status={store.health} />
                <span className="text-sm">
                  {store.health === "ok" && "All systems nominal"}
                  {store.health === "warn" && "Degraded — see signals below"}
                  {store.health === "crit" && "Critical — immediate attention required"}
                </span>
              </div>
            </div>
          </div>

          {/* Store switcher */}
          <div className="text-xs">
            <Kicker>Jump to store</Kicker>
            <div className="mt-2 flex flex-wrap gap-2 max-w-md">
              {otherStores.map(s => (
                <Link key={s.id} href={`/store/${s.id}`} className="flex items-center gap-1.5 border hairline px-2 py-1 hover:bg-paperdark/60">
                  <span>{s.flag}</span>
                  <span>{s.country}</span>
                  <StatDot status={s.health} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KPIs */}
      <section className="rise rise-2 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border hairline">
        <div className="bg-paperdark/40 p-5">
          <Kicker>Orders today</Kicker>
          <div className="serif text-[42px] leading-none mt-3">{store.ordersToday}</div>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className={clsx("mono", ordersDeltaPct >= 0 ? "text-moss" : "text-clay")}>
              {ordersDeltaPct >= 0 ? "+" : ""}{ordersDeltaPct.toFixed(0)}%
            </span>
            <span className="text-muted">vs {store.orders7dAvg} 7d avg</span>
          </div>
        </div>
        <div className="bg-paperdark/40 p-5">
          <Kicker>Revenue today</Kicker>
          <div className="serif text-[42px] leading-none mt-3 tabular">
            {new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(store.revenueToday)}
          </div>
          <div className="mt-3 text-xs text-muted mono">{store.currency}</div>
        </div>
        <div className="bg-paperdark/40 p-5">
          <Kicker>Last sync</Kicker>
          <div className="serif text-[42px] leading-none mt-3 tabular">
            {store.lastSyncMinutes < 60 ? `${store.lastSyncMinutes}m` : `${(store.lastSyncMinutes/60).toFixed(1)}h`}
          </div>
          <div className="mt-3 text-xs text-muted">Ergonode PIM → {store.platform}</div>
        </div>
        <div className="bg-paperdark/40 p-5">
          <Kicker>Open issues</Kicker>
          <div className="serif text-[42px] leading-none mt-3 tabular">{store.openIssues}</div>
          <div className="mt-3 text-xs text-muted">Operational items requiring action</div>
        </div>
      </section>

      {/* Chart + stock */}
      <section className="rise rise-3 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          <SectionHeader
            eyebrow="Last 14 days"
            title={<><span className="italic font-light">Orders</span> trend</>}
            meta="Solid · this period   ·   Dotted · previous period"
          />
          <div className="border hairline bg-paperdark/30 p-6">
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={detail.orders14d} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="s-ord" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3F5841" stopOpacity={0.32} />
                      <stop offset="100%" stopColor="#3F5841" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#D9D3C2" strokeDasharray="0" vertical={false} />
                  <XAxis dataKey="d" stroke="#6B6759" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B6759" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={36} />
                  <Tooltip content={<TooltipBox />} cursor={{ stroke: "#161613", strokeWidth: 1 }} />
                  <Area type="monotone" dataKey="o" stroke="#3F5841" strokeWidth={2} fill="url(#s-ord)" />
                  <Line type="monotone" dataKey="prev" stroke="#6B6759" strokeWidth={1.2} strokeDasharray="3 4" dot={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top products */}
          <div className="mt-8">
            <SectionHeader eyebrow="This week" title="Top products" meta="By units sold" />
            <div className="border hairline bg-paperdark/30">
              {detail.topProducts.map((p, i) => (
                <div key={p.name} className={clsx("px-5 py-3 grid grid-cols-12 gap-4 items-center", i !== detail.topProducts.length -1 && "border-b hairline")}>
                  <div className="col-span-7 text-sm">{p.name}</div>
                  <div className="col-span-2 mono text-sm text-right">{p.units}</div>
                  <div className="col-span-3 flex items-center gap-3">
                    <div className="h-1 bg-line flex-1">
                      <div className="h-full bg-moss" style={{ width: `${(p.share/15)*100}%` }} />
                    </div>
                    <span className="mono text-2xs text-muted w-12 text-right">{p.share.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stock status */}
        <div className="lg:col-span-2">
          <SectionHeader
            eyebrow="Inventory"
            title={<>Stock <span className="italic font-light">status</span></>}
            meta="Live from PIM"
          />
          <div className="border hairline bg-paperdark/30">
            {detail.stock.map((s, i) => (
              <div key={s.sku} className={clsx("px-4 py-3", i !== detail.stock.length -1 && "border-b hairline")}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{s.name}</div>
                    <div className="mono text-2xs text-muted mt-0.5">{s.sku}</div>
                  </div>
                  <StatDot status={s.status as any} />
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-2xs">
                  <div>
                    <div className="text-muted uppercase tracking-wider">On hand</div>
                    <div className="mono mt-0.5">{s.onHand}</div>
                  </div>
                  <div>
                    <div className="text-muted uppercase tracking-wider">Reserved</div>
                    <div className="mono mt-0.5">{s.reserved}</div>
                  </div>
                  <div>
                    <div className="text-muted uppercase tracking-wider">Available</div>
                    <div className={clsx("mono mt-0.5", (s.onHand - s.reserved) <= 0 && "text-clay")}>
                      {s.onHand - s.reserved}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activity */}
      <section className="rise rise-4">
        <SectionHeader
          eyebrow="Recent activity"
          title="Operational signals"
          meta="Last 24 hours"
        />
        <div className="border hairline bg-paperdark/30">
          {detail.recent.map((r, i) => (
            <div key={i} className={clsx("px-5 py-4 grid grid-cols-12 gap-4 items-center", i !== detail.recent.length -1 && "border-b hairline")}>
              <div className="col-span-2 mono text-xs text-muted">{r.time}</div>
              <div className="col-span-2"><SeverityChip s={r.severity as any} /></div>
              <div className="col-span-8 text-sm">{r.event}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
