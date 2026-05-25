// Realistic mock data for the Husse Operations Cockpit.
// Based on the actual ecosystem: ~10 Magento stores + ~17 Shopware stores,
// central OMS in Magento, Ergonode PIM, 27+ countries.

export type StoreHealth = "ok" | "warn" | "crit";
export type Platform = "Magento" | "Shopware";

export interface Store {
  id: string;
  country: string;
  flag: string;
  platform: Platform;
  health: StoreHealth;
  ordersToday: number;
  orders7dAvg: number;
  revenueToday: number;
  currency: string;
  lastSyncMinutes: number; // minutes since last successful sync
  openIssues: number;
  region: "Nordics" | "Western Europe" | "Central & Eastern Europe" | "Southern Europe" | "Americas" | "Asia & Pacific";
  note?: string;
}

export const STORES: Store[] = [
  // Nordics
  { id: "se", country: "Sweden", flag: "🇸🇪", platform: "Shopware", health: "ok", ordersToday: 47, orders7dAvg: 51, revenueToday: 18420, currency: "SEK", lastSyncMinutes: 3, openIssues: 0, region: "Nordics" },
  { id: "no", country: "Norway", flag: "🇳🇴", platform: "Shopware", health: "ok", ordersToday: 22, orders7dAvg: 24, revenueToday: 11280, currency: "NOK", lastSyncMinutes: 5, openIssues: 0, region: "Nordics" },
  { id: "fi", country: "Finland", flag: "🇫🇮", platform: "Shopware", health: "ok", ordersToday: 19, orders7dAvg: 18, revenueToday: 7840, currency: "EUR", lastSyncMinutes: 4, openIssues: 0, region: "Nordics" },
  { id: "dk", country: "Denmark", flag: "🇩🇰", platform: "Shopware", health: "ok", ordersToday: 14, orders7dAvg: 16, revenueToday: 6210, currency: "DKK", lastSyncMinutes: 7, openIssues: 1, region: "Nordics" },

  // Western Europe
  { id: "uk", country: "United Kingdom", flag: "🇬🇧", platform: "Shopware", health: "warn", ordersToday: 38, orders7dAvg: 62, revenueToday: 9120, currency: "GBP", lastSyncMinutes: 11, openIssues: 2, region: "Western Europe", note: "Orders trending 38% below 7d avg" },
  { id: "ie", country: "Ireland", flag: "🇮🇪", platform: "Shopware", health: "ok", ordersToday: 9, orders7dAvg: 8, revenueToday: 1840, currency: "EUR", lastSyncMinutes: 6, openIssues: 0, region: "Western Europe", note: "Recently migrated" },
  { id: "fr", country: "France", flag: "🇫🇷", platform: "Shopware", health: "ok", ordersToday: 31, orders7dAvg: 33, revenueToday: 9450, currency: "EUR", lastSyncMinutes: 4, openIssues: 0, region: "Western Europe" },
  { id: "be", country: "Belgium", flag: "🇧🇪", platform: "Shopware", health: "ok", ordersToday: 12, orders7dAvg: 11, revenueToday: 3680, currency: "EUR", lastSyncMinutes: 5, openIssues: 0, region: "Western Europe" },
  { id: "nl", country: "Netherlands", flag: "🇳🇱", platform: "Shopware", health: "ok", ordersToday: 18, orders7dAvg: 17, revenueToday: 5240, currency: "EUR", lastSyncMinutes: 4, openIssues: 0, region: "Western Europe" },
  { id: "de", country: "Germany", flag: "🇩🇪", platform: "Shopware", health: "ok", ordersToday: 41, orders7dAvg: 39, revenueToday: 12810, currency: "EUR", lastSyncMinutes: 3, openIssues: 0, region: "Western Europe" },
  { id: "de-bav", country: "Germany — Bavaria", flag: "🇩🇪", platform: "Shopware", health: "ok", ordersToday: 8, orders7dAvg: 7, revenueToday: 2240, currency: "EUR", lastSyncMinutes: 5, openIssues: 0, region: "Western Europe", note: "Recently migrated" },
  { id: "at", country: "Austria", flag: "🇦🇹", platform: "Shopware", health: "ok", ordersToday: 14, orders7dAvg: 13, revenueToday: 4120, currency: "EUR", lastSyncMinutes: 6, openIssues: 0, region: "Western Europe" },
  { id: "ch", country: "Switzerland", flag: "🇨🇭", platform: "Shopware", health: "ok", ordersToday: 11, orders7dAvg: 10, revenueToday: 5290, currency: "CHF", lastSyncMinutes: 5, openIssues: 0, region: "Western Europe" },

  // Central & Eastern
  { id: "pl", country: "Poland", flag: "🇵🇱", platform: "Shopware", health: "crit", ordersToday: 64, orders7dAvg: 89, revenueToday: 14820, currency: "PLN", lastSyncMinutes: 47, openIssues: 4, region: "Central & Eastern Europe", note: "Sync lag elevated · checkout error rate above baseline" },
  { id: "cz", country: "Czechia", flag: "🇨🇿", platform: "Shopware", health: "ok", ordersToday: 24, orders7dAvg: 22, revenueToday: 7280, currency: "CZK", lastSyncMinutes: 4, openIssues: 0, region: "Central & Eastern Europe" },
  { id: "hu", country: "Hungary", flag: "🇭🇺", platform: "Shopware", health: "ok", ordersToday: 16, orders7dAvg: 15, revenueToday: 4360, currency: "HUF", lastSyncMinutes: 5, openIssues: 0, region: "Central & Eastern Europe" },
  { id: "ro", country: "Romania", flag: "🇷🇴", platform: "Magento", health: "warn", ordersToday: 13, orders7dAvg: 18, revenueToday: 3120, currency: "RON", lastSyncMinutes: 22, openIssues: 1, region: "Central & Eastern Europe", note: "Stock sync stale" },
  { id: "ee", country: "Estonia", flag: "🇪🇪", platform: "Magento", health: "warn", ordersToday: 6, orders7dAvg: 9, revenueToday: 1680, currency: "EUR", lastSyncMinutes: 18, openIssues: 1, region: "Central & Eastern Europe", note: "Two orders stuck in processing" },
  { id: "lv", country: "Latvia", flag: "🇱🇻", platform: "Magento", health: "ok", ordersToday: 7, orders7dAvg: 7, revenueToday: 1920, currency: "EUR", lastSyncMinutes: 6, openIssues: 0, region: "Central & Eastern Europe" },
  { id: "lt", country: "Lithuania", flag: "🇱🇹", platform: "Magento", health: "ok", ordersToday: 8, orders7dAvg: 8, revenueToday: 2140, currency: "EUR", lastSyncMinutes: 7, openIssues: 0, region: "Central & Eastern Europe" },

  // Southern Europe
  { id: "es", country: "Spain", flag: "🇪🇸", platform: "Shopware", health: "ok", ordersToday: 28, orders7dAvg: 27, revenueToday: 8210, currency: "EUR", lastSyncMinutes: 5, openIssues: 0, region: "Southern Europe" },
  { id: "it", country: "Italy", flag: "🇮🇹", platform: "Shopware", health: "ok", ordersToday: 22, orders7dAvg: 21, revenueToday: 6420, currency: "EUR", lastSyncMinutes: 4, openIssues: 0, region: "Southern Europe" },
  { id: "pt", country: "Portugal", flag: "🇵🇹", platform: "Magento", health: "ok", ordersToday: 11, orders7dAvg: 10, revenueToday: 2940, currency: "EUR", lastSyncMinutes: 8, openIssues: 0, region: "Southern Europe" },

  // Americas
  { id: "us", country: "United States", flag: "🇺🇸", platform: "Shopware", health: "ok", ordersToday: 34, orders7dAvg: 32, revenueToday: 14210, currency: "USD", lastSyncMinutes: 5, openIssues: 0, region: "Americas" },
  { id: "ca", country: "Canada", flag: "🇨🇦", platform: "Shopware", health: "ok", ordersToday: 17, orders7dAvg: 16, revenueToday: 6820, currency: "CAD", lastSyncMinutes: 4, openIssues: 0, region: "Americas" },

  // Asia & Pacific
  { id: "jp", country: "Japan", flag: "🇯🇵", platform: "Magento", health: "warn", ordersToday: 9, orders7dAvg: 14, revenueToday: 3840, currency: "JPY", lastSyncMinutes: 31, openIssues: 1, region: "Asia & Pacific", note: "Media files intermittent" },
  { id: "au", country: "Australia", flag: "🇦🇺", platform: "Magento", health: "ok", ordersToday: 12, orders7dAvg: 11, revenueToday: 4280, currency: "AUD", lastSyncMinutes: 7, openIssues: 0, region: "Asia & Pacific" },
];

// 14-day order trend for the network
export const NETWORK_ORDERS_14D = [
  { d: "May 12", orders: 542, prev: 518 },
  { d: "May 13", orders: 561, prev: 530 },
  { d: "May 14", orders: 588, prev: 545 },
  { d: "May 15", orders: 602, prev: 561 },
  { d: "May 16", orders: 574, prev: 552 },
  { d: "May 17", orders: 489, prev: 471 },
  { d: "May 18", orders: 462, prev: 449 },
  { d: "May 19", orders: 597, prev: 562 },
  { d: "May 20", orders: 612, prev: 581 },
  { d: "May 21", orders: 624, prev: 593 },
  { d: "May 22", orders: 641, prev: 604 },
  { d: "May 23", orders: 583, prev: 568 },
  { d: "May 24", orders: 521, prev: 497 },
  { d: "May 25", orders: 549, prev: 510 },
];

// Network-level KPIs (today)
export const NETWORK_KPIS = {
  ordersToday: STORES.reduce((s, x) => s + x.ordersToday, 0),
  orders7dAvg: STORES.reduce((s, x) => s + x.orders7dAvg, 0),
  gmvTodayEUR: 174_320, // pre-computed converted total
  gmv7dAvgEUR: 168_410,
  storesLive: STORES.length,
  storesWarn: STORES.filter(s => s.health === "warn").length,
  storesCrit: STORES.filter(s => s.health === "crit").length,
  syncFailures24h: 6,
  syncFailures7dAvg: 4,
  stuckOrders: 9,
  pimErrors: 12,
};

// Sync health between systems
export const SYNC_HEALTH = [
  { pair: "Magento OMS  →  Shopware storefronts", lagSec: 42, status: "ok", last: "moments ago", events24h: 1284 },
  { pair: "Ergonode PIM  →  Magento OMS", lagSec: 75, status: "ok", last: "1 min ago", events24h: 612 },
  { pair: "Ergonode PIM  →  Shopware", lagSec: 2820, status: "warn", last: "47 min ago", events24h: 489, note: "Lag elevated on PL · investigating" },
  { pair: "Magento OMS  →  Magento storefronts", lagSec: 38, status: "ok", last: "moments ago", events24h: 218 },
  { pair: "Shopware  →  Magento OMS  (orders back)", lagSec: 61, status: "ok", last: "1 min ago", events24h: 547 },
];

// Anomaly feed
export const ANOMALIES = [
  { id: 1, store: "Poland", flag: "🇵🇱", severity: "crit", title: "Orders 28% below 7-day average", detail: "64 vs ~89 expected. Checkout error rate elevated since 09:14.", time: "11 min ago" },
  { id: 2, store: "United Kingdom", flag: "🇬🇧", severity: "warn", title: "Orders 38% below 7-day average", detail: "38 vs ~62 expected. No errors detected; investigate traffic source.", time: "34 min ago" },
  { id: 3, store: "Japan", flag: "🇯🇵", severity: "warn", title: "Media file load intermittent", detail: "3 product detail pages reporting 404 on images.", time: "1 h ago" },
  { id: 4, store: "Estonia", flag: "🇪🇪", severity: "warn", title: "2 orders stuck in processing", detail: "Held > 2 h; manual review queue.", time: "2 h ago" },
  { id: 5, store: "Romania", flag: "🇷🇴", severity: "warn", title: "Stock sync stale", detail: "Last successful Ergonode → Magento sync 22 min ago.", time: "22 min ago" },
];

// Operational queues — what needs action
export const QUEUES = {
  stuckOrders: [
    { id: "EE-104821", store: "Estonia", flag: "🇪🇪", value: "€84.20", state: "Awaiting payment confirmation", age: "2h 14m" },
    { id: "EE-104822", store: "Estonia", flag: "🇪🇪", value: "€156.40", state: "Awaiting payment confirmation", age: "2h 38m" },
    { id: "PL-219604", store: "Poland", flag: "🇵🇱", value: "zł 312.00", state: "OMS not acknowledged", age: "1h 02m" },
    { id: "PL-219612", store: "Poland", flag: "🇵🇱", value: "zł 188.40", state: "OMS not acknowledged", age: "47m" },
    { id: "RO-085124", store: "Romania", flag: "🇷🇴", value: "lei 240.00", state: "Stock reservation mismatch", age: "3h 11m" },
    { id: "UK-401298", store: "United Kingdom", flag: "🇬🇧", value: "£94.20", state: "Shipping label pending", age: "1h 28m" },
    { id: "JP-330094", store: "Japan", flag: "🇯🇵", value: "¥9,840", state: "Stock reservation mismatch", age: "4h 02m" },
    { id: "DK-180243", store: "Denmark", flag: "🇩🇰", value: "kr 612.00", state: "Awaiting payment confirmation", age: "1h 14m" },
    { id: "JP-330097", store: "Japan", flag: "🇯🇵", value: "¥12,400", state: "Shipping label pending", age: "2h 47m" },
  ],
  pimErrors: [
    { id: "ERG-2841", sku: "HUSSE-LAM-12KG", issue: "Translation missing — DE, FR", store: "All", severity: "warn" },
    { id: "ERG-2839", sku: "HUSSE-PUPPY-3KG", issue: "Image asset not resolving", store: "Japan", severity: "warn" },
    { id: "ERG-2836", sku: "HUSSE-SALMON-OIL", issue: "Price not synced to PL", store: "Poland", severity: "crit" },
    { id: "ERG-2834", sku: "HUSSE-RICE-2KG", issue: "Category mapping conflict", store: "Romania", severity: "warn" },
    { id: "ERG-2829", sku: "HUSSE-LIGHT-7KG", issue: "Stock reservation mismatch", store: "Romania", severity: "warn" },
    { id: "ERG-2826", sku: "HUSSE-SENIOR-6KG", issue: "Translation missing — JP", store: "Japan", severity: "warn" },
    { id: "ERG-2821", sku: "HUSSE-ADULT-2KG", issue: "Description block malformed", store: "All", severity: "warn" },
  ],
  failedSyncs: [
    { id: "SYNC-9821", pair: "Ergonode → Shopware PL", at: "09:14", reason: "Timeout on PIM webhook", retries: 3 },
    { id: "SYNC-9819", pair: "Ergonode → Magento RO", at: "08:47", reason: "API rate limit", retries: 2 },
    { id: "SYNC-9816", pair: "Shopware UK → OMS", at: "08:22", reason: "Payload validation error (line item discount)", retries: 1 },
    { id: "SYNC-9812", pair: "Ergonode → Magento JP", at: "07:58", reason: "Image asset 404", retries: 2 },
  ],
};

// Configuration drift — which stores have what configured.
export const CONFIG_DRIFT = [
  { area: "Shopware version", expected: "6.5.8.13", stores: [
    { country: "Sweden", value: "6.5.8.13", ok: true },
    { country: "Poland", value: "6.5.8.12", ok: false },
    { country: "United Kingdom", value: "6.5.8.13", ok: true },
    { country: "Germany", value: "6.5.8.13", ok: true },
    { country: "Spain", value: "6.5.8.13", ok: true },
  ]},
  { area: "Cookie banner template", expected: "v3.2", stores: [
    { country: "Sweden", value: "v3.2", ok: true },
    { country: "Poland", value: "v3.1", ok: false },
    { country: "United Kingdom", value: "v3.2", ok: true },
    { country: "Germany", value: "v3.2", ok: true },
    { country: "Italy", value: "v3.0", ok: false },
  ]},
  { area: "GA4 measurement ID", expected: "Configured", stores: [
    { country: "Sweden", value: "Configured", ok: true },
    { country: "Bavaria", value: "Missing", ok: false },
    { country: "United Kingdom", value: "Configured", ok: true },
    { country: "Ireland", value: "Configured", ok: true },
  ]},
];

// Onboarding checklist (currently active store launches)
export const ONBOARDING = [
  { store: "Switzerland — French", flag: "🇨🇭", progress: 0.78, blockers: 0, eta: "2 weeks",
    items: [
      { label: "PIM language pack", done: true },
      { label: "Localised checkout", done: true },
      { label: "Payment methods (Twint, PostFinance)", done: true },
      { label: "Shipping rules", done: true },
      { label: "Tax configuration", done: false },
      { label: "Content review", done: false },
      { label: "Go-live UAT", done: false },
    ]
  },
  { store: "United States — Spanish", flag: "🇺🇸", progress: 0.34, blockers: 1, eta: "5 weeks",
    items: [
      { label: "PIM language pack", done: true },
      { label: "Localised checkout", done: true },
      { label: "Payment methods", done: false },
      { label: "Shipping rules", done: false },
      { label: "Tax configuration", done: false },
      { label: "Content review", done: false },
      { label: "Go-live UAT", done: false },
    ]
  },
];

// Per-store deep data
export const STORE_DETAIL = {
  pl: {
    orders14d: [
      { d: "May 12", o: 92, prev: 84 },
      { d: "May 13", o: 96, prev: 88 },
      { d: "May 14", o: 98, prev: 90 },
      { d: "May 15", o: 102, prev: 94 },
      { d: "May 16", o: 94, prev: 89 },
      { d: "May 17", o: 78, prev: 76 },
      { d: "May 18", o: 71, prev: 72 },
      { d: "May 19", o: 95, prev: 91 },
      { d: "May 20", o: 99, prev: 92 },
      { d: "May 21", o: 102, prev: 94 },
      { d: "May 22", o: 108, prev: 96 },
      { d: "May 23", o: 96, prev: 92 },
      { d: "May 24", o: 88, prev: 84 },
      { d: "May 25", o: 64, prev: 89 },
    ],
    topProducts: [
      { name: "Husse Adult Lamb 12kg", units: 142, share: 12.4 },
      { name: "Husse Salmon Oil 500ml", units: 128, share: 11.1 },
      { name: "Husse Puppy 3kg", units: 96, share: 8.4 },
      { name: "Husse Light 7kg", units: 81, share: 7.0 },
      { name: "Husse Senior 6kg", units: 64, share: 5.6 },
    ],
    stock: [
      { sku: "HUSSE-LAM-12KG", name: "Adult Lamb 12kg", onHand: 84, reserved: 38, status: "ok" },
      { sku: "HUSSE-SALMON-OIL", name: "Salmon Oil 500ml", onHand: 12, reserved: 9, status: "warn" },
      { sku: "HUSSE-PUPPY-3KG", name: "Puppy 3kg", onHand: 0, reserved: 0, status: "crit" },
      { sku: "HUSSE-LIGHT-7KG", name: "Light 7kg", onHand: 41, reserved: 12, status: "ok" },
      { sku: "HUSSE-SENIOR-6KG", name: "Senior 6kg", onHand: 8, reserved: 6, status: "warn" },
      { sku: "HUSSE-ADULT-2KG", name: "Adult 2kg", onHand: 62, reserved: 18, status: "ok" },
      { sku: "HUSSE-RICE-2KG", name: "Rice & Chicken 2kg", onHand: 27, reserved: 9, status: "ok" },
    ],
    recent: [
      { time: "11:42", event: "Checkout error rate elevated", severity: "crit" },
      { time: "11:14", event: "Ergonode → Shopware sync lag 47 min", severity: "warn" },
      { time: "09:14", event: "Sync timeout (retried 3×)", severity: "warn" },
      { time: "08:02", event: "Stock reservation mismatch on HUSSE-LAM-12KG (resolved)", severity: "info" },
      { time: "Yesterday", event: "Daily reconciliation ✓", severity: "info" },
    ],
  },
};
