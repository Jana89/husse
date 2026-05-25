# Husse — Operations Cockpit

A concept dashboard built by Scandiweb for Husse HQ.
A single pane for daily operations across the franchise network.

## What it does

Three views, designed for the HQ operations team's morning routine:

1. **Network** — health grid of all 27 stores, network-wide order trend, anomaly feed, and cross-system sync health (Magento OMS · Shopware · Ergonode PIM).
2. **Store** — per-store deep view: orders trend, top products, live inventory from the PIM, and recent operational signals.
3. **Workflow queues** — unified inbox of stuck orders, PIM errors, failed syncs, configuration drift, and active onboarding.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub / GitLab / Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js**. No environment variables required for the demo.
4. Click **Deploy**.

Vercel will detect Next.js automatically and build it.

Alternatively, with the Vercel CLI:

```bash
npm i -g vercel
vercel        # follow prompts
vercel --prod # promote to production
```

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS with a custom paper-and-ink palette
- Recharts for charts
- Cormorant Garamond + Inter Tight + JetBrains Mono via Google Fonts

## Data

All values in `data/mock.ts` are illustrative. When wiring this to live data the
shape of each export maps directly to API queries against Magento, Shopware, and
Ergonode — see the comments inline.

## Notes on scope

The following were intentionally excluded to keep the dashboard focused on
operational utility rather than ticketing or commercial reporting:

- Payment method health
- Localised checkout health
- Jira ticket pulls
- Strategic / migration views

These could be added as additional sections later if useful.
